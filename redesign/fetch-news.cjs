// Lấy toàn bộ bài /news/ đang đăng trên biglight.jp (do admin.biglight.jp sinh) → redesign/news.json.
// Chạy trước build ở mỗi lần deploy; lỗi mạng thì giữ news.json cũ (build vẫn chạy được).
// Khi bản mới thay biglight.jp, bước này đổi sang đọc thẳng API của admin.
const fs = require('fs'); const path = require('path');
const BASE = 'https://biglight.jp';
const OUT = path.join(__dirname, 'news.json');

// URL cũ trong bài → URL mới (trang ngành / dịch vụ đổi chỗ)
const MAP = [
  // link chết ngoài site (2026-10-10): trang 育成就労 của 出入国在留管理庁 đổi địa chỉ
  [/https:\/\/www\.moj\.go\.jp\/isa\/policies\/policies\/ikusei\.html/g, 'https://www.moj.go.jp/isa/applications/index_00005.html'],
  [/\/service\/tokutei-ginou\/kogyo-seihin\/?/g, '/service/field/kogyo/'],
  [/\/service\/tokutei-ginou\/kensetsu\/?/g, '/service/field/kensetsu/'],
  [/\/service\/tokutei-ginou\/inshokuryohin\/?/g, '/service/field/inshoku/'],
  [/\/service\/tokutei-ginou\/gaishoku\/?/g, '/service/field/gaishoku/'],
  [/\/service\/jinzai-shoukai\/?/g, '/service/engineer/'],
  [/\/service\/teichaku\/?/g, '/service/tokutei-ginou/'],
  [/href="\/sdgs\/?"/g, 'href="/about/sdgs/"'],
  [/href="\/flow\/?"/g, 'href="/service/"'],
  [/href="\/faq\/?"/g, 'href="/service/tokutei-ginou/#faq"'],
  // 2026-10-12 bài 外食 (gaishoku-tokutei-ginou-teishi-daitaisaku): chữ giữ chỗ trong admin → nội dung thật. Admin vẫn còn chữ cũ (khoá API chưa có ext.admin.write).
  [/<td>製造寄りの業務がある<\/td><td>【担当者が確認】<\/td>/g, '<td>製造寄りの業務がある</td><td>業務内容が受入れ分野の対象業務に当たるか</td>'],
  [/<td>通訳・企画など<\/td><td>【担当者が確認】<\/td>/g, '<td>通訳・企画など</td><td>学歴・職歴と業務内容の関連性</td>'],
  [/<h2 id="toc-5">5\. 事例<\/h2><p>【事例: 担当者が記入】<\/p><h2 id="toc-6">6\. FAQ<\/h2>/g, '<h2 id="toc-5">5. FAQ</h2>'],
  [/Q4 2号は？ 【担当者が確認】/g, 'Q4 2号は？ 取扱いは農林水産省の最新の発表をご確認ください。個別のケースは無料相談でお調べします。'],
];
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const strip = (h) => dec(h.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

// NEWS_DIR = bản sao thư mục web cũ trên VPS (/var/www/biglight, admin.biglight.jp ghi /news/ vào đó).
// Sau khi biglight.jp chuyển sang giao diện mới, /news/<bài>/ trên mạng là trang của CHÍNH bản này → phải đọc file gốc.
const NEWS_DIR = process.env.NEWS_DIR || '';
async function get(u) {
  if (NEWS_DIR) { const p = path.join(NEWS_DIR, new URL(u).pathname, 'index.html'); if (!fs.existsSync(p)) throw new Error(p + ' không có'); return fs.readFileSync(p, 'utf8'); }
  const r = await fetch(u, { headers: { 'User-Agent': 'BIGLIGHT-redesign-build' } }); if (!r.ok) throw new Error(u + ' ' + r.status); return r.text();
}

// Dọn thân bài do admin.biglight.jp sinh (dùng cho bài /news/ ở đây VÀ bài 特定技能ノート lấy qua API — tokutei/build.cjs):
// link cũ → mới, /assets/ → địa chỉ đầy đủ, bỏ đoạn trống, bỏ dòng tiêu đề lặp, bọc bảng trong khung cuộn.
function cleanBody(body, title, slug) {
  body = String(body || '').replace(/ contenteditable="false"/g, '').replace(/(src|href)="\/assets\//g, `$1="${BASE}/assets/`);
  for (const [re, to] of MAP) body = body.replace(re, to);
  if (/【[^】]*(担当者|記入|要確認)[^】]*】/.test(body)) console.warn('⚠ còn chữ giữ chỗ trong bài:', slug);
  // dọn: đoạn trống <p><br></p>, và dòng tiêu đề trơn lặp lại ngay sau mục lục
  body = body.replace(/<p>(?:\s|<br\s*\/?>|&nbsp;)*<\/p>/g, '');
  const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  body = body.replace(new RegExp('(</div>|</nav>)\\s*' + reEsc(title) + '\\s*(?=<)'), '$1');
  body = body.replace(new RegExp('^\\s*' + reEsc(title) + '\\s*(?=<)'), '');
  // bảng không có khung cuộn → bọc lại (tránh tràn ngang trên điện thoại)
  body = body.replace(/<div class="nbody-tablewrap">\s*<table/g, '<table data-w').replace(/<table(?! data-w)/g, '<div class="nbody-tablewrap"><table').replace(/<table data-w/g, '<div class="nbody-tablewrap"><table').replace(/<\/table>(?!\s*<\/div>)/g, '</table></div>');
  return body;
}

async function article(slug) {
  const h = await get(`${BASE}/news/${slug}/`);
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).find((j) => j && /BlogPosting|Article|NewsArticle/.test(j['@type']));
  const cat = strip((h.match(/<span class="ncat[^"]*">([\s\S]*?)<\/span>/) || [])[1] || 'お知らせ');
  const title = strip((h.match(/<h1>([\s\S]*?)<\/h1>/) || [])[1] || (ld && ld.headline) || slug);
  // thân bài: từ <div class="nbody"> tới khối FAQ / CTA / tags / share
  const a = h.indexOf('<div class="nbody">');
  let end = h.length;
  for (const mk of ['<div class="nfaq">', '<div class="ncta">', '<div class="nrelated">', '<div class="ntags">', '<div class="nshare">']) { const i = h.indexOf(mk, a); if (i > a && i < end) end = i; }
  let body = a > 0 ? h.slice(a + '<div class="nbody">'.length, end).trim().replace(/<\/div>\s*$/, '') : '';
  body = cleanBody(body, title, slug);
  // FAQ của bài → [câu hỏi, trả lời]
  const fq = h.slice(h.indexOf('<div class="nfaq">') > 0 ? h.indexOf('<div class="nfaq">') : h.length);
  const faq = [...fq.matchAll(/<summary>([\s\S]*?)<\/summary><div>([\s\S]*?)<\/div><\/details>/g)].map(([, q, x]) => [strip(q), strip(x)]);
  const tags = [...h.slice(h.indexOf('<div class="ntags">')).matchAll(/<a [^>]*>#([^<]+)<\/a>/g)].slice(0, 8).map((m) => dec(m[1]));
  const date = ((ld && ld.datePublished) || '').slice(0, 10) || ((h.match(/公開 (\d{4}\.\d{2}\.\d{2})/) || [])[1] || '').replace(/\./g, '-');
  const img = (ld && [].concat(ld.image || [])[0]) || `${BASE}/assets/og-image.jpg`;
  const chars = strip(body).length;
  const mod = ((ld && ld.dateModified) || '').slice(0, 10);
  return { slug, title, cat, date: date.replace(/-/g, '.'), mod: mod ? mod.replace(/-/g, '.') : '', desc: (ld && ld.description) || strip(body).slice(0, 110), img: img.startsWith('/') ? BASE + img : img, read: `約${Math.max(1, Math.round(chars / 500))}分`, tags, faq, body };
}

module.exports = { cleanBody };
if (require.main === module) (async () => {
  try {
    const list = await get(`${BASE}/news/`);
    const slugs = [...new Set([...list.matchAll(/href="(?:https:\/\/biglight\.jp)?\/news\/([a-z0-9-]+)\/"/g)].map((m) => m[1]).filter((s) => s !== 'tag' && s !== 'page'))];
    const items = [];
    for (const s of slugs) { try { items.push(await article(s)); } catch (e) { console.warn('skip', s, e.message); } }
    // 2026-12-12: biglight.jp chỉ còn お知らせ (bài HR Magazine sang 特定技能ノート) → ít bài là bình thường; chỉ dừng khi không đọc được bài nào
    if (!items.length && slugs.length) throw new Error('không đọc được bài nào (' + slugs.length + ' link)');
    /* 2027-01-01: HTML から 読めない 項目を 管理画面の 公開 API から 足す（SEOタイトル・Noindex・画像の Alt・固定）。
       読めない ときは 足さずに 続ける（記事は これまで どおり 出る）。古い URL → いまの URL の 一覧も ここで 取る（build.cjs が 301 に する）。 */
    const ADMIN = process.env.ADMIN_PUBLIC || 'https://admin.biglight.jp';
    const aj = async (p) => { const r = await fetch(ADMIN + p, { headers: { 'User-Agent': 'BIGLIGHT-redesign-build' }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); };
    try {
      const meta = new Map(((await aj('/api/public/corp/posts')).items || []).map((p) => [p.slug, p]));
      for (const it of items) { const m = meta.get(it.slug); if (!m) continue;
        const seo = String(m.seo_title || '').replace(/\s+/g, ' ').trim(), alt = String(m.cover_alt || '').replace(/\s+/g, ' ').trim();
        if (seo) it.seo = seo; if (alt) it.alt = alt; if (m.robots_index === false) it.noidx = true; if (m.pinned === true) it.pin = true; }
      console.log('admin meta:', meta.size);
    } catch (e) { console.warn('⚠ không đọc được /api/public/corp/posts (' + e.message + ') — bỏ qua SEOタイトル/Noindex/Alt/固定'); }
    try {
      const red = ((await aj('/api/public/redirects')).items || []).filter((x) => x && /^[a-z0-9-]+$/.test(x.from) && /^[a-z0-9-]+$/.test(x.to) && ['corp', 'tokutei'].includes(x.site) && ['corp', 'tokutei'].includes(x.to_site));
      fs.writeFileSync(path.join(__dirname, 'news-redirects.json'), JSON.stringify(red, null, 1));
      console.log('redirects:', red.length);
    } catch (e) { console.warn('⚠ không đọc được /api/public/redirects (' + e.message + ') — giữ bản cũ'); }
    items.sort((x, y) => (y.date > x.date ? 1 : y.date < x.date ? -1 : 0));
    fs.writeFileSync(OUT, JSON.stringify(items, null, 1));
    console.log('news:', items.length, 'bài');
  } catch (e) {
    console.warn('KHÔNG lấy được tin mới, dùng news.json cũ:', e.message);
    if (!fs.existsSync(OUT)) process.exit(1);
  }
})();
