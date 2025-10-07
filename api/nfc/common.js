import fs from 'fs/promises';
import path from 'path';
const __dirname = path.dirname(new URL(import.meta.url).pathname);

async function getVerses() {
  const filePath = path.join(__dirname, '../../data/verses.json');
  const data = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(data);
}

export async function pickRandomVerse() {
  const verses = await getVerses();
  const n = Math.floor(Math.random() * verses.length);
  return verses[n];
}

export function renderHTML({ ref, text, tagId = null }) {
  const tagLine = tagId ? `<div style="opacity:.6;font-size:12px;margin-top:8px">Bracelet: ${tagId}</div>` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ref} — Growing Faith</title>
<style>
body{font-family:system-ui,Helvetica,Arial;margin:0;padding:24px;line-height:1.5;background:#fff;color:#111;}
.card{max-width:600px;margin:0 auto;border:1px solid #eee;padding:20px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.05);}
h1{font-size:22px;margin-bottom:8px}
p{font-size:18px;margin-bottom:14px}
.btn{display:inline-block;padding:10px 14px;border:1px solid #111;border-radius:8px;text-decoration:none;color:#111;margin-right:10px}
.cta{background:#6F4E37;color:#fff;padding:10px 14px;border-radius:8px}
footer{margin-top:16px;font-size:12px;opacity:.7;text-align:center}
</style>
</head>
<body>
<div class="card">
<h1>${ref}</h1>
<p>${text}</p>
<a class="btn" href="/nfc">Another verse</a>
<span class="cta">Jesus Loves You</span>
${tagLine}
<footer>Growing Faith — Random verse on tap</footer>
</div>
</body>
</html>`;
}
