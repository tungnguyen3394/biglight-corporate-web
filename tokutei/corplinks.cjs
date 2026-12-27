// Link trong thân bài (viết ở 管理画面, không sửa được ở đây) trỏ về biglight.jp mà thiếu «/» cuối
// (https://biglight.jp/case, https://biglight.jp/service …) đi qua một lần 301. Lúc build thêm «/» —
// CHỈ khi đường dẫn là một thư mục đã biết của biglight.jp (dirs), giữ nguyên ?query và #hash.
//   node tokutei/corplinks.cjs --selftest   (deploy-tokutei.yml chạy trước khi build)
const CORP = 'https://biglight.jp';

// dirs: ['about/', 'service/tokutei-ginou/', …] (có hay không có «/» đầu-cuối đều được)
function corpSlash(html, dirs) {
  const known = new Set([...dirs].map((d) => String(d).replace(/^\/+|\/+$/g, '')).filter(Boolean));
  return html.replace(/href="https:\/\/biglight\.jp\/([^"?#]*[^"?#/])([?#][^"]*)?"/g, (m, p, tail) => (known.has(p) ? `href="${CORP}/${p}/${tail || ''}"` : m));
}

// Thư mục của biglight.jp: mọi trang có tiêu đề riêng trong redesign/seo.cjs + 6 trang ngành /service/field/<slug>/
function corpDirs() {
  return require('../redesign/seo.cjs').DIRS.concat(['kensetsu', 'kogyo', 'inshoku', 'gaishoku', 'unso', 'soko'].map((s) => `service/field/${s}/`));
}

module.exports = { corpSlash, corpDirs };

if (require.main === module && process.argv.includes('--selftest')) {
  const assert = require('assert');
  const D = ['case/', 'service/', 'service/tokutei-ginou/', 'about/company/'];
  const eq = (a, b) => assert.strictEqual(corpSlash(a, D), b);
  eq('<a href="https://biglight.jp/case">x</a>', '<a href="https://biglight.jp/case/">x</a>');
  eq('<a href="https://biglight.jp/service">x</a>', '<a href="https://biglight.jp/service/">x</a>');
  eq('<a href="https://biglight.jp/service/tokutei-ginou#fee">x</a>', '<a href="https://biglight.jp/service/tokutei-ginou/#fee">x</a>');
  eq('<a href="https://biglight.jp/about/company?x=1">x</a>', '<a href="https://biglight.jp/about/company/?x=1">x</a>');
  // đã đúng / không phải thư mục đã biết / tên miền khác → giữ nguyên
  for (const s of ['<a href="https://biglight.jp/case/">x</a>', '<a href="https://biglight.jp/">x</a>', '<a href="https://biglight.jp">x</a>',
    '<a href="https://biglight.jp/assets/biglight-company-profile.pdf">x</a>', '<a href="https://biglight.jp/khong-biet">x</a>',
    '<a href="https://biglight.jp/cases">x</a>', '<a href="https://job.biglight.jp/case">x</a>', '<a href="https://tokutei.biglight.jp/service">x</a>',
    '<img src="https://biglight.jp/case">']) eq(s, s);
  const real = corpDirs();
  for (const d of ['case/', 'service/', 'about/company/', 'service/field/kensetsu/']) assert.ok(real.includes(d), 'thiếu thư mục ' + d);
  assert.strictEqual(corpSlash('<a href="https://biglight.jp/case">a</a><a href="https://biglight.jp/service">b</a>', real), '<a href="https://biglight.jp/case/">a</a><a href="https://biglight.jp/service/">b</a>');
  console.log('corplinks selftest: đúng');
}
