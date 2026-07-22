import fs from 'node:fs';
const src=fs.readFileSync('worker/index.js','utf8')
  .replace('<div><strong>2016</strong><span>설립</span></div>','<div><span>설립</span><strong>2016</strong></div>')
  .replace('<div><strong>5개소</strong><span>운영 시설</span></div>','<div><span>운영 시설</span><strong>5개소</strong></div>')
  .replace('<div><strong>10년</strong><span>현장 경험</span></div>','<div><span>현장 경험</span><strong>10년</strong></div>')
  .replace('.hero-foot strong{font-size:24px;display:block}', '.hero-foot strong{font-size:25px;display:block;margin-top:8px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.48)}')
  .replace('.hero-foot span{font-size:10px;opacity:.7}', '.hero-foot span{display:block;font-size:11px;font-weight:700;letter-spacing:.02em;color:rgba(255,255,255,.9);text-shadow:0 1px 9px rgba(0,0,0,.55)}')
  .replace('style="padding:10px 15px;border:0"','style="display:block;padding:10px 15px;border:0"')
  .replaceAll('/hero.webp','/hero-user-standard-v8.webp')
  .replace("url('/hero-user-standard-v8.webp')","url('/hero-user-bg-v6.webp')")
  .replace('linear-gradient(90deg,rgba(12,31,28,.82) 0%,rgba(12,31,28,.46) 48%,rgba(12,31,28,.08) 100%)','linear-gradient(90deg,rgba(12,31,28,.64) 0%,rgba(12,31,28,.28) 48%,rgba(12,31,28,.03) 100%)')
  .replaceAll('/hero-bg.webp','/hero-user-bg-v6.webp')
  .replaceAll('/detail.webp','/detail-clear-lock-v4.webp')
  .replace('공공도서관 내부에 설치된 목재와 회색 보관함 전경','공공도서관 내부에 설치된 흰색 유광 철제 보관함과 세로형 잠금장치');
const hero=fs.readFileSync('assets/hero.webp').toString('base64');
const detail=fs.readFileSync('assets/detail.webp').toString('base64');
const bg=fs.readFileSync('assets/hero-bg.webp').toString('base64');
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
fs.writeFileSync('dist/server/index.js',src.replace('__HERO_DATA__',hero).replace('__DETAIL_DATA__',detail).replace('__BG_DATA__',bg));
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');

// --- 정적 export (Vercel용 public/) : 빌드된 워커를 그대로 재사용해 각 라우트를 파일로 덤프 ---
const { pathToFileURL } = await import('node:url');
const app = (await import(pathToFileURL('dist/server/index.js').href + '?t=' + Date.now())).default;
const get = (p) => app.fetch(new Request('http://localhost' + p));
fs.mkdirSync('public', { recursive: true });
for (const [route, file] of [['/', 'index.html'], ['/about', 'about.html'], ['/contact', 'contact.html']]) {
  fs.writeFileSync('public/' + file, await (await get(route)).text());
}
for (const name of ['favicon.svg', 'hero-user-standard-v8.webp', 'hero-user-bg-v6.webp', 'detail-clear-lock-v4.webp']) {
  fs.writeFileSync('public/' + name, Buffer.from(await (await get('/' + name)).arrayBuffer()));
}
console.log('build: dist/server/index.js (Cloudflare) + public/ (Vercel) 생성 완료');
