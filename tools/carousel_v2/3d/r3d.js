const {chromium} = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const root = __dirname; const out = process.argv[2]; const specs = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const srv = http.createServer((q, s) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (q.url.startsWith('/www/')||q.url.startsWith('/node_modules/')||q.url.startsWith('/icons/')) {} 
  try { const b = fs.readFileSync(f); s.writeHead(200, {'Content-Type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.svg') ? 'image/svg+xml' : f.endsWith('.json') ? 'application/json' : 'text/html'}); s.end(b);} catch { s.writeHead(404); s.end(); } }).listen(8765);
(async () => {
  const b = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  for (const [name, spec] of Object.entries(specs)) {
    const S = spec.size || 1200; const p = await b.newPage({viewport: {width: S, height: S}});
    p.on('console', m => m.type() === 'error' && console.log(name, m.text()));
    await p.goto('http://localhost:8765/www/r3d.html#' + encodeURIComponent(JSON.stringify(spec)));
    await p.waitForFunction('window.DONE === true', null, {timeout: 120000});
    await p.screenshot({path: path.join(out, `3d-${name}.png`), omitBackground: true}); await p.close(); console.log('ok', name);
  }
  await b.close(); srv.close();
})();
