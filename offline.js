// Saves Tailwind inside the app so the styling works without internet.
const fs = require('fs');
const url = 'https://cdn.tailwindcss.com/3.4.17';

(async () => {
  const page = 'app/index.html';
  const html = fs.readFileSync(page, 'utf8');
  if (!html.includes(url)) return;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Download failed: ' + res.status);
  fs.writeFileSync('app/tailwind.js', await res.text());
  fs.writeFileSync(page, html.split(url).join('tailwind.js'));
})().catch(e => { console.error(e.message); process.exit(1); });
