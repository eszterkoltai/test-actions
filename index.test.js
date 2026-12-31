// Jest teszt: elindítja a szervert egy szabad porton, és ellenőrzi a választ.
const server = require('./index');

let baseUrl;

beforeAll((done) => {
  // A 0-s port azt jelenti, hogy az operációs rendszer ad egy szabad portot.
  server.listen(0, '127.0.0.1', () => {
    baseUrl = `http://127.0.0.1:${server.address().port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

test('a szerver 200-as kóddal és a várt szöveggel válaszol', async () => {
  // A fetch a Node.js beépített HTTP kliense.
  const response = await fetch(baseUrl);
  const body = await response.text();

  expect(response.status).toBe(200);
  expect(body).toBe('Hello DevOps Training!\n');
});
