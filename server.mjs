import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp' };
const port = Number(process.env.PORT ?? 3000);

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname.replace(/\/$/, '');
  const file = [ '', '/products', '/cart' ].includes(path) || /^\/products\/[a-z0-9-]+$/.test(path)
    ? 'index.html' : path.slice(1);
  if (!/^(index\.html|app\.js|styles\.css|assets\/[a-z0-9-]+\.webp)$/.test(file)) {
    res.writeHead(404).end('Not found');
    return;
  }
  try {
    const body = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': types[file.split('.').at(-1)] }).end(body);
  } catch (error) {
    res.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Unable to serve file');
  }
}).listen(port, '0.0.0.0', () => console.log(`Meridian is listening on port ${port}`));
