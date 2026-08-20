const fs = require('fs');
const html = fs.readFileSync('home-pl.dc.html', 'utf8');

const regex = /<sc-for\s+list="([^"]+)"[^>]*>([\s\S]*?)<\/sc-for>/g;
let match;
let count = 0;
while ((match = regex.exec(html)) !== null) {
  count++;
  console.log(`[sc-for #${count}] list: ${match[1]}`);
  console.log(`Snippet: ${match[2].trim().slice(0, 100).replace(/\n/g, ' ')}\n`);
}
