const fs = require('fs').promises;

async function main() {
  await fs.writeFile('data.txt', 'Hello from Node.js\n');
  console.log('CREATE: data.txt created');

  console.log('READ:', (await fs.readFile('data.txt', 'utf8')).trim());

  await fs.appendFile('data.txt', 'This line was appended\n');
  console.log('UPDATE: content is now');
  console.log((await fs.readFile('data.txt', 'utf8')).trim());

  await fs.unlink('data.txt');
  console.log('DELETE: data.txt removed');
}
main().catch(console.error);
