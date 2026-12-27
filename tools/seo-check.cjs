#!/usr/bin/env node
// Kiểm SEO của bản build TRƯỚC khi deploy (deploy-new.yml, deploy-tokutei.yml). Sai một điều → thoát 1, deploy dừng.
//   node tools/seo-check.cjs <thư mục build> <origin> <số URL tối thiểu trong sitemap>
//   vd. node tools/seo-check.cjs redesign/dist https://biglight.jp 100
// Kiểm:
//   robots.txt   có, và không có dòng «Disallow: /»
//   sitemap.xml  đúng XML, đủ số URL tối thiểu, không trùng, mỗi URL thuộc origin và có file trong bản build
//   mỗi trang trong sitemap: canonical = chính nó, có meta description ≥ 20 ký tự, không có robots noindex
// Trang cố ý noindex (404, /optout/ …) không nằm trong sitemap nên không bị xét.
// Thử các luật bằng bản build hỏng giả: node tools/seo-check.test.cjs
const fs = require('fs'); const path = require('path');

const MIN_DESC = 20;

// XML: thẻ mở/đóng khớp nhau, một gốc, không có & hay < trần. Đủ cho sitemap (không DTD, không CDATA).
function xmlError(x) {
  let s = x.replace(/^\uFEFF/, '');
  if (!/^<\?xml\s[^>]*\?>/.test(s)) return 'thiếu khai báo <?xml … ?> ở đầu file';
  s = s.replace(/^<\?xml\s[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '');
  const stack = []; let roots = 0; let i = 0;
  const badText = (t) => (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(t) ? 'có ký tự & chưa mã hoá' : '');
  while (i < s.length) {
    const lt = s.indexOf('<', i);
    const text = s.slice(i, lt < 0 ? s.length : lt);
    if (text.trim()) { if (!stack.length) return 'có chữ nằm ngoài thẻ gốc'; const e = badText(text); if (e) return e; }
    if (lt < 0) break;
    const gt = s.indexOf('>', lt);
    if (gt < 0) return 'thẻ không đóng «>»';
    const tag = s.slice(lt + 1, gt);
    if (tag.includes('<')) return 'có ký tự < trần trong thẻ';
    const m = tag.match(/^(\/?)([A-Za-z_][\w:.-]*)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)$/);
    if (!m) return `thẻ sai cú pháp: <${tag.slice(0, 60)}>`;
    const e = badText(m[3]); if (e) return e;
    if (m[1]) {
      if (m[4] || m[3]) return `thẻ đóng sai: <${tag.slice(0, 60)}>`;
      const top = stack.pop();
      if (top !== m[2]) return `thẻ đóng </${m[2]}> không khớp <${top || '(không có)'}>`;
    } else {
      if (!stack.length) { roots++; if (roots > 1) return 'nhiều hơn một thẻ gốc'; }
      if (!m[4]) stack.push(m[2]);
    }
    i = gt + 1;
  }
  if (stack.length) return `thẻ <${stack[stack.length - 1]}> chưa đóng`;
  if (!roots) return 'không có thẻ gốc';
  return '';
}

const unent = (t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
// <meta name="X" content="…"> / <link rel="X" href="…"> — thuộc tính theo thứ tự nào cũng được
function attrOf(html, tagName, key, keyVal, want) {
  const out = [];
  for (const m of html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'gi'))) {
    const attrs = {};
    for (const a of m[0].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) attrs[a[1].toLowerCase()] = a[2] !== undefined ? a[2] : a[3];
    if ((attrs[key] || '').toLowerCase() === keyVal && attrs[want] !== undefined) out.push(unent(attrs[want]));
  }
  return out;
}

