// Egyszerű HTTP szerver a GitHub Actions CI példához.
// Indítás: npm start (alapértelmezés: http://127.0.0.1:3000)
const http = require('http');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello DevOps Training!\n');
});

// Csak akkor indul el, ha közvetlenül futtatod (node index.js).
// A teszt require()-ral tölti be, és maga indítja el a szervert.
if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}/`);
  });
}

module.exports = server;
