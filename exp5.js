const http = require('http');

let items = ['pen', 'book'];

http.createServer((req, res) => {
  const [, route, id] = req.url.split('/');
  const send = (code, data) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };
  if (route !== 'items') return send(404, { error: 'Not found' });

  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    if (req.method === 'GET') return send(200, items);
    if (req.method === 'POST') { items.push(JSON.parse(body).name); return send(201, items); }
    if (req.method === 'PUT' && items[id]) { items[id] = JSON.parse(body).name; return send(200, items); }
    if (req.method === 'DELETE' && items[id]) { items.splice(id, 1); return send(200, items); }
    send(404, { error: 'Not found' });
  });
}).listen(3001, () => console.log('Listening on port 3001'));