function check(dir, origin, minUrls) {
  const errs = []; const bad = (rule, msg) => errs.push(`${rule}: ${msg}`);
  origin = origin.replace(/\/+$/, '');

  // (d) robots.txt
  const rp = path.join(dir, 'robots.txt');
  if (!fs.existsSync(rp)) bad('ROBOTS', 'không có robots.txt trong bản build');
  else if (/^[ \t]*Disallow:[ \t]*\/[ \t]*$/im.test(fs.readFileSync(rp, 'utf8'))) bad('ROBOTS', 'robots.txt có dòng «Disallow: /» (chặn cả trang)');

  // (c) sitemap.xml
  const sp = path.join(dir, 'sitemap.xml');
  let locs = [];
  if (!fs.existsSync(sp)) bad('SITEMAP', 'không có sitemap.xml trong bản build');
  else {
    const x = fs.readFileSync(sp, 'utf8');
    const e = xmlError(x);
    if (e) bad('SITEMAP', 'sitemap.xml không đúng XML — ' + e);
    else if (!/<urlset[\s>]/.test(x)) bad('SITEMAP', 'sitemap.xml không có <urlset>');
    locs = [...x.matchAll(/<loc>\s*([^<]*?)\s*<\/loc>/g)].map((m) => unent(m[1]));
    if (locs.length < minUrls) bad('SITEMAP', `sitemap chỉ có ${locs.length} URL (tối thiểu ${minUrls})`);
    const seen = new Set();
    for (const u of locs) { if (seen.has(u)) bad('SITEMAP', 'URL lặp trong sitemap: ' + u); seen.add(u); }
  }

  // (a)(b)(c) từng trang trong sitemap
  let pages = 0;
  for (const u of [...new Set(locs)]) {
    if (u !== origin + '/' && !u.startsWith(origin + '/')) { bad('SITEMAP', `URL ngoài ${origin}: ${u}`); continue; }
    let rel; try { rel = decodeURIComponent(u.slice(origin.length).split(/[?#]/)[0]); } catch (e) { bad('SITEMAP', 'URL sai mã hoá: ' + u); continue; }
    if (rel.split('/').includes('..')) { bad('SITEMAP', 'URL có «..»: ' + u); continue; }
    const file = path.join(dir, rel.endsWith('/') ? rel + 'index.html' : rel);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { bad('SITEMAP', `URL không có file trong bản build: ${u}`); continue; }
    if (!/\.html?$/.test(file)) continue;
    pages++;
    const h = fs.readFileSync(file, 'utf8');
    const can = attrOf(h, 'link', 'rel', 'canonical', 'href');
    if (can.length !== 1 || can[0] !== u) bad('CANONICAL', `${u} — canonical là ${can.length ? can.join(' , ') : '(không có)'}`);
    const desc = attrOf(h, 'meta', 'name', 'description', 'content').map((d) => d.trim());
    if (!desc.length) bad('DESCRIPTION', `${u} — không có meta description`);
    else if ([...desc[0]].length < MIN_DESC) bad('DESCRIPTION', `${u} — meta description chỉ ${[...desc[0]].length} ký tự (tối thiểu ${MIN_DESC})`);
    if (attrOf(h, 'meta', 'name', 'robots', 'content').concat(attrOf(h, 'meta', 'name', 'googlebot', 'content')).some((r) => /noindex/i.test(r))) bad('NOINDEX', `${u} — trang trong sitemap nhưng có robots noindex`);
  }
  return { errs, urls: locs.length, pages };
}

module.exports = { check, xmlError };

if (require.main === module) {
  const [dir, origin, min] = process.argv.slice(2);
  if (!dir || !/^https?:\/\//.test(origin || '') || !/^\d+$/.test(min || '')) { console.error('Cách dùng: node tools/seo-check.cjs <thư mục build> <origin> <số URL tối thiểu>'); process.exit(2); }
  if (!fs.existsSync(dir)) { console.error('Không có thư mục ' + dir); process.exit(1); }
  const r = check(dir, origin, Number(min));
  for (const e of r.errs) console.log(e);
  console.log(`seo-check ${origin}: sitemap ${r.urls} URL, ${r.pages} trang đã xét, ${r.errs.length} lỗi`);
  if (r.errs.length) { console.log('::error::seo-check: ' + r.errs.length + ' lỗi — không deploy'); process.exit(1); }
}
