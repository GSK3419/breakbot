import { createServer } from 'node:http';

export const paths = ['/links', '/images', '/startup'];
const image = '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="20"><rect width="30" height="20" fill="navy"/></svg>';

function serve(variant, request, response) {
  function send(status, content, type = 'text/html; charset=utf-8') {
    response.writeHead(status, {
      'content-type': type,
      'cache-control': 'no-store',
      'content-security-policy': "default-src 'none'; script-src 'self'; img-src 'self'; base-uri 'none'",
    });
    response.end(content);
  }

  function page(content, initialize = true) {
    send(200, `<!doctype html><html><head><meta charset="utf-8"><title>Fixture</title></head>
      <body${initialize ? ' data-initialized="true"' : ''}><main>${content}</main></body></html>`);
  }

  switch (request.url) {
    case '/links': {
      const destination = variant === 'defective' ? '/missing-guide' : variant === 'clean' ? '/redirect-guide' : '/guide';
      page(variant === 'unexpected' ? '<p>Guide unavailable</p>' : `<a id="guide" href="${destination}">Guide</a>`);
      break;
    }
    case '/redirect-guide':
      response.writeHead(302, { location: '/guide' }).end();
      break;
    case '/guide':
      page('<h1>Guide</h1>');
      break;
    case '/images': {
      const resource = variant === 'defective' ? '/missing-image' : '/product.svg';
      page(`<img id="product" alt="Product" src="${resource}">`);
      break;
    }
    case '/product.svg':
      if (variant === 'pending') break;
      setTimeout(() => send(200, image, 'image/svg+xml'), variant === 'clean' ? 400 : 0);
      break;
    case '/startup':
      page('<h1>Startup</h1><script src="/startup.js"></script>', false);
      break;
    case '/startup.js': {
      const script = variant === 'defective'
        ? 'throw new Error("Fixture initialization exception");'
        : `${variant === 'clean' ? 'console.info("Fixture initialized");' : ''} document.body.dataset.initialized = "true";`;
      send(200, script, 'text/javascript; charset=utf-8');
      break;
    }
    default:
      send(404, 'Fixture resource not found', 'text/plain');
  }
}

export async function startFixture(variant) {
  const server = createServer((request, response) => serve(variant, request, response));
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return {
    origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
      server.closeAllConnections();
    }),
  };
}
