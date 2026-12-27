#!/usr/bin/env node
// Thử tools/seo-check.cjs: một bản build tốt phải qua, mỗi bản hỏng phải bị đúng luật đó bắt.
//   node tools/seo-check.test.cjs
const fs = require('fs'); const os = require('os'); const path = require('path'); const assert = require('assert');
const { check, xmlError } = require('./seo-check.cjs');
const O = 'https://example.test';
const DESC = 'これは二十文字以上ある説明文のサンプルです。十分な長さ。';
const html = (url, { desc = DESC, robots = 'index,follow', canonical = O + url } = {}) => `<!doctype html><html><head><title>ページのタイトルです</title>
${desc === null ? '' : `<meta name="description" content="${desc}">`}
<meta name="robots" content="${robots}">
${canonical === null ? '' : `<link rel="canonical" href="${canonical}">`}
</head><body><h1>x</h1></body></html>`;
const sitemap = (urls) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${O}${u}</loc><lastmod>2026-12-26</lastmod></url>`).join('\n')}\n</urlset>\n`;

const TMP = [];
function fixture(mut) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-check-')); TMP.push(d);
  const files = { 'index.html': html('/'), 'a/index.html': html('/a/'), 'b/index.html': html('/b/'),
    '404.html': html('/404.html', { robots: 'noindex', desc: null, canonical: null }),   // cố ý noindex, không trong sitemap
    'sitemap.xml': sitemap(['/', '/a/', '/b/']), 'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${O}/sitemap.xml\n` };
  if (mut) mut(files);
  for (const [f, c] of Object.entries(files)) { if (c === null) continue; fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), c); }
  return d;
}
const run = (mut, min = 3) => check(fixture(mut), O, min).errs;
const only = (errs, rule, n = 1) => { assert.strictEqual(errs.length, n, 'số lỗi: ' + JSON.stringify(errs)); for (const e of errs) assert.ok(e.startsWith(rule + ':'), `mong ${rule}, được: ${e}`); };

let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok  ' + name); };

t('bản build tốt qua (trang 404 noindex ngoài sitemap không bị xét)', () => assert.deepStrictEqual(run(), []));
t('(a) thiếu meta description', () => only(run((f) => { f['a/index.html'] = html('/a/', { desc: null }); }), 'DESCRIPTION'));
t('(a) meta description ngắn hơn 20 ký tự', () => only(run((f) => { f['a/index.html'] = html('/a/', { desc: '短い説明' }); }), 'DESCRIPTION'));
t('(a) description đúng 20 ký tự thì qua', () => assert.deepStrictEqual(run((f) => { f['a/index.html'] = html('/a/', { desc: 'あ'.repeat(20) }); }), []));
t('(b) trang trong sitemap có noindex', () => only(run((f) => { f['b/index.html'] = html('/b/', { robots: 'noindex,follow' }); }), 'NOINDEX'));
t('(c) sitemap không đúng XML (thẻ không đóng)', () => only(run((f) => { f['sitemap.xml'] = f['sitemap.xml'].replace('</urlset>', ''); }), 'SITEMAP'));
t('(c) sitemap không đúng XML (& trần)', () => only(run((f) => { f['sitemap.xml'] = f['sitemap.xml'].replace('2026-12-26', 'a & b'); }), 'SITEMAP'));
t('(c) sitemap quá ít URL', () => only(run(null, 4), 'SITEMAP'));
t('(c) URL trong sitemap không có file', () => only(run((f) => { f['sitemap.xml'] = sitemap(['/', '/a/', '/b/', '/khong-co/']); }), 'SITEMAP'));
t('(c) canonical không phải chính nó', () => only(run((f) => { f['a/index.html'] = html('/a/', { canonical: O + '/b/' }); }), 'CANONICAL'));
t('(c) thiếu canonical', () => only(run((f) => { f['a/index.html'] = html('/a/', { canonical: null }); }), 'CANONICAL'));
t('(c) URL ngoài origin', () => only(run((f) => { f['sitemap.xml'] = sitemap(['/', '/a/', '/b/']).replace(`${O}/b/`, 'https://khac.test/b/'); }), 'SITEMAP'));
t('(c) thiếu sitemap.xml', () => only(run((f) => { f['sitemap.xml'] = null; }, 0), 'SITEMAP'));
t('(d) thiếu robots.txt', () => only(run((f) => { f['robots.txt'] = null; }), 'ROBOTS'));
t('(d) robots.txt có «Disallow: /»', () => only(run((f) => { f['robots.txt'] = 'User-agent: *\nDisallow: /\n'; }), 'ROBOTS'));
t('(d) «Disallow: /admin/» không bị bắt', () => assert.deepStrictEqual(run((f) => { f['robots.txt'] = 'User-agent: *\nDisallow: /admin/\nAllow: /\n'; }), []));
t('xmlError: sitemap có xhtml:link tự đóng là đúng', () => assert.strictEqual(xmlError('<?xml version="1.0"?>\n<urlset xmlns:xhtml="x"><url><loc>https://a/</loc><xhtml:link rel="alternate" hreflang="en" href="https://a/en/"/></url></urlset>'), ''));
t('xmlError: thẻ đóng lệch', () => assert.ok(xmlError('<?xml version="1.0"?><urlset><url><loc>x</url></loc></urlset>')));
for (const d of TMP) fs.rmSync(d, { recursive: true, force: true });
console.log(`seo-check.test: ${n} phép thử đều đúng`);
