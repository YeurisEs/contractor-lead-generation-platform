import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { validIntake } from './public/intake.mjs';

const assets = {
  '/': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/app.mjs': ['app.mjs', 'text/javascript'],
  '/intake.mjs': ['intake.mjs', 'text/javascript'],
};

export function intakeServer() {
  return createServer(async (req, res) => {
    const send = (code, data) => res.writeHead(code, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
    try {
      if (req.method === 'GET' && Object.hasOwn(assets, req.url)) {
        const [file, mime] = assets[req.url];
        const body = await readFile(new URL('./public/' + file, import.meta.url));
        return res.writeHead(200, { 'Content-Type': mime + '; charset=utf-8' }).end(body);
      }
      if (req.url !== '/api/intake') return send(404, { error: 'Not found.' });
      if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return send(405, { error: 'Method not allowed.' });
      }
      if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        req.resume();
        return send(415, { error: 'Expected application/json.' });
      }
      const chunks = [];
      let bytes = 0;
      for await (const chunk of req.iterator({ destroyOnReturn: false })) {
        bytes += chunk.length;
        if (bytes > 4096) {
          req.resume();
          return send(413, { error: 'Request is too large.' });
        }
        chunks.push(chunk);
      }
      let input;
      try { input = JSON.parse(Buffer.concat(chunks)); }
      catch { return send(400, { error: 'Invalid JSON.' }); }
      if (!validIntake(input)) return send(422, { error: 'Check the job details and ZIP code.' });
      return send(200, { accepted: true, measurement: input.advertising === true });
    } catch {
      return send(500, { error: 'Could not process the request.' });
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  intakeServer().listen(3000, '127.0.0.1', () => console.log('Intake demo: http://127.0.0.1:3000'));
}
