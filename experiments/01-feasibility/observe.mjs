import { setTimeout as delay } from 'node:timers/promises';
import { until } from './browser.mjs';

export const exceptionWindowMs = 250;
export const imageWindowMs = 800;

function pathOf(url) {
  const { pathname, search } = new URL(url);
  return pathname + search;
}

async function evaluate(page, expression) {
  const { result, exceptionDetails } = await page.send('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise: true,
  });
  if (exceptionDetails) throw new Error('Experimental browser observation failed');
  return result.value;
}

async function checkLink(origin, address) {
  const chain = [];
  let current = new URL(address);
  for (let hop = 0; hop < 5; hop++) {
    if (current.origin !== origin) return { state: 'outside-scope', chain };
    let response;
    try {
      response = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(2000) });
      await response.body?.cancel();
    } catch (error) {
      return { state: 'network-failure', chain, reason: error.cause?.code || error.name };
    }
    chain.push({ path: pathOf(current), status: response.status });
    const next = response.headers.get('location');
    if ([301, 302, 303, 307, 308].includes(response.status) && next) {
      current = new URL(next, current);
      continue;
    }
    return {
      state: response.ok ? 'healthy' : response.status >= 400 ? 'http-error' : 'inconclusive',
      status: response.status, destination: pathOf(current), chain,
    };
  }
  return { state: 'inconclusive', chain, reason: 'redirect bound reached' };
}

async function checkImages(page, origin) {
  const images = await evaluate(page, `Promise.all(Array.from(document.images, async (image, index) => {
    const selected = image.currentSrc || image.src;
    const decoded = await new Promise(resolve => {
      const timer = setTimeout(() => resolve('timeout'), ${imageWindowMs});
      image.decode().then(() => 'decoded', () => 'rejected').then(result => {
        clearTimeout(timer);
        resolve(result);
      });
    });
    return { index, id: image.id, alt: image.alt, resource: image.currentSrc || selected,
      complete: image.complete, width: image.naturalWidth, decoded };
  }))`);
  return images.map(image => {
    const resource = new URL(image.resource);
    if (resource.origin !== origin) return { ...image, resource: null, state: 'outside-scope' };
    const request = page.events.find(event =>
      event.method === 'Network.requestWillBeSent' && event.params.request.url === image.resource);
    const response = page.events.find(event =>
      event.method === 'Network.responseReceived' && event.params.response.url === image.resource);
    const failure = page.events.find(event =>
      event.method === 'Network.loadingFailed' && event.params.requestId === request?.params.requestId);
    const status = response?.params.response.status ?? null;
    const networkFailure = failure?.params.errorText ?? null;
    let state = 'inconclusive';
    if (image.complete && image.decoded === 'decoded' && image.width > 0 && status >= 200 && status < 300) {
      state = 'healthy';
    } else if (image.complete && image.decoded === 'rejected' && image.width === 0 &&
      (status >= 400 || (status >= 200 && status < 300))) {
      state = 'broken';
    }
    const responseMs = response && request
      ? Math.round((response.params.timestamp - request.params.timestamp) * 1000) : null;
    return { ...image, resource: pathOf(resource), status, networkFailure, responseMs, state };
  });
}

export async function observe(browser, origin, path) {
  const url = new URL(path, origin);
  if (url.origin !== origin || url.hostname !== '127.0.0.1' || url.protocol !== 'http:') {
    throw new Error('Observation requires a loopback HTTP fixture');
  }
  return browser.inFreshPage(async page => {
    const navigation = await page.send('Page.navigate', { url: url.href });
    if (navigation.errorText) return { path, state: 'infrastructure', reason: navigation.errorText };
    let loaded;
    try {
      loaded = await until(() => {
        const response = page.events.find(event => event.method === 'Network.responseReceived' &&
          event.params.type === 'Document' && event.params.loaderId === navigation.loaderId);
        return response && page.events.some(event => event.method === 'Page.domContentEventFired') && response;
      }, 2000, 'fixture DOM and HTTP response');
    } catch (error) {
      return { path, state: 'inconclusive', reason: error.message };
    }
    const status = loaded.params.response.status;
    if (status < 200 || status >= 300) return { path, status, state: 'infrastructure', reason: `Fixture HTTP ${status}` };

    await delay(exceptionWindowMs);
    const exceptions = page.events.filter(event => event.method === 'Runtime.exceptionThrown').map(event => {
      const details = event.params.exceptionDetails;
      const description = details.exception?.description || details.text;
      const stack = (details.stackTrace?.callFrames || []).filter(frame => frame.url.startsWith(origin + '/'))
        .map(frame => ({ script: pathOf(frame.url), line: frame.lineNumber + 1, column: frame.columnNumber + 1 }));
      return { message: description.split('\n')[0], script: stack[0]?.script ?? null, stack };
    });
    const consoleEvents = page.events.filter(event => event.method === 'Runtime.consoleAPICalled')
      .map(event => ({ type: event.params.type, message: event.params.args.map(arg => arg.value ?? arg.type).join(' ') }));
    const document = await evaluate(page, `({
      hasMain: Boolean(document.querySelector('main')),
      initialized: document.body?.dataset.initialized === 'true',
      anchors: Array.from(document.querySelectorAll('a[href]'), (anchor, index) =>
        ({ id: anchor.id, index, text: anchor.textContent.trim(), address: anchor.href }))
    })`);
    const links = await Promise.all(document.anchors
      .filter(anchor => new URL(anchor.address).origin === origin)
      .map(async ({ address, ...anchor }) => ({ ...anchor, sourceDestination: pathOf(address), ...await checkLink(origin, address) })));
    const images = await checkImages(page, origin);
    return {
      path, status, state: 'available', hasMain: document.hasMain, initialized: document.initialized,
      exceptionWindowMs, imageWindowMs, exceptions, consoleEvents, links, images,
    };
  });
}

export function findings(observation) {
  if (observation.state !== 'available' || !observation.hasMain) return [];
  const { path, links, images, exceptions } = observation;
  return [
    ...links.filter(link => link.state === 'http-error').map(link => ({
      category: 'link', path,
      locator: { id: link.id, index: link.index, text: link.text },
      signature: { status: link.status, destination: link.destination },
    })),
    ...images.filter(image => image.state === 'broken').map(image => ({
      category: 'image', path,
      locator: { id: image.id, index: image.index, alt: image.alt },
      signature: { resource: image.resource, status: image.status, decoded: image.decoded },
    })),
    ...exceptions.map(exception => ({
      category: 'exception', path,
      signature: { message: exception.message, script: exception.script },
    })),
  ];
}
