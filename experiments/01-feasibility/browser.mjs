import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const scratch = fileURLToPath(new URL('./test-results/', import.meta.url));

export async function until(read, timeoutMs, description) {
  const deadline = performance.now() + timeoutMs;
  do {
    const value = await read();
    if (value) return value;
    await delay(15);
  } while (performance.now() < deadline);
  throw new Error(`Timed out waiting for ${description}`);
}

async function connect(endpoint) {
  const socket = new WebSocket(endpoint);
  const pending = new Map();
  const listeners = new Map();
  let nextId = 0;

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.close();
      reject(new Error('DevTools WebSocket startup timed out'));
    }, 5000);
    socket.addEventListener('open', () => {
      clearTimeout(timer);
      resolve();
    }, { once: true });
    socket.addEventListener('error', () => {
      clearTimeout(timer);
      reject(new Error('DevTools WebSocket could not connect'));
    }, { once: true });
  });

  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      const callback = pending.get(message.id);
      if (callback) callback(message.error, message.result);
      return;
    }
    listeners.get(message.sessionId)?.(message.method, message.params);
  });

  return {
    listeners,
    close: () => socket.close(),
    send(method, params = {}, sessionId) {
      return new Promise((resolve, reject) => {
        if (socket.readyState !== WebSocket.OPEN) {
          reject(new Error(`DevTools connection closed before ${method}`));
          return;
        }
        const id = ++nextId;
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(`DevTools command timed out: ${method}`));
        }, 6000);
        pending.set(id, (error, result) => {
          clearTimeout(timer);
          pending.delete(id);
          if (error) reject(new Error(`${method}: ${error.message}`));
          else resolve(result);
        });
        socket.send(JSON.stringify({ id, method, params, sessionId }));
      });
    },
  };
}

export async function launchBrowser() {
  const executable = process.env.BREAKBOT_SPIKE_CHROME ||
    join(process.env.ProgramFiles || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe');
  await mkdir(scratch, { recursive: true });
  const scratchRoot = await realpath(scratch);
  const profile = await mkdtemp(join(scratchRoot, 'chrome-'));
  const child = spawn(executable, [
    '--headless', '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1',
    `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check',
    '--disable-background-networking', '--disable-component-update', '--disable-sync',
    '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1',
    'about:blank',
  ], { windowsHide: true, stdio: 'ignore' });
  let launchError;
  const stopped = new Promise(resolve => {
    child.once('close', resolve);
    child.once('error', error => { launchError = error; });
  });
  let cdp;

  async function close() {
    if (cdp) {
      await cdp.send('Browser.close').catch(() => {});
      cdp.close();
    }
    if (child.exitCode === null && child.pid) child.kill();
    await stopped;
    const resolved = await realpath(profile);
    if (dirname(resolved) !== scratchRoot || !basename(resolved).startsWith('chrome-')) {
      throw new Error('Temporary browser profile resolved outside its expected directory');
    }
    await rm(resolved, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }

  try {
    const activePort = await until(async () => {
      if (launchError || child.exitCode !== null) {
        throw new Error(`Chrome startup failed: ${launchError?.code || child.exitCode}`);
      }
      return readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(error => {
        if (error.code === 'ENOENT') return null;
        throw error;
      });
    }, 10000, 'Chrome DevTools endpoint');
    const [port, socketPath] = activePort.trim().split(/\r?\n/);
    if (!/^\d+$/.test(port) || !socketPath?.startsWith('/devtools/browser/')) {
      throw new Error('Invalid Chrome DevTools endpoint');
    }
    cdp = await connect(`ws://127.0.0.1:${port}${socketPath}`);
    const { product: version } = await cdp.send('Browser.getVersion');

    async function inFreshPage(observe) {
      const { browserContextId } = await cdp.send('Target.createBrowserContext', { disposeOnDetach: true });
      let sessionId;
      let observationError;
      try {
        const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank', browserContextId });
        ({ sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true }));
        const events = [];
        cdp.listeners.set(sessionId, (method, params) => events.push({ method, params }));
        const send = (method, params) => cdp.send(method, params, sessionId);
        await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map(method => send(method)));
        return await observe({ send, events });
      } catch (error) {
        observationError = error;
        throw error;
      } finally {
        cdp.listeners.delete(sessionId);
        await cdp.send('Target.disposeBrowserContext', { browserContextId }).catch(error => {
          if (!observationError) throw error;
        });
      }
    }

    return { version, inFreshPage, close };
  } catch (error) {
    await close();
    throw error;
  }
}
