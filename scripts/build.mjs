#!/usr/bin/env node
// Rebuilds the tool tables in README.md and README.ar.md from data/tools.json,
// and the "last checked" date + latest changes. Run after editing the data:
//   node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/tools.json'), 'utf8'));
const log = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/changelog.json'), 'utf8'));

const STATUS = {
  official: { en: '✅', ar: '✅' },
  reported: { en: '⚠️', ar: '⚠️' },
  gone: { en: '❌', ar: '❌' },
};
const INTRO = {
  local: {
    en: 'Free forever, no watermark, nothing uploaded. You need an NVIDIA GPU. The easiest way in is [ComfyUI](https://github.com/comfyanonymous/ComfyUI). No GPU? Most of these also run on rented cloud GPUs for cents per clip.',
    ar: 'ببلاش على طول، من غير علامة مائية، ومن غير ما ترفع حاجة. محتاج كارت شاشة NVIDIA، وأسهل طريقة [ComfyUI](https://github.com/comfyanonymous/ComfyUI).',
  },
  images: {
    en: 'Image-to-video usually beats text-to-video. Make the first frame free, then animate it.',
    ar: 'تحويل الصورة لفيديو غالباً أحسن من الكتابة لفيديو. اعمل أول فريم ببلاش، وبعدين حركه.',
  },
};
const HEAD = {
  en: ['Tool', 'Free allowance', 'Good to know', 'Status'],
  ar: ['الأداة', 'المجاني', 'تعرف إيه', 'الحالة'],
};
const esc = s => String(s || '').replace(/\|/g, '\\|');

function section(lang) {
  const out = [];
  for (const cat of data.categories) {
    const tools = data.tools.filter(t => t.category === cat.id);
    if (!tools.length) continue;
    out.push(`## ${cat.icon} ${cat[lang]}`, '');
    if (INTRO[cat.id]) out.push(INTRO[cat.id][lang], '');
    if (cat.id === 'gone') {
      out.push(lang === 'en' ? '| Tool | What happened |' : '| الأداة | اللي حصل |', '|---|---|');
      for (const t of tools) out.push(`| ${t.name} | ${esc(t.notes[lang] || t.notes.en)} |`);
    } else {
      out.push(`| ${HEAD[lang].join(' | ')} |`, '|---|---|---|---|');
      for (const t of tools) {
        const name = t.url ? `[${t.name}](${t.url})` : t.name;
        const st = STATUS[t.status][lang] + (t.source && t.status === 'official' ? ` [${lang === 'en' ? 'source' : 'المصدر'}](${t.source})` : '');
        out.push(`| ${name} | **${esc(t.allowance[lang] || t.allowance.en)}** | ${esc(t.notes[lang] || t.notes.en)} | ${st} |`);
      }
    }
    out.push('');
  }
  const recent = log.slice(0, 5);
  out.push(lang === 'en' ? '## 🆕 Latest changes' : '## 🆕 آخر التحديثات', '');
  for (const c of recent) out.push(`- **${c.date}**: ${c[lang] || c.en}`);
  out.push('');
  return out.join('\n');
}

for (const [file, lang] of [['README.md', 'en'], ['README.ar.md', 'ar']]) {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/<!-- TOOLS:START -->[\s\S]*?<!-- TOOLS:END -->/, `<!-- TOOLS:START -->\n${section(lang)}<!-- TOOLS:END -->`);
  s = s.replace(/Last full check: \*\*[\d-]+\*\*/, `Last full check: **${data.checked}**`);
  s = s.replace(/آخر مراجعة كاملة: \*\*[\d-]+\*\*/, `آخر مراجعة كاملة: **${data.checked}**`);
  fs.writeFileSync(p, s);
}
console.log(`✓ README.md + README.ar.md rebuilt (${data.tools.length} tools, checked ${data.checked})`);
