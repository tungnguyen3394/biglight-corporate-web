// 特定技能ノート（tokutei.biglight.jp）— trang tin cho doanh nghiệp tiếp nhận, kéo khách về biglight.jp.
// Nguồn bài (2026-12-12): bài có 掲載先 = 特定技能ノート ở admin.biglight.jp → tokutei/data/posts.json (tokutei/fetch-admin.cjs, API công khai).
// redesign/news.json (bài /news/ của biglight.jp) chỉ còn là dự phòng cho bài HR Magazine chưa kịp chuyển.
// Số liệu 19 分野: redesign/gov.json (cùng file trang 特定技能 của biglight.jp dùng).
// Giao diện = mẫu "Bước 1" CEO chọn 2026-12-12 (canvas LVcwdC87xT9KUcoczPRuus).
//
// MOVED = false: bài HR Magazine vẫn ở biglight.jp/news/ → canonical bài trỏ về biglight.jp, cả trang noindex
//   (nhãn Caddy X-Robots-Tag + meta). CEO chốt "chuyển" → MOVED = true: canonical về đây, bỏ noindex,
//   và biglight.jp 301 /news/<bài HR Magazine>/ → https://tokutei.biglight.jp/articles/<bài>/.
const fs = require('fs'); const path = require('path'); const crypto = require('crypto');

const MOVED = process.env.TOKUTEI_MOVED === '1';
// 2026-12-12 CEO: nộp Google/Bing → trang được index. Riêng bài HR Magazine chưa chuyển (canonical về biglight.jp) vẫn noindex để không tranh hạng với bài gốc.
const INDEX = process.env.TOKUTEI_INDEX !== '0';
const SITE = 'https://tokutei.biglight.jp';
const CORP = 'https://biglight.jp';
// 2026-12-23 一つの 組織ノード: biglight.jp と 同じ @id（https://biglight.jp/#org）・同じ 中身（redesign/seo.cjs の ORG）。
// 解散した ベトナム子会社（subOrganization）は ここには 出さない。
const ORG_LD = (() => { const o = Object.assign({ '@context': 'https://schema.org' }, require('../redesign/seo.cjs').ORG); delete o.subOrganization; return o; })();
const ORG_ID = ORG_LD['@id'];
const OUT = path.join(__dirname, 'dist');
const SRC = path.join(__dirname, 'src');
const NEWS_CORP = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'redesign', 'news.json'), 'utf8')).filter((n) => n.cat === 'HR Magazine');
// 2026-12-12: bài viết ở tokutei.biglight.jp/admin + 受入れ実績 (CRM) — tokutei/fetch-admin.cjs ghi vào tokutei/data/
const readData = (f) => { try { const j = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', f), 'utf8')); return Array.isArray(j) ? j : []; } catch (e) { return []; } };
const jst = (v) => (v && !isNaN(new Date(v)) ? new Date(new Date(v).getTime() + 9 * 3600e3).toISOString().slice(0, 19) + '+09:00' : '');   // 2027-01-02 構造化データ・article:published_time は 時刻つき（日本時間）
const jpd = (v) => (v ? new Date(new Date(v).getTime() + 9 * 3600e3).toISOString().slice(0, 10).replace(/-/g, '.') : '');
const plain = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const { cleanBody } = require('../redesign/fetch-news.cjs');
// 2026-12-26 ảnh bìa bài viết về cùng tên miền (/img/cover/…) — tokutei/fetch-covers.cjs; ảnh nào chưa tải được thì giữ địa chỉ gốc. og:image / JSON-LD vẫn dùng địa chỉ gốc (n.img).
const COVERS = require('./fetch-covers.cjs');
try { require('child_process').execFileSync(process.execPath, [path.join(__dirname, 'fetch-covers.cjs')], { stdio: 'inherit', timeout: 180000 }); } catch (e) { console.warn('⚠ fetch-covers lỗi — dùng ảnh bìa ở địa chỉ gốc'); }
const COVER_USED = new Set();
const coverSrc = (u) => { const f = COVERS.nameOf(u); try { if (f && fs.statSync(path.join(COVERS.DIR, f)).size > 0) { COVER_USED.add(f); return '/img/cover/' + f; } } catch (e) {} return u; };
const OWN = readData('posts.json').filter((p) => p && p.slug && p.title).map((p) => Object.assign(p, { body: cleanBody(p.body, String(p.title), String(p.slug)) })).map((p) => ({
  slug: String(p.slug), title: String(p.title), cat: '特定技能ノート', catId: String(p.category || 'tokutei'), own: true,
  // 2026-12-28 admin の「SEOタイトル」= <title>・og:title（H1 と 構造化データ の headline は タイトル の まま）。「Noindex」= noindex + sitemap・RSS・llms.txt から 外す。
  seo: String(p.seo_title || '').replace(/\s+/g, ' ').trim(), noidx: p.robots_index === false,
  // 2027-01-01 管理画面の「Alt テキスト」= 記事の 先頭の 画像の alt（空なら タイトル）
  alt: String(p.cover_alt || '').replace(/\s+/g, ' ').trim(),
  // ngày sửa sớm hơn ngày đăng (bài hẹn giờ: sửa xong rồi mới tới giờ đăng) → coi như chưa sửa, không hiện 「更新」
  date: jpd(p.published_at), mod: jpd(p.updated_at) > jpd(p.published_at) ? jpd(p.updated_at) : jpd(p.published_at),
  pubT: jst(p.published_at), modT: jpd(p.updated_at) > jpd(p.published_at) ? jst(p.updated_at) : jst(p.published_at), desc: String(p.meta_description || p.excerpt || plain(p.body).slice(0, 110)),
  img: ((i) => (i ? (i.startsWith('/') ? CORP + i : i) : SITE + '/og.png'))(String(p.cover_image || p.og_image || '')),
  read: `約${Math.max(1, Math.round(plain(p.body).length / 500))}分`, tags: String(p.tags || '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, 8),
  faq: (Array.isArray(p.faq) ? p.faq : []).filter((x) => x && x.q && x.a).map((x) => [String(x.q), String(x.a)]), body: String(p.body || ''),
}));
const NEWS = OWN.concat(NEWS_CORP.filter((n) => !OWN.some((o) => o.slug === n.slug))).sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0));
const OWN_SLUGS = new Set(OWN.map((o) => o.slug));
// 2026-12-21 CEO: chỉ hiện 入社 (入社日 ở CRM 雇用管理); 内定 không đưa lên trang nữa.
const FEED = readData('feed.json').filter((x) => x && x.date && x.nationality && x.field && x.kind !== '内定');
const PARTNERS = require('../redesign/partners.cjs');
const ILLU = require('./illu.cjs');
const GOVL = require('./govlinks.cjs');
const { corpSlash, corpDirs } = require('./corplinks.cjs'); const CORP_DIRS = corpDirs();
const GOV = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'redesign', 'gov.json'), 'utf8'));
const TEL = '0120-300-832', TELH = 'tel:0120300832';

const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (n) => (n == null ? '—' : Number(n).toLocaleString('ja-JP'));
const iso = (d) => String(d || '').replace(/\./g, '-');

// ---------- phân loại ----------
const CATS = [
  { id: 'seido', name: '制度改正', re: /改正|必須に|停止|新設|運用要領|手数料|閣議|上限|見込数/, c: 'c-lime' },
  { id: 'ikusei', name: '育成就労', re: /育成就労|技能実習/, c: 'c-blue' },
  { id: 'teichaku', name: '定着・労務', re: /定着|離職|届出|面接|賃金|雇用管理|辞める/, c: 'c-teal' },
  { id: 'bunya', name: '分野別', re: /建設|製造|外食|介護|物流|運送|溶接|宿泊|農業/, c: 'c-coral' },
  { id: 'tokutei', name: '特定技能', re: /./, c: 'c-orange' },
];
// tiêu đề + mô tả trang danh mục (SEO): có từ khoá, 70–110 chữ
const CAT_SEO = {
  seido: ['特定技能の制度改正・最新情報', '特定技能・育成就労の制度改正、運用要領の変更、受入れ見込数や手数料の見直しなど、受入れ企業が押さえておきたい最新情報を、公表資料をもとに解説した記事の一覧です。'],
  ikusei: ['育成就労制度の解説記事', '技能実習に代わる育成就労制度について、受入れの条件、特定技能への移行、企業が準備することを、受入れ企業のご担当者に向けて解説した記事の一覧です。'],
  teichaku: ['外国人材の定着・労務管理の記事', '特定技能外国人の定着、離職の防ぎ方、面接、賃金、届出、雇用管理など、入社後の実務を登録支援機関の現場の経験から解説した記事の一覧です。'],
  bunya: ['特定技能の分野別 解説記事', '建設、工業製品製造業、飲食料品製造業、外食業、介護、物流など、特定技能の分野ごとの受入れ条件・試験・手続きを解説した記事の一覧です。'],
  tokutei: ['特定技能の解説記事', '特定技能1号・2号の制度、費用、採用の流れ、在留資格の手続き、支援の内容まで、受入れ企業が知りたいことを解説した記事の一覧です。'],
};
const textOf = (n) => n.title + ' ' + (n.tags || []).join(' ');
const catsOf = (n) => {
  const own = n.catId && CATS.find((c) => c.id === n.catId);
  // bài ở admin: chuyên mục đã chọn đứng đầu, rồi tới các mục khớp tiêu đề + tag (như bài HR Magazine trước đây), 特定技能 luôn có
  const auto = CATS.filter((c) => c.id === 'tokutei' || c.re.test(textOf(n)));
  if (own) return [own].concat(auto.filter((c) => c !== own));
  return auto;
};
const mainCat = (n) => catsOf(n)[0];

// ---------- 19 分野 ----------
const FIELDS = [
  ['kaigo', '介護', /介護/], ['building-cleaning', 'ビルクリーニング', /ビルクリーニング/], ['linen', 'リネンサプライ', /リネン/],
  ['kogyo', '工業製品製造業', /工業製品|溶接|機械加工/], ['kensetsu', '建設', /建設/], ['zosen', '造船・舶用工業', /造船/],
  ['seibi', '自動車整備', /自動車整備/], ['koku', '航空', /航空/], ['shukuhaku', '宿泊', /宿泊/], ['unso', '自動車運送業', /運送|ドライバー/],
  ['tetsudo', '鉄道', /鉄道/], ['soko', '物流倉庫', /物流倉庫|倉庫/], ['nogyo', '農業', /農業/], ['gyogyo', '漁業', /漁業/],
  ['inshoku', '飲食料品製造業', /飲食料品/], ['gaishoku', '外食業', /外食|飲食店/], ['ringyo', '林業', /林業/], ['mokuzai', '木材産業', /木材/], ['shigen', '資源循環', /資源循環/],
].map(([slug, name, re]) => {
  const S = GOV.ssw;
  const t1 = S.byField1[name], t2 = S.byField2[name] == null ? null : S.byField2[name], cap = S.cap.t1[name], ik = S.cap.ikusei[name], jul = S.jul.t1[name];
  const pct = cap && t1 != null ? Math.round((t1 / cap) * 1000) / 10 : null;
  const corp = ['kensetsu', 'kogyo', 'inshoku', 'gaishoku', 'unso', 'soko'].includes(slug) ? `${CORP}/service/field/${slug}/` : '';
  const guide = ['kensetsu', 'kogyo', 'inshoku', 'gaishoku', 'unso', 'soko'].includes(slug) ? 'field-' + slug : 'guide';   // 介護ガイド: CRM の リンク先 biglight.jp/guide/kaigo/ が 404（2026-12-12）→ 直るまで 出さない
  // ảnh: 6 ngành có trang ở biglight.jp + 介護 (ảnh minh hoạ dùng ở 介護 受入れガイド, CEO duyệt 2026-12-07)
  const img = corp || slug === 'kaigo' ? `field-${slug}.webp` : '';
  return { slug, name, re, t1, t2, cap, ik, jul, pct, corp, guide, img };
});
const NAVF = [['kaigo', '介護'], ['inshoku', '飲食料品製造'], ['kogyo', '工業製品製造'], ['kensetsu', '建設'], ['gaishoku', '外食']];
const fieldArticles = (f) => NEWS.filter((n) => f.re.test(n.title));
// 2027-01-02 監査: 記事 → 分野ページ が 0/25。タイトル・タグに 分野名が ある 記事は その 分野へ（3つまで）、無ければ 全19分野へ
const fieldsOf = (n) => { const t = FIELDS.filter((f) => f.re.test(n.title)); return t.concat(FIELDS.filter((f) => !t.includes(f) && f.re.test((n.tags || []).join(' ')))).slice(0, 3); };
const fieldForArticle = (n) => { const fs_ = fieldsOf(n);
  return `<p class="src">分野別の数字と条件：${fs_.length ? fs_.map((f) => `<a href="/field/${f.slug}/">特定技能「${esc(f.name)}」分野</a>`).join('、') + '。ほかの分野は' : ''}<a href="/field/">特定技能の全19分野</a>${fs_.length ? 'へ。' : '。'}</p>`; };
// 近い 分野（分野ページ どうしを つなぐ。gyogyo・mokuzai・ringyo・shigen・shukuhaku・tetsudo は 一覧 からしか 入れなかった）
const FGROUP = [['kogyo', 'inshoku', 'zosen', 'mokuzai', 'shigen'], ['kensetsu', 'seibi', 'koku', 'tetsudo', 'unso', 'soko'], ['kaigo', 'building-cleaning', 'linen', 'shukuhaku', 'gaishoku'], ['nogyo', 'gyogyo', 'ringyo', 'mokuzai', 'inshoku']];
const nearFields = (f) => FGROUP.filter((g) => g.includes(f.slug)).flat().filter((s, i, a) => s !== f.slug && a.indexOf(s) === i).map((s) => FIELDS.find((x) => x.slug === s));
const FRICH = require('./fields.cjs').F;

// ---------- tài liệu (CRM materials/request: id phải có trong MATERIALS của CRM) ----------
const MATS = [
  { id: 'guide', name: '特定技能ガイド', desc: '制度・最新の数字・採用の流れ・支援を図で解説', meta: 'A4横 33ページ', img: 'guide' },
  { id: 'preparation', name: '受入れ準備ガイド', desc: 'チェックリスト・住まい・入社の週・届出・記入シート', meta: 'A4横 19ページ', img: 'preparation' },
  { id: 'field-kensetsu', name: '建設分野ガイド', desc: '数字・仕事・試験・JAC・CCUS・手続き', meta: 'A4横', img: 'field-kensetsu' },
  { id: 'field-kogyo', name: '工業製品製造業分野ガイド', desc: '業務区分・試験・手続き・事例', meta: 'A4横', img: 'field-kogyo' },
  { id: 'field-inshoku', name: '飲食料品製造業分野ガイド', desc: '数字・仕事・試験・手続き・事例', meta: 'A4横', img: 'field-inshoku' },
  { id: 'field-gaishoku', name: '外食業分野ガイド', desc: '受入れ停止後の採用の考え方と手続き', meta: 'A4横', img: 'field-gaishoku' },
  { id: 'field-unso', name: '自動車運送業分野ガイド', desc: 'ドライバーの受入れ条件・免許・手続き', meta: 'A4横', img: 'field-unso' },
  { id: 'field-soko', name: '物流倉庫分野ガイド', desc: '2027年4月からの受入れに向けた準備', meta: 'A4横', img: 'field-soko' },
  { id: 'logistics', name: '物流人材ガイド', desc: '自動車運送業・物流倉庫の制度と受入れ条件', meta: 'A4横 17ページ', img: 'logistics' },
];
const matCover = (m) => (m.img ? `${CORP}/img/material-${m.img}.jpg` : '');

// ---------- tài sản tĩnh (đổi tên = ?v=băm) ----------
const CSS = fs.readFileSync(path.join(SRC, 'tk.css'), 'utf8');
const JS = fs.readFileSync(path.join(SRC, 'tk.js'), 'utf8');
const ver = (s) => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);
const CSSV = ver(CSS), JSV = ver(JS);

// ロゴ B「三行と灯り」(CEO 2026-12-12): ノートの 3 行 + 行末の 灯り（オレンジの丸）
const MARK = (w = 40, stroke = '#1c2b33') => `<svg width="${w}" height="${w}" viewBox="0 0 96 96" aria-hidden="true"><rect x="12" y="18" width="72" height="13" rx="6.5" fill="${stroke}"/><rect x="12" y="41.5" width="72" height="13" rx="6.5" fill="${stroke}"/><rect x="12" y="65" width="38" height="13" rx="6.5" fill="${stroke}"/><circle cx="72" cy="71.5" r="12" fill="#f08a24"/></svg>`;
const ICON = {
  dl: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  chat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>',
  tel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

// ---------- khung trang ----------
// 2026-12-26 LCP điện thoại (Lighthouse: /articles/ 5.1 s, FCP 2.4 s):
//  · CSS Google Fonts (122 KB) không còn chặn lần vẽ đầu: <link rel="preload" as="style" id="gf"> → tk.js đổi thành stylesheet.
//    CSP của site này: script-src 'self' (KHÔNG inline script, KHÔNG onload=) → phải làm trong tk.js; tắt JS thì <noscript> lo. Font vẫn y như cũ (display=swap).
//  · ảnh fetchpriority="high" đầu tiên trong trang → <link rel="preload" as="image"> đầu <head>; ảnh ở biglight.jp (アイキャッチ) thì thêm preconnect
//  · imgset(): ảnh /img/<tên>.webp có bản nhỏ <tên>-w<N>.webp (redesign/tools/img-variants.sh) → srcset
//  · 2027-01-01 Noto Sans JP は 太さを 範囲（400..900）で 指定: 字の ファイルは 同じまま、CSS だけ 125 KB → 32 KB（太さを 並べると 同じ 定義が 4 回 くり返される）
const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&family=Noto+Sans+JP:wght@400..900&display=swap';
const IMGSIZE = require('../redesign/imgsize.cjs');
const imgset = (file, sizes) => { // file = tên trong tokutei/src/img
  const dir = path.join(SRC, 'img'); const vs = IMGSIZE.variants(dir, file); if (!vs.length) return '';
  return ` srcset="${vs.map((v) => `/img/${v.f} ${v.w}w`).concat(`/img/${file} ${IMGSIZE.size(path.join(dir, file))[0]}w`).join(', ')}" sizes="${sizes}"`;
};
function preloadImg(body) {
  const img = body.match(/(<source [^>]*type="image\/webp"[^>]*>)?<img [^>]*fetchpriority="high"[^>]*>/); const tag = img ? img[1] || img[0] : ''; // <picture>: lấy <source> WebP
  if (!tag) return '';
  const at = (k) => { const x = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return x ? x[1] : ''; };
  const src = at('src'), set = at('srcset');
  const pc = src.startsWith(CORP + '/') ? `<link rel="preconnect" href="${CORP}">\n` : '';
  return pc + `<link rel="preload" as="image"${/\ssizes=/.test(tag) && set ? ` imagesrcset="${set}" imagesizes="${at('sizes')}"` : ` href="${src || set}"`}${at('type') ? ` type="${at('type')}"` : ''} fetchpriority="high">\n`;
}
function page({ url, title, desc, body, canonical, ld = [], og = '', noindex = false, pub = '', mod = '' }) {
  const can = canonical || SITE + url;
  const robots = INDEX && !noindex ? 'index,follow' : 'noindex,follow';
  const ogImg = og || (rsFile(url, '.png') ? SITE + url + 'og.png' : SITE + '/og.png');
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<meta name="msvalidate.01" content="A49F6269017CABED675010794976AABE">
<link rel="canonical" href="${esc(can)}">
<meta property="og:type" content="${(url.startsWith('/articles/') && url !== '/articles/') || pub ? 'article' : 'website'}">${pub ? `
<meta property="article:published_time" content="${/T/.test(pub) ? pub : pub + 'T09:00:00+09:00'}">
<meta property="article:modified_time" content="${/T/.test(mod || pub) ? mod || pub : (mod || pub) + 'T09:00:00+09:00'}">` : ''}
<meta property="og:site_name" content="特定技能ノート by BIGLIGHT">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(SITE + url)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" title="特定技能ノート" href="/feed.xml">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#f08a24">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${preloadImg(body)}<link rel="preload" as="style" href="${FONTS}" id="gf">
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>
<link rel="stylesheet" href="/assets/tk.css?v=${CSSV}">
${[ORG_LD, { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', name: '特定技能ノート', alternateName: '特定技能ノート by BIGLIGHT', url: SITE + '/', publisher: { '@id': ORG_ID }, inLanguage: 'ja' }].concat(ld).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">本文へスキップ</a>
${header()}
<main id="main">
${body}
</main>
${footer()}
<div class="ck" id="ck" hidden role="region" aria-label="Cookie について"><p>当サイトは、アクセス解析・広告のための Cookie を使用していません。フォームの不正送信の防止とフォントの表示のために、外部サービスへ情報が送信されます。<a href="${CORP}/privacy/" target="_blank" rel="noopener">プライバシーポリシー</a></p><button type="button" id="ck-ok">OK</button></div>
<div class="mbar"><a href="/download/" class="b-or">${ICON.dl}資料ダウンロード</a><a href="${CORP}/contact/" class="b-bl">${ICON.chat}無料相談</a></div>
<script src="/assets/tk.js?v=${JSV}" defer></script>
</body>
</html>
`;
}

/* 2026-12-12 menu 6 mục (CEO: 14 chỗ bấm, hai dãy trùng nhau → khó chọn): 記事 ▾ / 分野 ▾ + 4 link thẳng.
   PC: rê chuột hoặc bấm thì mở; điện thoại: hai nhóm mở sẵn, nút nhóm chỉ là nhãn. */
const CHEV = '<svg class="gn-c" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const navGroup = (id, label, links) => `<div class="gn-g"><button class="gn-b" type="button" aria-expanded="false" aria-controls="${id}">${label}${CHEV}</button><div class="gn-p" id="${id}">${links.map(([u, t]) => `<a href="${u}">${t}</a>`).join('')}</div></div>`;
function header() {
  return `<header class="hd">
  <div class="hd1 wrap">
    <a class="logo" href="/" aria-label="特定技能ノート by BIGLIGHT トップへ">${MARK(44)}<span><b>特定技能ノート</b> <small>by BIGLIGHT</small></span></a>
    <div class="hd-r">
      <a class="hd-tel" href="${TELH}"><b>${ICON.tel}${TEL}</b><small>通話無料　平日 9:00–18:00</small></a>
      <a class="btn b-or" href="/download/">${ICON.dl}資料ダウンロード</a>
      <a class="btn b-bl" href="${CORP}/contact/">${ICON.chat}無料相談</a>
    </div>
    <button class="menu-b" type="button" aria-label="メニュー" aria-expanded="false" aria-controls="mnav">${ICON.menu}</button>
  </div>
  <nav class="hd2 wrap" id="mnav" aria-label="メインメニュー">
    ${navGroup('gn-a', '記事', [['/articles/', 'すべての記事']].concat(CATS.filter((c) => c.id !== 'bunya' && c.id !== 'tokutei').map((c) => [`/category/${c.id}/`, c.name])))}
    ${navGroup('gn-f', '分野', NAVF.map(([s, t]) => [`/field/${s}/`, t]).concat([['/field/', '全19分野']]))}
    <a class="gn-l" href="/support/">人材サポート</a>${FEED.length ? '<a class="gn-l" href="/jisseki/">受入れ実績</a>' : ''}<a class="gn-l" href="/data/">数字で見る</a>${RS ? '<a class="gn-l" href="/research/">リサーチ</a>' : ''}<a class="gn-l" href="/about/">運営会社</a>
    <div class="nm"><a class="btn b-or" href="/download/">${ICON.dl}資料ダウンロード</a><a class="btn b-bl" href="${CORP}/contact/">${ICON.chat}無料相談</a><a class="btn b-ln" href="${TELH}">${ICON.tel}${TEL}（通話無料）</a></div>
  </nav>
</header>`;
}

function footer() {
  return `<footer class="ft">
  <div class="wrap ft-in">
    <div class="ft-l">
      <a class="logo logo-w" href="/">${MARK(40, '#ffffff', '#474645')}<span><b>特定技能ノート</b><small>by BIGLIGHT</small></span></a>
      <p>運営：<a href="${CORP}/">BIGLIGHT株式会社</a>（愛知県名古屋市北区）<br>登録支援機関 21登-006596 ／ 有料職業紹介事業 23-ユ-302414<br>法人番号 ${ORG_LD.taxID}</p>
      <a class="btn b-wh" href="${CORP}/service/tokutei-ginou/">BIGLIGHT の特定技能サービスを見る${ICON.arrow}</a>
    </div>
    <nav class="ft-n" aria-label="フッターメニュー">
      <div><b>記事</b>${CATS.map((c) => `<a href="/category/${c.id}/">${c.name}</a>`).join('')}<a href="/articles/">記事一覧</a></div>
      <div><b>分野</b>${FIELDS.slice(0, 8).map((f) => `<a href="/field/${f.slug}/">${f.name}</a>`).join('')}<a href="/field/">全19分野</a></div>
      <div><b>サイト</b><a href="/support/">人材サポート</a>${FEED.length ? '<a href="/jisseki/">受入れ実績</a>' : ''}<a href="/data/">数字で見る</a>${RS ? '<a href="/research/">BIGLIGHT リサーチ</a>' : ''}<a href="/download/">資料ダウンロード</a><a href="/about/">運営会社・編集方針</a><a href="${CORP}/contact/">無料相談</a><a href="${CORP}/privacy/">プライバシーポリシー</a></div>
      <div><b>BIGLIGHT</b><a href="${CORP}/">BIGLIGHT株式会社</a><a href="https://job.biglight.jp/">BIGLIGHT JOB（求人）</a><a href="https://academy.biglight.jp/">BIGLIGHT アカデミー</a></div>
    </nav>
  </div>
  <div class="wrap ft-c">© BIGLIGHT株式会社</div>
</footer>`;
}

// ---------- mảnh dùng chung ----------
const label = (c) => `<span class="lb ${c.c}">${c.name}</span>`;
function card(n, lcp) { // lcp = thẻ đầu của trang danh sách: ảnh lớn nhất màn hình đầu trên điện thoại → tải ngay, ưu tiên cao
  const c = mainCat(n);
  return `<a class="card" href="/articles/${n.slug}/">
    <div class="card-i"><img src="${esc(coverSrc(n.img))}" alt="${esc(n.title)}" ${lcp ? 'fetchpriority="high"' : 'loading="lazy"'} width="640" height="360"></div>
    <div class="card-b"><div class="card-m">${label(c)}<time datetime="${iso(n.date)}">${n.date}</time></div><b>${esc(n.title)}</b></div>
  </a>`;
}
const crumbs = (items) => `<nav class="bc wrap" aria-label="パンくずリスト"><a href="/">トップ</a>${items.map(([t, u]) => (u ? `<span aria-hidden="true">›</span><a href="${u}">${esc(t)}</a>` : `<span aria-hidden="true">›</span><span aria-current="page">${esc(t)}</span>`)).join('')}</nav>`;
const crumbsLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['トップ', '/']].concat(items).map(([t, u], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: SITE + (u || '') })) });
// 2026-12-21 CEO: 3 số màn đầu = biglight.jp (50万人+ / 600+ / 80+, bỏ 設立 2021). Số cộng đồng lấy chung redesign/community.cjs.
const COMM = require('../redesign/community.cjs');
const stats = () => `<div class="stats">
  <div class="st st-or"><span>運営コミュニティ</span><b>${COMM.TOTAL.n}<small>${COMM.TOTAL.u}</small></b></div>
  <div class="st st-bl"><span>人材紹介実績</span><b>600<small>名+</small></b></div>
  <div class="st st-li"><span>取引企業</span><b>80<small>社+</small></b></div>
</div><p class="st-n">${COMM.TOTAL.asOf}時点　<a href="/about/#numbers">数字について</a></p>`;
const dlBand = (m) => `<section class="sec"><div class="wrap"><div class="band">
  <div class="band-t">${matCover(m) ? `<img src="${matCover(m)}" alt="${esc(m.name)}（無料資料）" width="150" height="106" loading="lazy">` : ''}<div><small>無料資料</small><b>${esc(m.name)}</b><p>${esc(m.desc)}</p></div></div>
  <a class="btn b-ye big" href="/download/?doc=${m.id}">${ICON.dl}無料でダウンロード</a>
</div></div></section>`;
const matById = (id) => MATS.find((m) => m.id === id) || MATS[0];

// ---------- 受入れ実績 (CRM 雇用管理 → admin → đây). Không tên người, không tên công ty ----------
const fdate = (d) => String(d).replace(/-/g, '.');
const isNaitei = (x) => x.kind === '内定';
const feedLine = (x) => `${esc(x.nationality)}出身の${x.n}名が、${x.pref ? esc(x.pref) + 'の' : ''}${esc(x.field)}の企業${isNaitei(x) ? 'から内定' : 'に入社'}`;
// Cờ quốc tịch: tokutei/src/img/flags/<mã>.svg (flag-icons 7.2.3, MIT). Nước chưa có cờ thì chỉ hiện chữ.
const FLAG = { 'ベトナム': 'vn', 'フィリピン': 'ph', 'インドネシア': 'id', 'ミャンマー': 'mm', 'カンボジア': 'kh', 'ネパール': 'np', 'バングラデシュ': 'bd', 'スリランカ': 'lk', 'モンゴル': 'mn', 'タイ': 'th', '中国': 'cn' };
const flagImg = (nat) => (FLAG[nat] ? `<img class="fl" src="/img/flags/${FLAG[nat]}.svg" alt="" width="24" height="18" loading="lazy">` : '');
const fieldSlug = (name) => (FIELDS.find((f) => f.name === name) || {}).slug;
function feedList(items) {
  return `<ul class="jl">${items.map((x) => `<li><time datetime="${esc(x.date)}">${fdate(x.date)}</time><span class="jl-t">${isNaitei(x) ? '<span class="lb c-lime">内定</span>' : '<span class="lb c-orange">入社</span>'}${fieldSlug(x.field) ? `<a class="lb c-blue" href="/field/${fieldSlug(x.field)}/">${esc(x.field)}</a>` : `<span class="lb c-blue">${esc(x.field)}</span>`}${x.pref ? `<span class="lb lb-all">${esc(x.pref)}</span>` : ''}<span class="lb lb-all lb-fl">${flagImg(x.nationality)}${esc(x.nationality)}</span></span><b>${feedLine(x)}</b></li>`).join('')}</ul>`;
}
const FEED_NOTE = 'BIGLIGHT が支援した外国人材の入社の記録です（会社名・氏名は掲載していません）。';
// Trang chủ: danh sách tự chạy lên trên, chỏ chuột / chạm / focus thì dừng (CSS .jt). Bản lặp thứ hai chỉ để nối vòng: aria-hidden, link không nhận Tab.
// Ít dòng (< 6) thì không chạy, hiện danh sách thường.
function feedTicker(items) {
  if (items.length < 6) return feedList(items);
  const l = feedList(items);
  return `<div class="jt"><div class="jt-tr" style="animation-duration:${items.length * 4}s">${l}${l.replace('<ul class="jl">', '<ul class="jl" aria-hidden="true">').replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
}
// 2027-01-01 LCP: ロゴ 18 枚（約 200 KB）が 最初の 写真と 回線を 取り合っていた → 場所だけ 取って おき、写真の あと・近くまで 来たら tk.js が 読む
function partnersStrip() {
  const PX = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  const dim = (f) => { const b = fs.readFileSync(path.join(PARTNERS.DIR, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };   // PNG IHDR
  const imgs = () => PARTNERS.LIST.map((p) => { const [w, h] = dim(p.f); const hh = Math.round(p.h * 0.62); const ww = Math.round(w * hh / h); return `<img src="${PX}" data-ds="/img/partners/${PARTNERS.web(p.f)}" alt="" width="${ww}" height="${hh}" style="height:${hh}px;width:${ww}px">`; }).join('');
  return `<section class="ptn" aria-label="お取引企業"><div class="wrap ptn-in"><div class="ptn-lb"><b>お取引企業</b></div>
  <div class="ptn-vp"><div class="ptn-tr"><div class="ptn-g">${imgs()}</div><div class="ptn-g" aria-hidden="true">${imgs()}</div></div></div></div></section>`;
}

// ---------- trang chủ ----------
function home() {
  const list = NEWS.slice(0, 6);
  const S = GOV.ssw;
  const top = FIELDS.filter((f) => f.pct != null && f.cap).sort((a, b) => b.pct - a.pct).slice(0, 5);
  return page({ url: '/', title: '特定技能ノート｜受入れ企業のための特定技能・育成就労メディア by BIGLIGHT', desc: '特定技能・育成就労の制度、費用、届出、定着のコツを、名古屋の登録支援機関 BIGLIGHT が実務から解説。19分野の受入れ状況と無料の受入れガイドも。', body: `
<section class="hero hm"><div class="wrap hero-in">
  <div class="hero-t">
    <h1><span>外国人材の受入れを、</span><br><span>現場の言葉で<em>わかりやすく</em>。</span></h1>
    <p class="lead">特定技能・育成就労を、登録支援機関の実務から解説します。</p>
    ${stats()}
  </div>
  <div class="hero-p"><picture><source${imgset('svc-ssw2.webp', '(max-width:640px) calc(100vw - 48px), (max-width:900px) 40vw, 576px') || ' srcset="/img/svc-ssw2.webp"'} type="image/webp"><img src="/img/svc-ssw2.jpg" alt="現場で笑顔を見せる外国人材" width="1500" height="1000" fetchpriority="high"></picture></div>
</div></section>
${partnersStrip()}
${FEED.length ? `<section class="sec"><div class="wrap">
  <h2 class="h2c">最新の受入れ実績</h2>
  ${feedTicker(FEED.slice(0, 20))}
  <div class="more"><a class="btn b-ln" href="/jisseki/">受入れ実績をすべて見る${ICON.arrow}</a></div>
</div></section>` : ''}
${RS ? `<section class="sec"><div class="wrap">
  <h2 class="h2c">BIGLIGHT リサーチ</h2>
  ${rsStrip()}
  <div class="more"><a class="btn b-ln" href="/research/">調査をすべて見る${ICON.arrow}</a></div>
</div></section>` : ''}
${supportBand()}

<section class="sec sec-cream hm-news"><div class="wrap">
  <h2 class="h2c">新着記事</h2>
  <div class="lbs">${CATS.map((c) => `<a class="lb ${c.c}" href="/category/${c.id}/">${c.name}</a>`).join('')}</div>
  <div class="cards">${list.map((n) => card(n)).join('')}</div>
  <div class="more"><a class="btn b-ln" href="/articles/">記事一覧を見る${ICON.arrow}</a></div>
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="h2c">分野から探す</h2>
  <div class="fgrid">${NAVF.map(([s, t], i) => `<a class="fg fg${i}" href="/field/${s}/">${t}</a>`).join('')}<a class="fg fg-all" href="/field/">全19分野を見る</a></div>
</div></section>

<section class="sec sec-cream"><div class="wrap">
  <h2 class="h2c">受入れ見込数に近い分野</h2>
  <p class="sub">1号の在留者数 ÷ 受入れ見込数（${esc(S.asOf)}）</p>
  <div class="bars">${top.map((f) => bar(f)).join('')}</div>
  <p class="src">出典：<a href="${esc(S.url)}">${esc(S.src)}</a>、<a href="${esc(S.cap.url)}">${esc(S.cap.src)}</a></p>
  <div class="more"><a class="btn b-ln" href="/data/">19分野すべての数字を見る${ICON.arrow}</a></div>
</div></section>

${dlBand(MATS[0])}
${govBlock()}
${blBlock()}
`, ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((n, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + '/articles/' + n.slug + '/' })) }] });
}
function bar(f) {
  const w = Math.min(100, f.pct);
  const tone = f.pct >= 90 ? 'hot' : f.pct >= 65 ? 'warm' : 'cool';
  return `<a class="bar" href="/field/${f.slug}/"><span class="bar-n">${f.name}</span><span class="bar-t"><i class="${tone}" style="width:${w}%"></i></span><span class="bar-v"><b>${f.pct}%</b><small>${num(f.t1)} / ${num(f.cap)}人</small></span></a>`;
}

// ---------- danh sách ----------
function listPage({ url, h1, desc, items, crumb, title }) {
  return page({ url, title: `${title || h1}｜特定技能ノート`, desc, body: `
${crumbs(crumb)}
<section class="ph"><div class="wrap"><h1>${esc(h1)}</h1><p>${esc(desc)}</p>
  <div class="lbs lbs-l"><a class="lb lb-all${url === '/articles/' ? ' on' : ''}" href="/articles/">すべて</a>${CATS.map((c) => `<a class="lb ${c.c}${url === '/category/' + c.id + '/' ? ' on' : ''}" href="/category/${c.id}/">${c.name}</a>`).join('')}</div>
</div></section>
<section class="sec sec-cream"><div class="wrap">${items.length ? `<div class="cards">${items.map((n, i) => card(n, i === 0)).join('')}</div>` : '<p class="empty">記事を準備しています。</p>'}</div></section>
${dlBand(MATS[0])}`, ld: [crumbsLd(crumb.map(([t, u], i) => [t, u || (i === crumb.length - 1 ? url : '')]))] }); // 2026-12-26 SEO 監査: 最後 の 行 に URL が 無く、トップ を 指して いた
}

// ---------- bài viết ----------
/* Chữ ghi chú nội bộ còn sót trong bài admin (2026-12-12: 13/22 bài). Không cho khách thấy:
   - đoạn 【事例: 担当者が記入】… → bỏ; tiêu đề đứng ngay trước nó (6. 事例 / 導入事例) và dòng mục lục trỏ tới tiêu đề đó → bỏ
   - 【担当者が確認】 → nhãn 公式資料で要確認 (nội dung vẫn đúng nghĩa: chưa xác nhận, xem nguồn chính thức) */
function cleanPlaceholders(html) {
  let b = html;
  const gone = [];
  b = b.replace(/(<h([23])([^>]*)>(?:(?!<\/h\2>)[\s\S])*<\/h\2>\s*)?<p>\s*【事例[:：][^】]*】[\s\S]*?<\/p>/g, (m, h, lv, attrs) => {
    if (h) { const id = (attrs || '').match(/id="([^"]+)"/); if (id) gone.push(id[1]); }
    return '';
  });
  for (const id of gone) b = b.replace(new RegExp(`<li>(?:(?!</li>)[\\s\\S])*href="#${id}"(?:(?!</li>)[\\s\\S])*</li>`, 'g'), '');
  // đoạn mở đầu bằng ghi chú mà phần còn lại là lời dặn nhân viên (… 出典を付けてください 等) → bỏ cả đoạn
  b = b.replace(/<p>\s*【[^】]*(?:担当者|記入)[^】]*】([\s\S]*?)<\/p>/g, (m, rest) => (/出典を付け|追記|記入して|を載せ/.test(rest.replace(/<[^>]+>/g, '')) || !rest.replace(/<[^>]+>|\s|（[^）]*）/g, '') ? '' : m));
  b = b.replace(/【事例[^】]*】/g, '');
  b = b.replace(/【担当者が記入】\s*(?:（[^）]*）)?/g, '');
  b = b.replace(/【担当者が確認[:：][^】]*】/g, '');
  b = b.replace(/【担当者が確認】/g, '<span class="chk">公式資料で要確認</span>');
  b = b.replace(/<p>\s*<\/p>/g, '');
  return b;
}
const HAS_NOTE = /【[^】]*(?:担当者|記入)[^】]*】/;
// FAQ: câu trả lời còn ghi chú nội bộ = chưa viết xong → không hiện câu đó
const cleanFaq = (faq) => (faq || []).filter(([q, a]) => !HAS_NOTE.test(q) && !HAS_NOTE.test(a));
function fixBody(html, title) {
  let b = cleanPlaceholders(html);
  // link nội bộ biglight.jp: bài HR Magazine → trang này; trang khác → biglight.jp
  const slugs = new Set(NEWS.map((n) => n.slug));
  b = b.replace(/href="(?:https:\/\/biglight\.jp)?\/news\/([a-z0-9-]+)\/?(#[^"]*)?"/g, (m, s, h) => (slugs.has(s) ? `href="/articles/${s}/${h || ''}"` : `href="${CORP}/news/${s}/${h || ''}"`));
  b = b.replace(/href="\/(?!\/|articles\/|field\/|data\/|download\/|about\/|category\/|jisseki\/|support\/|research\/)/g, `href="${CORP}/`);
  // 2026-12-26 https://biglight.jp/case → /case/ （「/」なし は 301 を 1 回 通る。biglight.jp に ある フォルダ だけ）
  b = corpSlash(b, CORP_DIRS);
  b = b.replace(/<a href="https?:\/\/(?!tokutei\.biglight\.jp|biglight\.jp)/g, '<a target="_blank" rel="noopener" href="https://');
  b = b.replace(/<img /g, '<img loading="lazy" ');
  if (title) b = b.replace(/<img\b[^>]*>/g, (m) => (/\salt="[^"]+"/.test(m) ? m : /\salt=""/.test(m) ? m.replace(/\salt=""/, ` alt="${esc(title)}"`) : m.replace(/<img /, `<img alt="${esc(title)}" `)));
  return b;
}
function midCta(m) {
  return `<a class="acta" href="/download/?doc=${m.id}">${matCover(m) ? `<img src="${matCover(m)}" alt="${esc(m.name)}（無料資料）" width="120" height="85" loading="lazy">` : ''}<span><small>無料資料</small><b>${esc(m.name)}</b><em>${esc(m.desc)}</em></span><span class="acta-go">受け取る${ICON.arrow}</span></a>`;
}
function article(n) {
  n = Object.assign({}, n, { faq: cleanFaq(n.faq) });
  const cs = catsOf(n), c = cs[0];
  const f = FIELDS.find((x) => x.re.test(n.title) && x.guide !== 'guide');
  const m = matById(f ? f.guide : 'guide');
  let body = fixBody(n.body, n.title);
  // chèn thẻ tài liệu trước h2 thứ 3 (sau phần mở đầu và 1–2 mục đầu)
  let k = 0; body = body.replace(/<h2/g, (x) => (++k === 3 ? midCta(m) + x : x));
  if (k < 3) body += midCta(m);
  const rel = NEWS.filter((x) => x.slug !== n.slug && catsOf(x).some((y) => cs.includes(y) && y.id !== 'tokutei')).concat(NEWS.filter((x) => x.slug !== n.slug)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
  const url = `/articles/${n.slug}/`;
  const crumb = [[c.name, `/category/${c.id}/`], [n.title, '']];
  const can = MOVED || n.own ? SITE + url : `${CORP}/news/${n.slug}/`;
  const pubT = n.pubT || iso(n.date) + 'T09:00:00+09:00', modT = n.modT || iso(n.mod || n.date) + 'T09:00:00+09:00';
  const ld = [crumbsLd([[c.name, `/category/${c.id}/`], [n.title, url]]), {
    '@context': 'https://schema.org', '@type': 'Article', headline: n.title, description: n.desc, image: [n.img], datePublished: pubT, dateModified: modT,
    author: [{ '@type': 'Person', '@id': CORP + '/about/message/#person', name: 'グエン・タン・トゥン', jobTitle: 'BIGLIGHT株式会社 代表取締役', url: CORP + '/about/message/', worksFor: { '@id': ORG_ID } }, { '@type': 'Organization', name: 'BIGLIGHT株式会社 編集部', url: SITE + '/about/' }], publisher: { '@id': ORG_ID }, mainEntityOfPage: can, inLanguage: 'ja', isPartOf: { '@id': SITE + '/#website' },
  }];
  if (n.faq && n.faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: n.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return page({ pub: pubT, mod: modT, url, title: `${n.seo || n.title}｜特定技能ノート`, desc: n.desc, canonical: can, og: n.img, ld, noindex: !(MOVED || n.own) || !!n.noidx, body: `
${crumbs(crumb)}
<article class="art wrap">
  <header class="art-h">
    <div class="card-m">${cs.map(label).join('')}</div>
    <h1>${esc(n.title)}</h1>
    <div class="art-d"><span>公開 <time datetime="${iso(n.date)}">${n.date}</time></span>${n.mod && n.mod !== n.date ? `<span>更新 <time datetime="${iso(n.mod)}">${n.mod}</time></span>` : ''}<span>${esc(n.read)}で読めます</span></div>
    <div class="by"><span class="by-i">${MARK(30)}</span><span><b>BIGLIGHT株式会社 編集部</b><small>監修：<a href="${CORP}/about/message/" style="font-size:inherit">グエン・タン・トゥン</a>（代表取締役）</small><small>登録支援機関 21登-006596 ／ 有料職業紹介事業 23-ユ-302414</small></span><a href="/about/#policy">編集方針</a></div>
  </header>
  <div class="art-i"><img src="${esc(coverSrc(n.img))}" alt="${esc(n.alt || n.title)}" width="1200" height="675" fetchpriority="high"></div>
  <div class="ab">${body}</div>
  ${rsForArticle(n.title)}
  ${fieldForArticle(n)}
  ${n.faq && n.faq.length ? `<section class="afaq"><h2>よくある質問</h2>${n.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : ''}
  <section class="cons">
    <b>自社の分野で、いつまでに何人採れるか。<br>BIGLIGHT が無料で一緒に整理します。</b>
    <p>名古屋の登録支援機関。募集から在留資格の手続き、入社後の定着支援までまとめて対応します。</p>
    <div class="cta2"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}無料相談（BIGLIGHT公式サイト）</a><a class="btn b-wh big" href="/download/?doc=${m.id}">${ICON.dl}資料をダウンロード</a></div>
  </section>
</article>
<section class="sec sec-cream"><div class="wrap"><h2 class="h2c">関連する記事</h2><div class="cards">${rel.map((n) => card(n)).join('')}</div></div></section>` });
}

// ---------- 分野 ----------
function fieldIndex() {
  const crumb = [['全19分野', '']];
  return page({ url: '/field/', title: '特定技能の全19分野｜在留者数・受入れ見込数・充足率｜特定技能ノート', desc: `特定技能1号の対象19分野の在留者数（${GOV.ssw.asOf}）、受入れ見込数、充足率の一覧。分野ごとの解説記事と受入れガイドへ。`, body: `
${crumbs(crumb)}
<section class="ph"><div class="wrap"><h1>特定技能の全19分野</h1><p>分野を選ぶと、在留者数・受入れ見込数・関連記事が見られます。</p></div></section>
<section class="sec sec-cream"><div class="wrap"><div class="fl">${FIELDS.map((f) => `<a class="fl-i" href="/field/${f.slug}/"><b>${f.name}</b><span>1号 ${num(f.t1)}人</span><span>充足率 ${f.pct == null ? '—' : f.pct + '%'}</span></a>`).join('')}</div>
<p class="src">出典：<a href="${esc(GOV.ssw.url)}">${esc(GOV.ssw.src)}</a>、<a href="${esc(GOV.ssw.cap.url)}">${esc(GOV.ssw.cap.src)}</a></p></div></section>
${dlBand(MATS[0])}`, ld: [crumbsLd([['全19分野', '/field/']])] });
}
function fieldPage(f) {
  const S = GOV.ssw, arts = fieldArticles(f);
  const crumb = [['全19分野', '/field/'], [f.name, '']];
  const notes = [];
  if (f.slug === 'gaishoku') notes.push(`外食業分野は受入れ見込数に近づいたため、${esc(GOV.gaishokuStop.date)}から新規の受入れが止まっています（<a href="${esc(GOV.gaishokuStop.url)}">${esc(GOV.gaishokuStop.src)}</a>）。`);
  if (f.ik == null) notes.push('この分野は育成就労の対象外です（分野別運用方針）。');
  if (f.t1 === 0) notes.push(`${S.asOf}時点の在留者はまだいません。2026年1月の閣議決定で追加された分野です。`);
  const m = matById(f.guide);
  const R = FRICH[f.slug];
  const tb2 = (rows) => `<table class="tb tb-t"><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`;
  const ld = [crumbsLd([['全19分野', '/field/'], [f.name, `/field/${f.slug}/`]])];
  if (R && R.faq && R.faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: R.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const title = R ? `特定技能「${f.name}」分野｜任せられる仕事・試験・受入れ企業の条件｜特定技能ノート` : `特定技能「${f.name}」分野｜在留者数・受入れ見込数・充足率｜特定技能ノート`;
  const desc = R ? `特定技能「${f.name}」分野で任せられる仕事、本人の試験と日本語の条件、受入れ企業の条件を、所管省庁の資料をもとに整理。1号在留者数は${num(f.t1)}人（${S.asOf}）、受入れ見込数は${num(f.cap)}人。` : `特定技能「${f.name}」分野の1号在留者数は${num(f.t1)}人（${S.asOf}）、受入れ見込数は${num(f.cap)}人${f.pct != null ? `、充足率${f.pct}%` : ''}。関連する解説記事と受入れガイド。`;
  const rich = !R ? '' : `<section class="sec sec-cream"><div class="wrap">
  <h2 class="h2c">任せられる仕事</h2>
  ${tb2(R.work)}
  ${R.workNote ? `<p class="note">${esc(R.workNote)}</p>` : ''}
  <h2 class="h2c h2c-g">本人の条件</h2>
  ${tb2(R.worker)}
  <h2 class="h2c h2c-g">受入れ企業の条件</h2>
  <p class="sub">どの分野にも共通する条件（雇用契約・支援計画など）に加えて、${esc(f.name)}分野で求められるものです。</p>
  ${tb2(R.company)}
  ${R.points && R.points.length ? `<h2 class="h2c h2c-g">受入れの前に確認すること</h2><ol class="fpt">${R.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
  <p class="src">出典：${R.src.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('、')}。${R.verified.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日')}に確認。制度は変わることがあるため、申請の前に最新の資料をご確認ください。</p>
</div></section>
<section class="sec"><div class="wrap">
  <h2 class="h2c">${esc(f.name)}分野のよくある質問</h2>
  <div class="afaq">${R.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  <div class="more more-2"><a class="btn b-or" href="${CORP}/contact/">${ICON.chat}${esc(f.name)}分野の受入れを相談する</a><a class="btn b-ln" href="${CORP}/service/tokutei-ginou/#fee">登録支援の料金の目安を見る${ICON.arrow}</a></div>
</div></section>`;
  return page({ url: `/field/${f.slug}/`, title, desc, ld, body: `
${crumbs(crumb)}
<section class="ph ph-f"><div class="wrap ph-fi">
  <div><p class="eyebrow">特定技能 分野別</p><h1>特定技能「${esc(f.name)}」分野</h1><p>${R ? esc(R.lead) : '在留者数と受入れ見込数、関連する記事をまとめました。'}</p></div>
  ${f.img ? `<img src="/img/${f.img}"${imgset(f.img, '(max-width:640px) calc(100vw - 48px), (max-width:900px) 300px, 420px')} alt="${esc(f.name)}分野の現場" width="700" height="466" fetchpriority="high">` : ''}
</div></section>
<section class="sec"><div class="wrap">
  <div class="kpi">
    <div class="st st-or"><span>1号 在留者数</span><b>${num(f.t1)}<small>人</small></b><em>${esc(S.asOf)}</em></div>
    <div class="st st-bl"><span>受入れ見込数（1号）</span><b>${num(f.cap)}<small>人</small></b><em>${esc(S.cap.period)}</em></div>
    <div class="st st-li"><span>充足率</span><b>${f.pct == null ? '—' : f.pct}<small>%</small></b><em>在留者数 ÷ 見込数</em></div>
    ${f.slug === 'kaigo' ? `<div class="st st-co"><span>2号</span><b class="st-tx">対象外</b><em>介護福祉士に合格すると在留資格「介護」へ</em></div>` : `<div class="st st-co"><span>2号 在留者数</span>${f.t2 == null ? `<b class="st-na">—</b><em>公表値なし（${esc(S.asOf)}）</em>` : `<b>${num(f.t2)}<small>人</small></b><em>${esc(S.asOf)}</em>`}</div>`}
  </div>
  ${f.pct != null ? `<div class="bars bars-1">${bar(f)}</div>` : ''}
  <table class="tb"><tbody>
    <tr><th>1号 在留者数 最新<small>${esc(S.jul.asOf)}</small></th><td>${num(f.jul)}人</td></tr>
    <tr><th>育成就労 受入れ見込数</th><td>${f.ik == null ? '対象外' : num(f.ik) + '人（令和9年4月から）'}</td></tr>
  </tbody></table>
  ${notes.map((x) => `<p class="note">${x}</p>`).join('')}
  <p class="src">出典：<a href="${esc(S.url)}">${esc(S.src)}</a>、<a href="${esc(S.cap.url)}">${esc(S.cap.src)}</a>。充足率は編集部計算。</p>
  <p class="src">近い分野：${nearFields(f).map((x) => `<a href="/field/${x.slug}/">${esc(x.name)}</a>`).join('、')}。${RS ? `BIGLIGHT の現場データ：<a href="${RS_PAGES[0].url}">${esc(RS_PAGES[0].h)}</a>（${esc(RS_PAGES[0].key)}）、` : 'BIGLIGHT の'}<a href="/jisseki/">受入れ実績</a>。</p>
  ${`<div class="more more-2">${f.corp ? `<a class="btn b-ln" href="${f.corp}">BIGLIGHT の「${esc(f.name)}」受入れ支援を見る${ICON.arrow}</a>` : `<a class="btn b-or" href="${CORP}/contact/">${ICON.chat}${esc(f.name)}分野の受入れを相談する</a>`}${GOVL.FIELD[f.slug] ? `<a class="btn b-ln" href="${GOVL.FIELD[f.slug]}" target="_blank" rel="noopener">${GOVL.OWNER[f.slug]}の公式ページ${EXT}</a>` : ''}</div>`}
</div></section>
${rich}
${FEED.some((x) => x.field === f.name) ? `<section class="sec"><div class="wrap"><h2 class="h2c">${esc(f.name)}分野の受入れ実績</h2><p class="sub">${FEED_NOTE}</p>${feedList(FEED.filter((x) => x.field === f.name).slice(0, 6))}</div></section>` : ''}
<section class="sec sec-cream"><div class="wrap"><h2 class="h2c">${arts.length ? esc(f.name) + '分野の記事' : '特定技能の新着記事'}</h2>${arts.length ? `<div class="cards">${arts.map((n) => card(n)).join('')}</div>` : `<div class="cards">${NEWS.slice(0, 3).map((n) => card(n)).join('')}</div><div class="more"><a class="btn b-ln" href="/articles/">記事一覧を見る${ICON.arrow}</a></div>`}</div></section>
${dlBand(m)}` });
}

// ---------- 数字で見る ----------
function dataPage() {
  const S = GOV.ssw, rows = FIELDS.slice().sort((a, b) => (b.pct || 0) - (a.pct || 0));
  const crumb = [['数字で見る', '']];
  return page({ url: '/data/', title: `数字で見る特定技能｜19分野の在留者数・受入れ見込数・充足率（${S.asOf}）｜特定技能ノート`, desc: `特定技能の在留者数は${num(S.total)}人（${S.asOf}）。19分野の受入れ見込数と充足率、国籍別の人数を公的データから一覧に。`, ld: [crumbsLd([['数字で見る', '/data/']])], body: `
${crumbs(crumb)}
<section class="ph"><div class="wrap"><h1>数字で見る特定技能</h1><p>出入国在留管理庁の公表データから、分野ごとの受入れ状況をまとめました。</p></div></section>
<section class="sec"><div class="wrap">
  <div class="kpi kpi3">
    <div class="st st-or"><span>特定技能 在留者数</span><b>${num(S.total)}<small>人</small></b><em>${esc(S.asOf)}</em></div>
    <div class="st st-bl"><span>1号</span><b>${num(S.t1)}<small>人</small></b><em>受入れ見込数 ${num(S.cap.t1['合計'])}人</em></div>
    <div class="st st-li"><span>2号</span><b>${num(S.t2)}<small>人</small></b><em>${esc(S.asOf)}</em></div>
  </div>
  <h2 class="h2l">分野別の充足率</h2>
  <div class="bars">${rows.filter((f) => f.pct != null).map(bar).join('')}</div>
  <h2 class="h2l">国籍別（上位）</h2>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>国籍</th><th>人数</th><th>割合</th></tr></thead><tbody>${S.nat.slice(0, 6).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${num(v)}人</td><td>${S.natPct[k] != null ? S.natPct[k] + '%' : '—'}</td></tr>`).join('')}</tbody></table></div>
  <p class="src">出典：<a href="${esc(S.url)}">${esc(S.src)}</a>、<a href="${esc(S.cap.url)}">${esc(S.cap.src)}</a>。充足率＝1号在留者数÷受入れ見込数（編集部計算）。</p>${RS ? '\n  <div class="more"><a class="btn b-ln" href="/research/">BIGLIGHT の現場データを見る' + ICON.arrow + '</a></div>' : ''}
</div></section>
${dlBand(MATS[0])}` });
}

// ---------- 受入れ実績 ----------
function jissekiPage() {
  const crumb = [['受入れ実績', '']];
  const byNat = {}, byField = {};
  for (const x of FEED.filter((y) => !isNaitei(y))) { byNat[x.nationality] = (byNat[x.nationality] || 0) + x.n; byField[x.field] = (byField[x.field] || 0) + x.n; }
  const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `<span class="lb lb-all">${esc(k)} ${v}名</span>`).join('');
  return page({ url: '/jisseki/', title: '最新の受入れ実績｜特定技能ノート', desc: 'BIGLIGHT が支援した特定技能外国人材の入社の実績。日付・国籍・分野・都道府県を掲載しています（会社名・氏名は掲載していません）。', ld: [crumbsLd([['受入れ実績', '/jisseki/']])], body: `
${crumbs(crumb)}
<section class="ph"><div class="wrap"><h1>最新の受入れ実績</h1><p>${FEED_NOTE}</p></div></section>
<section class="sec"><div class="wrap">
  ${FEED.length ? `<div class="jsum"><div><b>入社 国籍別</b>${top(byNat)}</div><div><b>入社 分野別</b>${top(byField)}</div></div>${feedList(FEED)}` : '<p class="empty">実績を準備しています。</p>'}
  ${RS ? `<p class="src">在籍中の${num(RS.active.workers)}名の分野・地域・国籍・年齢の内訳は<a href="/research/ukeire-data/">支援中の特定技能外国人のデータ</a>に、在留申請の許可までの日数は<a href="/research/zairyu-shinsa-nissu/">BIGLIGHT リサーチ</a>にまとめています。</p>` : ''}
  <div class="more"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}自社の受入れを相談する</a></div>
</div></section>
${dlBand(MATS[0])}` });
}

// ---------- BIGLIGHT リサーチ (2026-12-31) ----------
// Số tổng hợp từ CRM (không tên người, không tên công ty; ô dưới 10 đã gộp ở phía CRM) → tokutei/data/research.json.
// Không có file → không dựng mục này (menu, sitemap, llms.txt cũng không có).
const RS = (() => { try { const j = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'research.json'), 'utf8')); return j && j.asOf && j.active && j.shinsa ? j : null; } catch (e) { return null; } })();
const rsDate = (d) => { const [y, m, dd] = String(d).split('-'); return `${y}年${Number(m)}月${dd ? Number(dd) + '日' : ''}`; };
const rsPct = (n, t) => Math.round((n / t) * 1000) / 10;
const rsBars = (rows, total, unit, tone = 'warm') => rsFig(`<div class="bars bars-1">${rows.map(([k, n, sub]) => `<div class="bar"><span class="bar-n">${esc(k)}</span><span class="bar-t"><i class="${tone}" style="width:${Math.min(100, rsPct(n, total))}%"></i></span><span class="bar-v"><b>${rsPct(n, total)}%</b><small>${num(n)}${unit}${sub != null ? ` ／ ${num(sub)}社` : ''}</small></span></div>`).join('')}</div>`);
const rsCite = (title, url) => `<h2 class="h2l">引用について</h2><p>このページの数字は、出典を示せば自由に引用できます。</p><p class="note" id="cite">出典：BIGLIGHT株式会社「${esc(title)}」（特定技能ノート、${rsDate(RS.asOf)}時点）${SITE}${url}</p>`;
// 2026-12-31 調査レポート（PDF・A4）と 共有用の 画像: tokutei/research-pdf.cjs が data/research-out/ に 作る。ある ときだけ リンク と og:image を 付ける（無くても ページは 出る）
const RS_OUT = path.join(__dirname, 'data', 'research-out');
const rsFile = (url, ext) => { const m = /^\/research\/([a-z0-9-]+)\/$/.exec(url || ''); const f = m && path.join(RS_OUT, m[1] + ext); return f && fs.existsSync(f) ? f : ''; };
const rsMethod = (url, rows0) => { const rows = rsFile(url, '.pdf') ? rows0.concat([['調査レポート', `<a href="${url}report.pdf">PDF をダウンロード</a>（A4）`]]) : rows0; return `<h2 class="h2l">調査の方法</h2><div class="tbw"><table class="tb tb-m"><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>`; };
const RS_DS = {};   // 各調査の Dataset。一覧（DataCatalog）は ここから 同じ 内容を 出す → 説明の 抜け・食い違いが 起きない
const rsLd = (url, name, desc, vars, cover) => (RS_DS[url] = { '@context': 'https://schema.org', '@type': 'Dataset', '@id': SITE + url + '#dataset', name, description: desc, url: SITE + url, inLanguage: 'ja', creator: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, dateModified: RS.asOf, temporalCoverage: cover, spatialCoverage: { '@type': 'Country', name: '日本' }, isAccessibleForFree: true, license: SITE + url + '#cite', variableMeasured: vars, distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: SITE + url + 'data.csv' }] });
const rsCsv = (rows) => '\ufeff' + rows.map((r) => r.map((c) => (/[",\n]/.test(String(c)) ? '"' + String(c).replace(/"/g, '""') + '"' : c)).join(',')).join('\n') + '\n';
// 推定を 含む 数字は「約◯割」で 出す（小数の ％ に すると、測った 数字に 見えて しまう）
const rsWari = (n, t) => { const w = Math.round((n / t) * 10); return w < 1 ? '1割未満' : `約${w}割`; };
/* 2026-12-31 調査レポートの 型（大手の 調査サイトと 同じ 並び）:
   要点 3 つ（本文の その場所へ 飛ぶ）→ 目次 → 図（図1… と 題）→ 総評 → 調査の方法 → よくある質問 → 引用。公開日 と 更新日 を 分けて 持つ。 */
const RS_PUB = '2026-12-31';   // 初めて 公開した 日
const rsFig = (inner) => `<figure class="rs-fig">${inner}<figcaption>%%FIG%%（BIGLIGHT リサーチ、${rsDate(RS.asOf)}時点）</figcaption></figure>`;
function rsWrap(html, keys) {
  const ids = {}; let n = 0, fig = 0, last = '';
  html = html.replace(/<h2 class="h2l">([\s\S]*?)<\/h2>|%%FIG%%/g, (m, t) => { if (t == null) { fig++; return `図${fig}　${last}`; } n++; last = t.replace(/<[^>]+>/g, ''); ids[last] = 's' + n; return `<h2 class="h2l" id="s${n}">${t}</h2>`; });
  html = html.replace('<section class="afaq"><h2>', '<section class="afaq" id="faq"><h2>');
  const toc = Object.entries(ids).map(([t, id]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('') + (html.includes('id="faq"') ? '<li><a href="#faq">よくある質問</a></li>' : '');
  const key = (keys || []).filter(([, t]) => ids[t]).map(([txt, t]) => `<li><b>${esc(txt)}</b><a href="#${ids[t]}">詳しく見る</a></li>`).join('');
  return html.replace('<!--rs-top-->', `${key ? `<ul class="rs-key">${key}</ul>` : ''}<nav class="rs-toc" aria-label="目次"><b>目次</b><ol>${toc}</ol></nav>`);
}
// 2026-12-31 代表コメント（CEO 承認済みの 文面: tokutei/research-comment.cjs）
const RS_CM = require('./research-comment.cjs');
const rsSohyo = (text, url) => { const c = RS_CM.comments(RS)[(/^\/research\/([a-z0-9-]+)\/$/.exec(url || '') || [])[1]]; return `<h2 class="h2l">総評</h2>${text.map((t) => `<p>${t}</p>`).join('')}<p class="src">BIGLIGHT株式会社 編集部</p>${c ? `<h2 class="h2l">代表コメント</h2><blockquote class="rs-cm"><p>${esc(c)}</p><footer>${RS_CM.SIGN.split(' ').map((t) => `<span>${esc(t)}</span>`).join(' ')}</footer></blockquote>` : ''}`; };
// 2026-12-31 SEO・GEO: 4 ページ とも「誰が まとめたか・いつの 数字か」「よくある質問（FAQPage）」「ページの 更新日（WebPage）」を 持つ
const rsBy = () => `<div class="by"><span class="by-i">${MARK(30)}</span><span><b>BIGLIGHT株式会社 編集部</b><small>監修：<a href="${CORP}/about/message/" style="font-size:inherit">グエン・タン・トゥン</a>（代表取締役）</small><small><span class="nw">登録支援機関 21登-006596</span><span class="nw-s"> ／ </span><span class="nw">有料職業紹介事業 23-ユ-302414</span></small><small><span class="nw">公開 <time datetime="${RS_PUB}">${rsDate(RS_PUB)}</time></span><span class="nw-s"> ・ </span><span class="nw">集計日 <time datetime="${RS.asOf}">${rsDate(RS.asOf)}</time></span></small></span><a href="/about/#policy">編集方針</a></div>`;   // 2027-01-02 CLS: 番号・日付の 途中で 折り返さない。スマホは 1 項目 1 行（幅が ぎりぎりで、字が 届いた とき 折り返す 位置が 変わっていた）
const rsFaq = (list) => `<section class="afaq"><h2>よくある質問</h2>${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
const rsFaqLd = (list) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const rsPageLd = (url, name, desc) => ({ '@context': 'https://schema.org', '@type': 'WebPage', '@id': SITE + url + '#webpage', url: SITE + url, name, description: desc, inLanguage: 'ja', dateModified: RS.asOf, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, isPartOf: { '@type': 'WebSite', url: SITE + '/' } });
// 四半期ごとの 推移（admin が 公開の たびに 残す）。2 四半期 たまってから 出す。URL は 変えず、同じ ページに 表で 足す（古い 数字の ページを 別に 作らない）
const RS_HIST = RS && Array.isArray(RS.history) ? RS.history.filter((h) => h && /^\d{4}-Q[1-4]$/.test(h.q)) : [];
const rsQ = (q) => `${q.slice(0, 4)}年 第${q.slice(6)}四半期`;
const rsHist = (cols) => (RS_HIST.length >= 2 ? `<h2 class="h2l">これまでの推移</h2><div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>時点</th>${cols.map(([h]) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${RS_HIST.slice().reverse().map((h) => `<tr><td>${rsQ(h.q)}</td>${cols.map(([, f]) => `<td>${f(h)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="src">各四半期の公開時点の数字です。</p>` : '');
// 一覧ページ の 構造化データ: 調査の 一覧（DataCatalog）。数字の ページは Dataset、見立ての ページは WebPage
// 2027-01-01 Search Console「description がありません」: 一覧の Dataset にも 説明・作成者が 必須 → 各調査の Dataset を そのまま 入れる（調査ページを 先に 作ること）
const rsCatalogLd = () => ({ '@context': 'https://schema.org', '@type': 'DataCatalog', '@id': SITE + '/research/#catalog', name: 'BIGLIGHT リサーチ', description: '登録支援機関 BIGLIGHT が支援の現場で記録したデータの集計', url: SITE + '/research/', inLanguage: 'ja', publisher: { '@id': ORG_ID }, dateModified: RS.asOf, dataset: RS_PAGES.filter((p) => RS_DS[p.url]).map((p) => { const { '@context': _c, ...d } = RS_DS[p.url]; return d; }) });
const RS_ISA = { henko: ['https://www.moj.go.jp/isa/applications/procedures/16-2.html', '1か月〜2か月'], koshin: ['https://www.moj.go.jp/isa/applications/procedures/16-3.html', '2週間〜1か月'] };   // 出入国在留管理庁 の 手続案内「標準処理期間」（2026-12-31 に 確認）
const RS_RISHOKU = { url: 'https://www.moj.go.jp/isa/content/001428398.pdf', src: '出入国在留管理庁「特定技能制度運用状況」' };   // 記事「特定技能外国人が辞める本当の理由」と 同じ 資料
// ページの 中から リサーチ へ 入る 帯（トップ・受入れ実績・記事の 下）
const rsStrip = () => (RS ? `<div class="tbw"><table class="tb tb-n tb-k tb-s"><thead><tr><th>調査</th><th>主な数字</th><th>対象</th></tr></thead><tbody>${RS_PAGES.map((p) => `<tr><td><a href="${p.url}"><b>${esc(p.h)}</b></a></td><td>${esc(p.key)}</td><td>${esc(p.sub)}</td></tr>`).join('')}</tbody></table></div>` : '');
const rsForArticle = (title) => { if (!RS) return ''; const t = String(title || '');
  const pg = (RS.quit && /離職|定着|退職|辞め|転職/.test(t)) ? RS_PAGES.find((p) => /taishoku/.test(p.url)) : /在留|申請|ビザ|更新|手続|届出|スケジュール|流れ|期間/.test(t) ? RS_PAGES[0] : RS_PAGES[1];
  return `<p class="src">BIGLIGHT の現場データ：<a href="${pg.url}">${esc(pg.h)}</a>（${esc(pg.key)}・${esc(pg.sub)}）。ほかの調査は<a href="/research/">BIGLIGHT リサーチ</a>へ。</p>`; };
const RS_PAGES = RS ? [
  { url: '/research/zairyu-shinsa-nissu/', h: '特定技能の在留申請は、許可まで何日かかるか', key: `中央値 ${RS.shinsa.median}日`, sub: `${RS.shinsa.n}件の実測` },
  { url: '/research/ukeire-data/', h: 'BIGLIGHT が支援する特定技能外国人のデータ', key: `${num(RS.active.workers)}名・${num(RS.active.companies)}社`, sub: '分野・地域・国籍・年齢・在籍期間' },
].concat(RS.quit ? [{ url: '/research/taishoku-riyu/', h: '特定技能外国人は、なぜ退職するのか', key: `${RS.quit.reason[0][0]}が${rsWari(RS.quit.reason[0][1], RS.quit.n)}`, sub: `${num(RS.quit.n)}件・${RS.quit.est ? '担当者の見立て' : '退職時の記録'}` }] : []) : [];
function researchIndex() {
  const desc = `登録支援機関 BIGLIGHT が支援の現場で記録したデータを集計して公開。在留申請の許可までの日数（中央値${RS.shinsa.median}日・${RS.shinsa.n}件）、支援中の${num(RS.active.workers)}名の分野・地域・国籍など。`;
  const faq = [
    ['BIGLIGHT リサーチとは何ですか？', `登録支援機関・有料職業紹介事業者の BIGLIGHT株式会社が、支援の現場で記録したデータを集計して公開するページです。${rsDate(RS.asOf)}時点で${num(RS.active.companies)}社・${num(RS.active.workers)}名の支援の記録をもとにしています。`],
    ['数字は引用できますか？', '出典（BIGLIGHT株式会社「調査名」、特定技能ノート、集計日、URL）を示せば、自由に引用できます。推定を含む調査は、ページの上でその旨を示しています。'],
    ['国の統計と何が違いますか？', '国の統計は全国の合計です。BIGLIGHT リサーチは1社の記録ですが、申請から許可までの日数や在籍期間のように、国の統計では公表されていない数字を載せています。東海地方・製造業・ベトナム出身の方が多い構成です。'],
    ['数字はいつ更新されますか？', '四半期ごとに更新します。URL は変えずに数字と集計日を更新します。'],
  ];
  return page({ url: '/research/', title: 'BIGLIGHT リサーチ｜登録支援機関の現場データで見る特定技能｜特定技能ノート', desc, ld: [crumbsLd([['BIGLIGHT リサーチ', '/research/']]), rsPageLd('/research/', 'BIGLIGHT リサーチ', desc), rsCatalogLd(), rsFaqLd(faq)], body: `
${crumbs([['BIGLIGHT リサーチ', '']])}
<section class="ph"><div class="wrap"><h1>BIGLIGHT リサーチ</h1><p>登録支援機関 BIGLIGHT が、支援の現場で記録したデータを集計して公開します。</p></div></section>
<section class="sec"><div class="wrap">
  ${rsBy()}
  <h2 class="h2l">公開している調査</h2>
  ${rsStrip()}
  <p class="src">${rsDate(RS.asOf)}時点。国全体の数字は<a href="/data/">数字で見る特定技能</a>に、入社の記録は<a href="/jisseki/">受入れ実績</a>にまとめています。</p>
  ${rsHist([['支援中の方', (h) => num(h.workers) + '名'], ['受入れ企業', (h) => num(h.companies) + '社'], ['在留申請の中央値', (h) => h.median + '日（' + h.shinsaN + '件）']])}
  <h2 class="h2l">このページの数字について</h2>
  <p>特定技能の受入れを検討する企業からは、「許可まで何日かかるのか」「どんな会社が何名くらい受け入れているのか」「入社した人はなぜ辞めるのか」という質問を多くいただきます。国の統計（<a href="${esc(GOV.ssw.url)}">${esc(GOV.ssw.src)}</a>）は在留者数の合計を示しますが、こうした実務の数字は公表されていません。</p>
  <p>BIGLIGHT リサーチは、BIGLIGHT が${num(RS.active.companies)}社・${num(RS.active.workers)}名を支援するなかで記録したデータを、個人や会社が分からない形に集計して公開するものです。1社の記録であり全国を代表する数字ではありませんが、受入れの計画を立てるときの目安としてお使いください。</p>
  ${rsMethod('', [['データの元', 'BIGLIGHT株式会社が登録支援機関・有料職業紹介事業者として支援した方の、社内の業務記録'], ['公開する形', '件数と日数の集計だけ。氏名・会社名は載せず、10名未満の区分はほかの区分にまとめています'], ['読むときの注意', '全国の統計ではなく、BIGLIGHT 1社の記録です。東海地方・製造業・ベトナム出身の方が多い構成です'], ['更新', '四半期ごと。URL は変えずに数字を更新します']])}
  ${rsFaq(faq)}
</div></section>
${dlBand(MATS[0])}` });
}
function researchShinsa() {
  const X = RS.shinsa, url = '/research/zairyu-shinsa-nissu/';
  const span = `${rsDate(X.from)}〜${rsDate(X.to)}`;
  const title = `特定技能の在留申請は許可まで何日かかるか｜${X.n}件の実測で中央値${X.median}日`;
  const desc = `BIGLIGHT が申請を支援し、${span}に許可を受けた在留申請${X.n}件の実測。申請から許可までの日数は中央値${X.median}日、半数は${X.p25}〜${X.p75}日。更新・変更の別、申請方法の別も掲載。`;
  const kd = (re) => X.kind.find(([k]) => re.test(k)), kHen = kd(/変更/), kKo = kd(/更新/), mOn = X.method.find(([k]) => /オンライン/.test(k)), mTo = X.method.find(([k]) => /取次/.test(k));
  const over = X.bucket.filter(([k]) => /61|91/.test(k)).reduce((a, [, n]) => a + n, 0);
  const faq = [
    ['特定技能の在留申請は、許可まで何日かかりますか？', `BIGLIGHT が申請を支援し、${span}に許可を受けた${X.n}件では、申請から許可までの日数は中央値${X.median}日でした。半数は${X.p25}〜${X.p75}日の間に収まっています。`],
    ['入管の標準処理期間と比べてどうですか？', `出入国在留管理庁が示す標準処理期間は、在留資格変更が${RS_ISA.henko[1]}、在留期間更新が${RS_ISA.koshin[1]}です。BIGLIGHT の実測では${kHen ? `変更が中央値${kHen[2]}日` : ''}${kHen && kKo ? '、' : ''}${kKo ? `更新が中央値${kKo[2]}日` : ''}でした。標準処理期間は目安で、申請の内容や時期、追加資料の求めの有無で変わります。`],
    ...(mOn && mTo ? [['オンライン申請のほうが早いですか？', `BIGLIGHT の実測では、オンライン申請${mOn[1]}件の中央値は${mOn[2]}日、窓口への取次${mTo[1]}件の中央値は${mTo[2]}日でした。`]] : []),
    ['入社日はいつに設定すればよいですか？', '受入れ実績のある企業が特定技能を直接申請する場合は1か月強、先に特定活動を申請する通常の進め方で約1か月半、初めて受け入れる企業は2〜3か月が目安です。初めての企業は、入社希望日の3か月以上前にご相談ください。'],
    ['在留期間の更新は、いつから準備すればよいですか？', `更新は在留期限のおおむね3か月前から申請できます。${X.n}件のうち${over}件（${rsPct(over, X.n)}%）は許可まで61日以上かかっているため、期限の3か月前に書類の準備を始めると余裕を持てます。`],
  ];
  const keys = [[`申請から許可まで中央値${X.median}日（${X.n}件）`, '日数の分布'], [`4件に1件は${X.p75}日を超える`, 'この数字の読み方'], ['初めて受け入れる企業は2〜3か月が目安', 'ケース別の目安（BIGLIGHT の実務）']];
  const sohyo = [`申請から許可までの日数は中央値${X.median}日でした。${kKo && kKo[2] > 31 ? `在留期間更新は中央値${kKo[2]}日で、入管が示す標準処理期間（${RS_ISA.koshin[1]}）より長くかかっています。` : ''}${kHen ? `在留資格変更は中央値${kHen[2]}日で、標準処理期間（${RS_ISA.henko[1]}）の${kHen[2] > 61 ? '上限を超えています' : '範囲に収まっています'}。` : ''}`,
    `受入れ企業は「1か月で許可が出る」前提ではなく、2か月前後を見込んで入社日や更新の準備を組むのが現実的です。集計は${span}に許可を受けた${X.n}件で、審査中の${X.pending}件を含みません。今後の公開で数字が変わる可能性があります。`];
  return rsWrap(page({ pub: RS_PUB, mod: RS.asOf, url, title: title + '｜特定技能ノート', desc, ld: [crumbsLd([['BIGLIGHT リサーチ', '/research/'], ['在留申請の日数', url]]), rsPageLd(url, title, desc), rsFaqLd(faq), rsLd(url, '特定技能の在留申請 申請から許可までの日数（BIGLIGHT 実測）', desc, ['申請から許可までの日数（中央値）', '日数の分布', '申請の種類', '申請の方法'], `${X.from}/${X.to}`)], body: `
${crumbs([['BIGLIGHT リサーチ', '/research/'], ['在留申請の日数', '']])}
<section class="ph"><div class="wrap"><p class="eyebrow">BIGLIGHT リサーチ</p><h1>特定技能の在留申請は、許可まで何日かかるか</h1><p>BIGLIGHT が申請を支援し、${span}に許可を受けた${X.n}件では、申請から許可までの日数は中央値${X.median}日でした。半数は${X.p25}〜${X.p75}日の間に収まっています。</p></div></section>
<section class="sec"><div class="wrap">
  <div class="kpi kpi3">
    <div class="st st-or"><span>申請から許可まで（中央値）</span><b>${X.median}<small>日</small></b><em>${X.n}件</em></div>
    <div class="st st-bl"><span>半数が収まる範囲</span><b>${X.p25}〜${X.p75}<small>日</small></b><em>25%点〜75%点</em></div>
    <div class="st st-li"><span>61日以上かかった割合</span><b>${rsPct(X.bucket.filter(([k]) => /61|91/.test(k)).reduce((a, [, n]) => a + n, 0), X.n)}<small>%</small></b><em>${X.bucket.filter(([k]) => /61|91/.test(k)).reduce((a, [, n]) => a + n, 0)}件</em></div>
  </div>
  ${rsBy()}
  <!--rs-top-->
  <h2 class="h2l">日数の分布</h2>
  ${rsBars(X.bucket, X.n, '件')}
  ${X.target && X.target.filter(([k]) => !/不明/.test(k)).length >= 2 ? `<h2 class="h2l">申請した在留資格</h2>
  ${rsBars(X.target, X.n, '件', 'cool')}` : ''}
  <h2 class="h2l">申請の種類別</h2>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>種類</th><th>件数</th><th>中央値</th><th>半数が収まる範囲</th></tr></thead><tbody>${X.kind.map(([k, n, m, a, b]) => `<tr><td>${esc(k)}</td><td>${n}件</td><td>${m}日</td><td>${a}〜${b}日</td></tr>`).join('')}</tbody></table></div>
  <h2 class="h2l">申請の方法別</h2>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>方法</th><th>件数</th><th>中央値</th></tr></thead><tbody>${X.method.map(([k, n, m]) => `<tr><td>${esc(k)}</td><td>${n}件</td><td>${m}日</td></tr>`).join('')}</tbody></table></div>
  ${rsHist([['件数', (h) => h.shinsaN + '件'], ['中央値', (h) => h.median + '日'], ['半数が収まる範囲', (h) => h.p25 + '〜' + h.p75 + '日']])}
  <h2 class="h2l">入管の標準処理期間との比較</h2>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>申請の種類</th><th>入管の標準処理期間</th><th>BIGLIGHT の実測（中央値）</th></tr></thead><tbody>
    <tr><td>在留資格変更</td><td><a href="${RS_ISA.henko[0]}">${RS_ISA.henko[1]}</a></td><td>${kHen ? `${kHen[2]}日（${kHen[1]}件）` : '—'}</td></tr>
    <tr><td>在留期間更新</td><td><a href="${RS_ISA.koshin[0]}">${RS_ISA.koshin[1]}</a></td><td>${kKo ? `${kKo[2]}日（${kKo[1]}件）` : '—'}</td></tr>
  </tbody></table></div>
  <p class="src">標準処理期間：出入国在留管理庁の手続案内（<a href="${RS_ISA.henko[0]}">在留資格変更許可申請</a>・<a href="${RS_ISA.koshin[0]}">在留期間更新許可申請</a>）。標準処理期間は目安で、特定技能に限った数字ではありません。</p>
  <h2 class="h2l">この数字の読み方</h2>
  <p>中央値${X.median}日は、「半分の申請はこれより早く、半分はこれより遅く許可された」という意味です。平均ではなく中央値を使うのは、追加資料を求められた一部の申請が長くかかり、平均を押し上げるためです。</p>
  <p>受入れ企業にとって大事なのは、遅いほうの数字です。4件に1件は${X.p75}日を超えており、${over}件（${rsPct(over, X.n)}%）は61日以上かかりました。入社日や在留期限から逆算するときは、中央値ではなく${X.p75}日以上を見込んで計画すると、予定がずれにくくなります。</p>
  <h2 class="h2l">ケース別の目安（BIGLIGHT の実務）</h2>
  <p>BIGLIGHT は、ご契約からおよそ1週間で企業側の必要書類をそろえ、オンラインで申請します。申請から許可までの期間は、受入れの経験と申請の進め方で変わります。</p>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>ケース</th><th>申請から許可までの目安</th></tr></thead><tbody>
    <tr><td>通常の進め方（先に特定活動を申請し、そのあと特定技能へ変更）</td><td>約1か月半</td></tr>
    <tr><td>特定技能を直接申請（受入れ実績のある企業・書類がそろっている）</td><td>1か月強</td></tr>
    <tr><td>特定技能の受入れが初めての企業</td><td>2〜3か月</td></tr>
  </tbody></table></div>
  <p class="src">目安は BIGLIGHT の担当者の実務にもとづくおおよその期間で、追加資料の求めがない場合です。上の集計（中央値${X.median}日）は、これらのケースを合わせた実測です。</p>
  <h2 class="h2l">受入れ企業の準備</h2>
  <p>在留期間の更新は、在留期限のおおむね3か月前から申請できます。4件に1件は${X.p75}日を超えているため、期限の3か月前に書類の準備を始めると余裕を持てます。初めて受け入れる企業は、入社希望日の3か月以上前にご相談ください。</p>
  ${rsSohyo(sohyo, url)}
  ${rsMethod(url, [['対象', `BIGLIGHT が申請を支援した在留申請（特定技能1号・2号、特定活動など）のうち、${span}に許可を受けた${X.n}件`], ['日数の数え方', '申請日から許可日までの暦日'], ['含まないもの', `${rsDate(RS.asOf)}時点で審査中の${X.pending}件。長くかかっている申請が含まれないため、実際の日数はこの集計より長くなる可能性があります`], ['公的な数字', '<a href="https://www.moj.go.jp/isa/applications/resources/nyuukokukanri07_00140.html">出入国在留管理庁「在留審査処理期間」</a>が全国の平均を公表しています'], ['データ', `<a href="${url}data.csv">CSV をダウンロード</a>`]])}
  ${rsFaq(faq)}
  ${rsCite('特定技能の在留申請 申請から許可までの日数', url)}
  <p class="src">関連：<a href="/research/ukeire-data/">支援中の特定技能外国人のデータ</a>／<a href="/research/">BIGLIGHT リサーチの一覧</a>／<a href="/field/">特定技能の全19分野</a></p>
  <div class="more"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}在留申請について相談する</a></div>
</div></section>
${dlBand(MATS[0])}` }), keys);
}
function researchUkeire() {
  const A = RS.active, url = '/research/ukeire-data/', T = A.workers, S = GOV.ssw;
  const title = `BIGLIGHT が支援する特定技能外国人 ${num(T)}名のデータ（${rsDate(RS.asOf.slice(0, 7))}）`;
  const top = A.field[0], vn = A.nat.find(([k]) => k === 'ベトナム');
  const desc = `${rsDate(RS.asOf)}時点で BIGLIGHT が支援する特定技能外国人は${num(T)}名・${num(A.companies)}社。分野は${top[0]}が${rsPct(top[1], T)}%。都道府県・国籍・年齢・性別・在籍期間の内訳を、全国の数字と並べて掲載。`;
  const natRow = ([k, n]) => `<tr><td>${esc(k)}</td><td>${num(n)}名</td><td>${rsPct(n, T)}%</td><td>${S.natPct[k] != null ? S.natPct[k] + '%' : '—'}</td></tr>`;
  const small = A.perCo.filter(([k]) => /^1名|^2〜3名/.test(k)).reduce((a, [, n]) => a + n, 0), one = (A.perCo.find(([k]) => k === '1名') || [0, 0])[1];
  const longT = A.tenure.filter(([k]) => /2〜3年|3年以上|2年以上/.test(k)).reduce((a, [, n]) => a + n, 0), second = A.field[1];
  const faq = [
    ['BIGLIGHT は何名の特定技能外国人を支援していますか？', `${rsDate(RS.asOf)}時点で、${num(A.companies)}社で働く${num(T)}名を支援しています。うち特定技能2号は${num(A.ssw2)}名です。`],
    ['どの分野が多いですか？', `最も多いのは${top[0]}で${num(top[1])}名（${rsPct(top[1], T)}%）${second ? `、次いで${second[0]}が${num(second[1])}名（${rsPct(second[1], T)}%）` : ''}です。`],
    ['1社で何名から受け入れられますか？', `1名から受け入れられます。BIGLIGHT が支援する${num(A.companies)}社のうち、${one ? `受入れが1名の企業は${one}社、` : ''}1〜3名の企業は${small}社（${rsPct(small, A.companies)}%）です。`],
    ...(vn ? [['国籍の構成は全国と比べてどうですか？', `BIGLIGHT が支援する方はベトナム出身が${rsPct(vn[1], T)}%です。全国の特定技能在留者ではベトナムは${S.natPct['ベトナム']}%（${S.src}、${S.asOf}）で、BIGLIGHT はベトナム出身の方の割合が高い構成です。`]] : []),
    ['入社した方はどのくらい働き続けていますか？', `いま在籍している${num(T)}名のうち、いまの会社で2年以上働いている方は${num(longT)}名（${rsPct(longT, T)}%）です。退職した方を含む定着率ではなく、在籍中の方の内訳です。`],
  ];
  const ageTop = A.age.slice().sort((a, b) => b[1] - a[1])[0];
  const keys = [[`${num(A.companies)}社で働く${num(T)}名を支援`, '分野別'], [`${top[0]}が${rsPct(top[1], T)}%で最多`, '分野別'], [`受入れ企業の${rsPct(small, A.companies)}%は1〜3名の受入れ`, '1社あたりの受入れ人数']];
  const sohyo = [`BIGLIGHT が支援する${num(T)}名は、${top[0]}${second ? `と${second[0]}で全体の${rsPct(top[1] + second[1], T)}%` : `が${rsPct(top[1], T)}%`}を占め、年齢は${ageTop[0]}が最も多い層です。受入れ企業の${rsPct(small, A.companies)}%は1〜3名の受入れで、少人数から始める企業が中心です。`,
    `${vn ? `国籍はベトナムが${rsPct(vn[1], T)}%と、全国（${S.natPct['ベトナム']}%）より高い構成です。` : ''}BIGLIGHT の数字は全国の縮図ではありません。同じ分野・地域で受入れを検討する企業の参考としてご覧ください。`];
  return rsWrap(page({ pub: RS_PUB, mod: RS.asOf, url, title: title + '｜特定技能ノート', desc, ld: [crumbsLd([['BIGLIGHT リサーチ', '/research/'], ['支援中の方のデータ', url]]), rsPageLd(url, title, desc), rsFaqLd(faq), rsLd(url, title, desc, ['分野', '都道府県', '国籍', '年齢', '性別', '結婚の状況', '在籍期間', '1社あたりの人数'], RS.asOf)], body: `
${crumbs([['BIGLIGHT リサーチ', '/research/'], ['支援中の方のデータ', '']])}
<section class="ph"><div class="wrap"><p class="eyebrow">BIGLIGHT リサーチ</p><h1>BIGLIGHT が支援する特定技能外国人のデータ</h1><p>${rsDate(RS.asOf)}時点で、BIGLIGHT は${num(A.companies)}社で働く${num(T)}名を支援しています。</p></div></section>
<section class="sec"><div class="wrap">
  <div class="kpi kpi3">
    <div class="st st-or"><span>支援中の方</span><b>${num(T)}<small>名</small></b><em>${rsDate(RS.asOf)}時点</em></div>
    <div class="st st-bl"><span>受入れ企業</span><b>${num(A.companies)}<small>社</small></b><em>${A.pref.length - 1}県ほか</em></div>
    <div class="st st-li"><span>うち特定技能2号</span><b>${num(A.ssw2)}<small>名</small></b><em>${rsPct(A.ssw2, T)}%</em></div>
  </div>
  ${rsBy()}
  <!--rs-top-->
  <h2 class="h2l">分野別</h2>
  ${rsBars(A.field, T, '名')}
  <p class="src">分野ごとの制度の数字と条件：${A.field.map(([k]) => FIELDS.find((f) => f.name === k || f.name === k.replace(/業$/, '') || f.name + '業' === k)).filter(Boolean).map((f) => `<a href="/field/${f.slug}/">${esc(f.name)}</a>`).join('、')}、<a href="/field/">全19分野</a>。</p>
  <h2 class="h2l">都道府県別</h2>
  ${rsBars(A.pref, T, '名', 'cool')}
  <h2 class="h2l">国籍別（全国との比較）</h2>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>国籍</th><th>BIGLIGHT</th><th>割合</th><th>全国の割合</th></tr></thead><tbody>${A.nat.map(natRow).join('')}</tbody></table></div>
  <p class="src">全国の割合：<a href="${esc(S.url)}">${esc(S.src)}</a>（${esc(S.asOf)}）。</p>
  <h2 class="h2l">年齢</h2>
  ${rsBars(A.age, T, '名')}
  ${A.ageJoin && A.ageJoin.length ? `<h2 class="h2l">いまの会社に入社したときの年齢</h2>
  ${rsBars(A.ageJoin, T, '名', 'cool')}` : ''}
  ${A.gender && A.gender.length ? `<h2 class="h2l">性別</h2>
  ${rsBars(A.gender, T, '名', 'cool')}` : ''}
  ${A.marital && A.marital.length ? `<h2 class="h2l">結婚の状況</h2>
  ${rsBars(A.marital, T, '名')}` : ''}
  <h2 class="h2l">いまの会社での在籍期間</h2>
  ${rsBars(A.tenure, T, '名', 'cool')}
  <h2 class="h2l">1社あたりの受入れ人数</h2>
  <div class="tbw"><table class="tb tb-n tb-k"><thead><tr><th>人数</th><th>企業数</th><th>割合</th></tr></thead><tbody>${A.perCo.map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}社</td><td>${rsPct(n, A.companies)}%</td></tr>`).join('')}</tbody></table></div>
  ${rsHist([['支援中の方', (h) => num(h.workers) + '名'], ['受入れ企業', (h) => num(h.companies) + '社'], ['うち特定技能2号', (h) => num(h.ssw2) + '名']])}
  <h2 class="h2l">この数字の読み方</h2>
  <p>特定技能は大きな会社だけの制度ではありません。BIGLIGHT が支援する${num(A.companies)}社のうち${small}社（${rsPct(small, A.companies)}%）は、受入れが1〜3名です。まず1名から始め、現場が慣れてから人数を増やす企業が多くなっています。</p>
  <p>全国の特定技能在留者は${num(S.total)}人（${esc(S.asOf)}）で、BIGLIGHT の${num(T)}名はその一部です。分野・地域・国籍の構成は全国と異なるため、自社と近い分野・地域の数字を目安としてご覧ください。全国の数字は<a href="/data/">数字で見る特定技能</a>にまとめています。</p>
  ${rsSohyo(sohyo, url)}
  ${rsMethod(url, [['対象', `${rsDate(RS.asOf)}時点で BIGLIGHT が支援し、受入れ企業に在籍している${num(T)}名（入社前・退職済みの方は含みません）`], ['分野・都道府県', '受入れ企業の分野と所在地'], ['在籍期間', 'いまの会社の入社日から数えた期間'], ['まとめた区分', '10名未満の国籍・都道府県・年齢は「その他」などにまとめています'], ['データ', `<a href="${url}data.csv">CSV をダウンロード</a>`]])}
  ${rsFaq(faq)}
  ${rsCite('BIGLIGHT が支援する特定技能外国人のデータ', url)}
  <p class="src">関連：<a href="/research/zairyu-shinsa-nissu/">在留申請の許可までの日数</a>／${RS.quit ? '<a href="/research/taishoku-riyu/">退職の理由</a>／' : ''}<a href="/jisseki/">最新の受入れ実績</a></p>
  <div class="more"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}自社の受入れを相談する</a></div>
</div></section>
${dlBand(MATS[0])}` }), keys);
}

/* 退職理由（2026-12-31）。CRM の 雇用管理「退職理由」の 内訳。
   ★ RS.quit.est 件は、担当者（CEO）が 会社ごとの 傾向を 見立てて その割合を 件数に 当てはめた 推定。退職時の 聞き取りの 集計では ない。
     だから: ページの 上で はっきり 書く／％ ではなく「約◯割」／CSV・Dataset の 構造化データ は 付けない／年齢・在籍期間との 掛け合わせは 作らない。 */
const RS_QUIT_DEF = {
  '人間関係': '上司・同僚との関係。指示や注意の伝え方、相談のしにくさなど',
  '賃金・収入': '残業代や手当の計算・説明をめぐる行き違い、手取りが想定より少ないなど',
  '帰国（本人の希望）': '家族の事情や本人の都合による帰国。会社側の事情ではないもの',
  '仕事内容・労働時間': '作業の内容、残業や休日の多さ・少なさ',
  '勤務地（地域を移りたい）': '都市部や知人のいる地域へ移りたいという希望',
  '寮・住まい（部屋・共同生活）': '寮の部屋や設備、同居人との共同生活',
  '家族の事情': '結婚・出産・家族の看病など',
  '健康上の理由': '病気・けが',
  '在留資格の変更（2号・他の資格）': '特定技能2号やほかの在留資格への変更にともなう退職',
  '在留資格の事情（期間満了・不許可）': '通算5年の満了、更新・変更の不許可',
  '会社都合（解雇・事業縮小）': '事業の縮小、解雇',
  '契約期間の満了': '有期契約の満了',
  '失踪・連絡不通': '連絡が取れなくなったもの',
  '支援委託の終了（本人は在職）': '支援の委託契約が終わったもの。本人は同じ会社で働き続けている',
  'その他': '件数の少ない理由をまとめたもの', '不明': '理由が分からないもの',
};
function researchQuit() {
  const Q = RS.quit, url = '/research/taishoku-riyu/', N = Q.n, top = Q.reason[0], allEst = Q.est >= N, span = Q.from && Q.to ? (Q.from === Q.to ? `${Q.from}年` : `${Q.from}〜${Q.to}年`) : '';
  const share = (n) => (Q.est ? rsWari(n, N) : rsPct(n, N) + '%');
  const kind = Q.est ? '担当者の見立て' : '退職時の記録';
  const title = `特定技能外国人が退職する理由｜BIGLIGHT ${num(N)}件（${kind}）`;
  const desc = `登録支援機関 BIGLIGHT が支援し${span ? span + 'に' : ''}退職した${num(N)}件の理由の内訳。最も多いのは「${top[0]}」で${share(top[1])}。${Q.est ? '担当者が会社ごとの傾向から見立てた推定で、退職時の聞き取りの集計ではありません。' : ''}`;
  const basis = Q.est ? `<p class="note">この内訳は、退職時の聞き取りを1件ずつ集計したものではありません。${allEst ? `${num(N)}件すべて` : `${num(N)}件のうち${num(Q.est)}件`}は、担当者が会社ごとの傾向を見立て、その割合を件数に当てはめた<b>推定</b>です。一人ひとりの理由を示すものではなく、割合はおおよその目安としてご覧ください。</p>` : '';
  const bars = rsFig(`<div class="bars bars-1">${Q.reason.map(([k, n]) => `<div class="bar"><span class="bar-n">${esc(k)}</span><span class="bar-t"><i class="warm" style="width:${Math.min(100, rsPct(n, N))}%"></i></span><span class="bar-v"><b>${share(n)}</b></span></div>`).join('')}</div>`);
  const has = (k) => Q.reason.some(([x]) => x === k);
  const acts = [
    has('人間関係') ? ['上司との関係', '指示は短い文で一つずつ伝える。注意するときは人前を避け、理由も伝える。本人が上司に言いにくいことは、登録支援機関の定期面談で母語で聞き取り、会社に伝える'] : null,
    has('賃金・収入') ? ['賃金の説明', '入社時に、残業代・手当・控除の計算を給与明細の見本で説明する。明細の見方を母語で渡す。想定と違うと感じた時点で、すぐ確認できる窓口を決めておく'] : null,
    has('帰国（本人の希望）') ? ['帰国の希望', '家族の事情による帰国は、まとまった休暇（一時帰国）で対応できる場合がある。退職の前に、休暇で戻れるかを本人と話す'] : null,
  ].filter(Boolean);
  const faq = [
    ['特定技能外国人が退職する理由で、最も多いのは何ですか？', `BIGLIGHT が支援し${span ? span + 'に' : ''}退職した${num(N)}件では、「${top[0]}」が${share(top[1])}で最も多くなりました。${Q.est ? '担当者の見立てによる推定です。' : ''}`],
    ...(Q.est ? [['この数字は、退職した本人に聞いた結果ですか？', `いいえ。${allEst ? `${num(N)}件すべて` : `${num(N)}件のうち${num(Q.est)}件`}が、担当者が会社ごとの傾向を見立ててその割合を件数に当てはめた推定です。2026年12月から退職の手続きのときに理由を記録しており、記録が増えるにつれて実際の記録に置き換えます。`]] : []),
    ['国の統計では、特定技能の離職率はどのくらいですか？', `${RS_RISHOKU.src}では、自己都合による離職率は全分野の平均で16.1%です。分野による差が大きく、宿泊は32.8%、介護は10.6%です。`],
    ['退職を減らすために、企業は何から始めればよいですか？', '指示や注意の伝え方を見直すこと、入社時に給与明細の見本で賃金の計算を説明すること、定期面談で本人の話を母語で聞き取ることの3つです。帰国の希望は、一時帰国の休暇で対応できる場合があります。'],
  ];
  const keys = [[`「${top[0]}」が${share(top[1])}で最多（${kind}）`, '理由の内訳'], ['国の統計では自己都合離職率は平均16.1%', '国の統計との関係']].concat(acts.length ? [[`受入れ企業ができること${acts.length}つ`, '受入れ企業ができること']] : []);
  const sohyo = [`${Q.est ? '担当者の見立てでは、' : ''}退職の理由は「${top[0]}」が最も多くなりました。${has('人間関係') && has('賃金・収入') ? '職場の人間関係に加え、賃金そのものの水準よりも、賃金の計算や説明をめぐる行き違いが目立ちます。いずれも、入社前後の説明と日々の伝え方で減らせる可能性がある理由です。' : ''}${has('帰国（本人の希望）') ? '一方、家族の事情などによる帰国は、会社の努力だけでは防げません。' : ''}`,
    Q.est ? 'この内訳は推定です。2026年12月から退職の手続きのときに理由を記録しており、記録がたまりしだい、実際の記録にもとづく数字に更新します。' : 'この内訳は、退職の手続きのときに担当者が記録した理由の集計です。'];
  return rsWrap(page({ pub: RS_PUB, mod: RS.asOf, url, title: title + '｜特定技能ノート', desc, ld: [crumbsLd([['BIGLIGHT リサーチ', '/research/'], ['退職の理由', url]]), rsPageLd(url, title, desc), rsFaqLd(faq)], body: `
${crumbs([['BIGLIGHT リサーチ', '/research/'], ['退職の理由', '']])}
<section class="ph"><div class="wrap"><p class="eyebrow">BIGLIGHT リサーチ</p><h1>特定技能外国人は、なぜ退職するのか</h1><p>BIGLIGHT が支援し、${span ? span + 'に' : ''}退職した${num(N)}件では、「${esc(top[0])}」が${share(top[1])}で最も多くなりました（${kind}）。</p></div></section>
<section class="sec"><div class="wrap">
  ${basis}
  ${rsBy()}
  <!--rs-top-->
  <h2 class="h2l">理由の内訳</h2>
  ${bars}
  <p class="src">${rsDate(RS.asOf)}時点・${num(N)}件。${Q.est ? '推定を含むため、割合は「約◯割」で示しています。' : ''}</p>
  <h2 class="h2l">国の統計との関係</h2>
  <p><a href="${RS_RISHOKU.url}">${RS_RISHOKU.src}</a>では、特定技能外国人の自己都合による離職率は全分野の平均で16.1%です。国の資料は「どれだけ辞めたか」と「辞めたあとの行き先（帰国・転職・在留資格の変更）」を示しますが、「なぜ辞めたか」は示していません。このページは、その部分を登録支援機関の現場の見方で補うものです。</p>
  <h2 class="h2l">それぞれの理由の中身</h2>
  <div class="tbw"><table class="tb tb-m"><tbody>${Q.reason.map(([k]) => `<tr><th>${esc(k)}</th><td>${esc(RS_QUIT_DEF[k] || '')}</td></tr>`).join('')}</tbody></table></div>
  ${acts.length ? `<h2 class="h2l">受入れ企業ができること</h2>
  <div class="tbw"><table class="tb tb-m"><tbody>${acts.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
  <p>離職率の公的なデータと、定着のために優先する対策は<a href="/articles/tokutei-ginou-rishokuritsu-teichaku-taisaku/">特定技能外国人が辞める本当の理由</a>にまとめています。</p>` : ''}
  ${rsSohyo(sohyo, url)}
  ${rsMethod(url, [['対象', `BIGLIGHT が支援し、${span ? span + 'に' : ''}受入れ企業を退職した方のうち、理由が入っている${num(N)}件（会社とのひも付けがない記録は含みません）`], ['数字の性質', Q.est ? `${allEst ? 'すべて' : `${num(Q.est)}件は`}担当者の見立てによる推定です。会社ごとに「どの理由が多いか」を担当者が判断し、その割合を件数に当てはめています` : '退職時に担当者が記録した理由の集計です'], ['理由の区分', '1件につき、最も大きい理由を1つ。BIGLIGHT の社内の区分です'], ['まとめた区分', '10件未満の理由は「その他」にまとめています'], ['これから', '2026年12月から、退職の手続きのときに担当者が理由を記録しています。記録が増えるにつれて、推定を実際の記録に置き換えます']])}
  ${rsFaq(faq)}
  <h2 class="h2l">引用について</h2><p>出典を示せば引用できます。${Q.est ? '引用するときは、推定であることを合わせて示してください。' : ''}</p><p class="note">出典：BIGLIGHT株式会社「特定技能外国人が退職する理由（${kind}）」（特定技能ノート、${rsDate(RS.asOf)}時点）${SITE}${url}</p>
  <p class="src">関連：<a href="/research/ukeire-data/">支援中の特定技能外国人のデータ</a>／<a href="/research/">BIGLIGHT リサーチの一覧</a>／<a href="/field/">特定技能の全19分野</a></p>
  <div class="more"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}定着について相談する</a></div>
</div></section>
${dlBand(MATS[0])}` }), keys);
}

// ---------- 資料ダウンロード ----------
function download() {
  const crumb = [['資料ダウンロード', '']];
  return page({ url: '/download/', title: '資料ダウンロード（無料）｜特定技能ガイド・受入れ準備ガイド・分野別ガイド｜特定技能ノート', desc: '特定技能ガイド、受入れ準備ガイド、建設・製造・外食・物流などの分野別ガイドを無料でお送りします。制度、採用の流れ、費用、チェックリストを図でまとめた、受入れ企業向けの資料です。', ld: [crumbsLd([['資料ダウンロード', '/download/']])], body: `
${crumbs(crumb)}
<section class="dlh"><div class="wrap"><h1>受入れに役立つ資料を<em>無料でダウンロード</em></h1><p>ほしい資料を選んで、フォームを送ってください。ダウンロード用のリンクをメールでお送りします。</p></div></section>
<section class="sec sec-blue"><div class="wrap dlw">
  <form id="dlf" class="dlf" novalidate>
    <div class="dl-l">
      <p class="dl-s">✓ ご希望の資料を選んでください（複数可）</p>
      <div class="mats">${MATS.map((m) => `<label class="mat"><input type="checkbox" name="item" value="${m.id}" data-name="${esc(m.name)}"><span class="mat-c">${matCover(m) ? `<img src="${matCover(m)}" alt="${esc(m.name)}（無料資料）" width="120" height="85" loading="lazy">` : `<span class="mat-ph">${MARK(34)}</span>`}</span><span class="mat-t"><b>${esc(m.name)}</b><small>${esc(m.desc)}</small><em>${esc(m.meta)}　Web／PDF</em></span></label>`).join('')}</div>
    </div>
    <div class="dl-r">
      <div class="steps"><span class="on">01<small>入力</small></span><i></i><span>02<small>送信</small></span><i></i><span>03<small>完了</small></span></div>
      <h2>資料請求フォーム</h2>
      <p class="sel">選択中の資料：<b id="dl-sel">なし</b></p>
      <div class="fld"><label for="f-company">会社名<em>必須</em></label><input id="f-company" name="company" autocomplete="organization" required placeholder="株式会社〇〇"></div>
      <div class="fld"><label for="f-name">お名前<em>必須</em></label><input id="f-name" name="name" autocomplete="name" required placeholder="山田 太郎"></div>
      <div class="fld"><label for="f-email">メールアドレス<em>必須</em></label><input id="f-email" name="email" type="email" autocomplete="email" required placeholder="name@example.co.jp"></div>
      <div class="fld"><label for="f-tel">電話番号<em class="opt">任意</em></label><input id="f-tel" name="tel" type="tel" autocomplete="tel" placeholder="052-000-0000"></div>
      <div class="fld"><label for="f-field">分野<em>必須</em></label><select id="f-field" name="field" required><option value="">選択してください</option>${FIELDS.map((f) => `<option>${f.name}</option>`).join('')}<option>まだ決めていない</option></select></div>
      <fieldset class="fld"><legend>いまの検討状況<em>必須</em></legend>
        <label class="rd"><input type="radio" name="stage" value="制度を知りたい" required>制度を知りたい</label>
        <label class="rd"><input type="radio" name="stage" value="受入れを検討している">受入れを検討している</label>
        <label class="rd"><input type="radio" name="stage" value="すでに受け入れている">すでに受け入れている</label>
      </fieldset>
      <div class="hp" aria-hidden="true"><label>website<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <label class="agree"><input type="checkbox" name="agree" required><span><a href="${CORP}/privacy/" target="_blank" rel="noopener">個人情報の取扱い</a>に同意する</span></label>
      <div class="send"></div>
      <button type="submit" class="btn b-or big w100" disabled>${ICON.dl}資料を請求する</button>
      <p class="fn">送信いただいた情報は、運営会社 BIGLIGHT株式会社が資料の送付とご連絡のために使います。</p>
    </div>
  </form>
  <div id="dl-done" class="done" hidden tabindex="-1"><b>ありがとうございました</b><p id="dl-msg"></p><div class="cta2"><a class="btn b-bl big" href="${CORP}/contact/">${ICON.chat}無料相談も申し込む</a><a class="btn b-ln big" href="/articles/">記事を読む${ICON.arrow}</a></div></div>
</div></section>` });
}

// ---------- 運営会社 ----------
function about() {
  const crumb = [['運営会社・編集方針', '']];
  return page({ url: '/about/', title: '運営会社・編集方針｜特定技能ノート', desc: '特定技能ノートは、名古屋の登録支援機関 BIGLIGHT株式会社が運営する、受入れ企業向けの特定技能・育成就労メディアです。', ld: [crumbsLd([['運営会社・編集方針', '/about/']])], body: `
${crumbs(crumb)}
<section class="ph"><div class="wrap"><h1>運営会社・編集方針</h1><p>特定技能ノートは、登録支援機関 BIGLIGHT株式会社が運営しています。</p></div></section>
<section class="sec"><div class="wrap narrow">
  <h2 class="h2l">運営会社</h2>
  <table class="tb"><tbody>
    <tr><th>会社名</th><td><a href="${CORP}/">BIGLIGHT株式会社</a></td></tr>
    <tr><th>所在地</th><td>〒462-0007 愛知県名古屋市北区如意一丁目112 A</td></tr>
    <tr><th>電話</th><td><a href="${TELH}">${TEL}</a>（通話無料　平日 9:00–18:00）</td></tr>
    <tr><th>設立</th><td>2021年</td></tr>
    <tr><th>許可・登録</th><td>登録支援機関 21登-006596<br>有料職業紹介事業 23-ユ-302414</td></tr>
    <tr><th>法人番号</th><td>${ORG_LD.taxID}</td></tr>
    <tr><th>会社案内</th><td><a href="${CORP}/about/">${CORP}/about/</a></td></tr>
  </tbody></table>
  <h2 class="h2l" id="numbers">掲載している数字について</h2>
  <p>トップページの「人材紹介実績」「取引企業」は、${COMM.TOTAL.asOf}時点の数字です。${COMM.NOTE}</p>
  <h2 class="h2l" id="policy">編集方針</h2>
  <ul class="pol">
    <li>読者は、特定技能・育成就労で外国人材を受け入れる企業のご担当者です。</li>
    <li>制度や数字は、出入国在留管理庁・各省庁の公表資料を出典として記事内に示します。</li>
    <li>記事には公開日と更新日を表示し、制度が変わったときは内容を見直します。</li>
    <li>個別の事情で判断が分かれる内容は、断定せず、確認先を示します。</li>
  </ul>
  <div class="more"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}BIGLIGHT に無料で相談する</a></div>
</div></section>` });
}

// ---------- 人材サポート（面接 → 対面ガイダンス → 現場での実技確認 → 生活の立ち上げ → 定着・24時間） ----------
const SUP = [
  { id: 'interview', app: 'job', n: '01', c: 'c-orange', t: 'オンライン面接', il: ILLU.interview, lead: 'BIGLIGHT JOB アプリのビデオ通話で、海外にいる人材とも、国内の人材とも面接できます。',
    pts: ['日程の調整は BIGLIGHT が本人と行います', 'BIGLIGHT の担当者が同席し、通訳します', '履歴書・日本語の力・経験を、面接の前にお送りします'] },
  { id: 'guidance', app: 'job', n: '02', c: 'c-blue', t: '内定後の対面ガイダンス', il: ILLU.guidance, lead: '内定のあと、担当者が本人と直接会い、仕事と生活を母国語で説明します。',
    pts: ['仕事の内容・1日の流れ・安全のルール', '給与・手取り・休み・社会保険', '「聞いていた話と違う」を入社前になくします'] },
  { id: 'onsite', app: 'job', n: '03', c: 'c-lime', t: '現場での実技確認', il: ILLU.onsite, lead: '建設・製造など、安全と腕が大切な分野では、実際の現場で作業を見て、試してもらいます。',
    pts: ['担当者が現場に同行し、通訳します', '企業さまの基準で「できる・まだ」を確認します', '足りない点は入社までの練習に回します'] },
  { id: 'life', app: 'portal', n: '04', c: 'c-coral', t: '入国・生活の立ち上げ', il: ILLU.life, lead: '在留資格の手続きから、空港での出迎え、住まい、役所・銀行・携帯まで、生活の土台をつくります。',
    pts: ['空港への出迎え、住まいまでの案内', '転入届・マイナンバー・口座・携帯の手続きに同行', '生活オリエンテーション（ごみ・交通・病院）'] },
  { id: 'mendan', app: 'portal', n: '05', c: 'c-teal', t: '定着フォロー', il: ILLU.mendan, lead: '入社後も、本人と企業さまの両方と話し、小さな不満のうちに手を打ちます。',
    pts: ['3か月に1回以上の定期面談', '面談の内容は企業さまにご報告', '在留期間の更新・届出の時期を BIGLIGHT アプリでお知らせ'] },
];
const APPS = {
  job: { name: 'BIGLIGHT JOB', icon: '/img/icon-job.png', shot: 'shot-job2', role: '採用の工程', c: 'app-job' },
  portal: { name: 'BIGLIGHT アプリ', icon: '/img/icon-portal.png', shot: 'shot-portal-916', role: '入社後の人の管理', c: 'app-pt' },
};
const appTag = (k) => `<span class="apt ${APPS[k].c}"><img src="${APPS[k].icon}" alt="" width="18" height="18">${APPS[k].name}</span>`;
function appsBlock() {
  const col = (k, h, lead, items, who) => { const a = APPS[k]; return `<div class="app ${a.c}">
    <div class="app-h"><img src="${a.icon}" alt="" width="52" height="52"><div><small>${a.role}</small><b>${a.name}</b></div></div>
    <p class="app-l">${lead}</p>
    <div class="app-b"><picture class="app-s"><source srcset="/img/${a.shot}.webp" type="image/webp"><img src="/img/${a.shot}.jpg" alt="${a.name} の画面" width="270" height="${k === 'job' ? 584 : 480}" loading="lazy"></picture>
    <div><b class="app-k">${h}</b><ol class="app-f">${items.map((x) => `<li>${x}</li>`).join('')}</ol><p class="app-w">${who}</p></div></div>
  </div>`; };
  return `<div class="apps">
  ${col('job', '求人から内定まで', '求人・応募・面接・内定。採用の工程をひとつの流れで管理します。', ['求人を掲載（BIGLIGHT が作成・更新）', '応募者の履歴書・書類を確認', 'オンライン面接（ビデオ通話・通訳同席）', '内定・見送りを選ぶ'], '企業さま：応募者と選考の状況を確認<br>本人：求人を探す・応募・面接に参加')}
  <div class="apps-x" aria-hidden="true"><span>内定</span>${ICON.arrow}<span>入社</span></div>
  ${col('portal', '入社した日から、ずっと', '在留期限・書類・連絡・定期面談・年末調整。入社した人を、企業さまと本人がひとつの画面で。', ['在留期限と更新の時期をお知らせ', '手続き・書類の提出と確認', 'BIGLIGHT とのメッセージ（24時間）', '定期面談の記録・年末調整'], '企業さま：従業員・手続き・連絡を一覧で<br>本人：母国語で相談・自分の手続きを確認')}
</div>`;
}
const ONSITE = [
  ['kensetsu', '建設', '保護具の着け方、合図、基本の工具、高所での動き'],
  ['kogyo', '工業製品製造業', '図面の読み方、計測、溶接・加工の仕上がり'],
  ['inshoku', '飲食料品製造業', '衛生のルール、手洗い、ラインでの作業の速さ'],
  ['unso', '自動車運送業', '同乗しての運転、荷物の積み方、点呼'],
  ['soko', '物流倉庫', 'ピッキング、フォークリフト周りの安全'],
  ['gaishoku', '外食業', '調理の手順、衛生、接客のことば'],
];
const GIMU = ['事前ガイダンス', '出入国する際の送迎', '住居の確保・生活に必要な契約', '生活オリエンテーション', '公的手続きへの同行', '日本語を学ぶ機会の提供', '相談・苦情への対応（母国語）', '日本人との交流の促進', '転職の支援（会社の都合で離職する場合）', '定期的な面談・行政機関への通報'];
const SUP_FAQ = [
  ['オンライン面接に特別なソフトは必要ですか。', 'BIGLIGHT から送る招待リンクを開くだけで、パソコンやスマートフォンのブラウザから参加できます。本人は BIGLIGHT JOB アプリから参加します。'],
  ['現場での実技確認はどの分野でもできますか。', '建設・製造・食品製造・運送・倉庫・外食など、現場での確認が役に立つ分野で行っています。安全のため、企業さまの現場のルールに合わせて日程と内容を決めます。'],
  ['夜間や休日の相談は、会社に連絡が来ますか。', 'まず BIGLIGHT が本人の相談を受けて対応します。けが・病気・事故など企業さまに知らせるべき内容は、すぐにご連絡し、翌営業日に経過をご報告します。'],
  ['BIGLIGHT JOB と BIGLIGHT アプリは何が違いますか。', 'BIGLIGHT JOB は求人・応募・面接・内定までの「採用の工程」を、BIGLIGHT アプリは入社した人の在留期限・書類・連絡・定期面談などの「入社後の管理」を扱います。企業さまのアカウントは BIGLIGHT の担当者がお渡しします。'],
  ['支援を BIGLIGHT にまとめて任せられますか。', 'はい。BIGLIGHT は登録支援機関（21登-006596）として、法律で定められた義務的支援10項目をすべてお引き受けできます。'],
];
function supportPage() {
  const crumb = [['人材サポート', '']];
  return page({ url: '/support/', title: '人材サポート｜オンライン面接から現場での実技確認・24時間の相談まで｜特定技能ノート', desc: 'BIGLIGHT が外国人材をどう支えるか。BIGLIGHT JOB アプリでのオンライン面接、内定後の対面ガイダンス、現場での実技確認、生活の立ち上げ、定期面談、24時間の母国語相談まで。', ld: [crumbsLd([['人材サポート', '/support/']]), { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: SUP_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }], body: `
${crumbs(crumb)}
<section class="hero sp-hero"><div class="wrap hero-in">
  <div class="hero-t">
    <p class="eyebrow">BIGLIGHT の人材サポート</p>
    <h1><span>面接から入社のあとまで、</span><br><span>本人のそばに<em>BIGLIGHT</em>。</span></h1>
    <p class="lead">オンライン面接、現場での実技確認、生活の立ち上げ、24時間の母国語相談。企業さまが仕事に集中できるよう、外国人材を最初から最後まで支えます。</p>
    <div class="cta2"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}サポートについて相談する</a><a class="btn b-ln big" href="#flow">サポートの流れを見る${ICON.arrow}</a></div>
  </div>
  <div class="sp-il">${ILLU.interview()}<p class="sp-cap">画面はイメージです</p></div>
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="h2c" id="flow">サポートの流れ</h2>
  <p class="sub">5つの場面で、BIGLIGHT の担当者が本人と企業さまの間に立ちます。</p>
  <ol class="spf">${SUP.map((s) => `<li id="${s.id}"><a href="#${s.id}-d"><span class="spf-n">${s.n}</span><span class="lb ${s.c}">${s.t}</span></a></li>`).join('')}</ol>
  <div class="sps">${SUP.map((s, i) => `<article class="sp${i % 2 ? ' sp-r' : ''}" id="${s.id}-d">
    <div class="sp-i">${s.il()}</div>
    <div class="sp-t"><span class="sp-n">STEP ${s.n}</span>${appTag(s.app)}<h3>${esc(s.t)}</h3><p>${esc(s.lead)}</p><ul class="chk-l">${s.pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
  </article>`).join('')}</div>
</div></section>

<section class="sec sec-cream" id="apps"><div class="wrap">
  <h2 class="h2c">2つのアプリで、採用から定着までつながる</h2>
  <p class="sub">採用の工程は BIGLIGHT JOB、入社した人の管理は BIGLIGHT アプリ。内定のあとは、BIGLIGHT が入社後の管理へ引き継ぎます。</p>
  ${appsBlock()}
</div></section>

<section class="sec sec-blue" id="h24"><div class="wrap sp24">
  <div class="sp24-t">
    <p class="eyebrow">24時間・365日</p>
    <h2>夜中の「困った」も、<br>母国語で BIGLIGHT へ。</h2>
    <p>入社した本人は BIGLIGHT アプリのメッセージと電話で、いつでも担当者に相談できます。企業さまのご担当者が夜間や休日に対応しなくてよい体制です。</p>
    <div class="sp24-g">
      <div><b>アプリと電話</b><span>BIGLIGHT アプリのメッセージ・通話・写真。やり取りは記録に残ります</span></div>
      <div><b>母国語で</b><span>ベトナム語・インドネシア語・ミャンマー語・ネパール語</span></div>
      <div><b>緊急時は同行</b><span>病気・けが・事故・トラブルのときは病院や警察まで</span></div>
      <div><b>企業さまへ共有</b><span>知らせるべき内容はすぐに連絡し、経過もご報告</span></div>
    </div>
  </div>
  <div class="sp24-i">${ILLU.support24()}<p class="sp-cap">例：深夜2時、発熱の相談（ベトナム語）。病院を探して、担当者が迎えに行きました。</p></div>
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="h2c">現場での実技確認を行う主な分野</h2>
  <p class="sub">確認する内容は一例です。企業さまの現場の基準に合わせて決めます。</p>
  <div class="spo">${ONSITE.map(([s, t, d]) => { const f = FIELDS.find((x) => x.slug === s) || {}; return `<a class="spo-i" href="/field/${s}/">${f.img ? `<img src="/img/${f.img}" alt="${esc(t)}" width="400" height="266" loading="lazy">` : ''}<b>${t}</b><span>${d}</span></a>`; }).join('')}</div>
</div></section>

<section class="sec sec-cream"><div class="wrap narrow">
  <h2 class="h2c">義務的支援10項目も、すべてお任せください</h2>
  <p class="sub">特定技能1号の受入れ企業に法律で求められる支援です。BIGLIGHT は登録支援機関として、全項目を母国語で行います。</p>
  <ol class="gimu">${GIMU.map((g, i) => `<li><span>${i + 1}</span>${g}</li>`).join('')}</ol>
  <p class="src">出典：<a href="https://www.moj.go.jp/isa/applications/ssw/nyuukokukanri07_00205.html">出入国在留管理庁「1号特定技能外国人支援」</a></p>
</div></section>

<section class="sec"><div class="wrap narrow">
  <h2 class="h2c">よくある質問</h2>
  <div class="afaq">${SUP_FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  <section class="cons">
    <b>面接から定着まで、<br>まとめて BIGLIGHT にお任せください。</b>
    <p>名古屋の登録支援機関。募集・面接・在留資格の手続き・入社後の支援まで、一つの窓口で対応します。</p>
    <div class="cta2"><a class="btn b-or big" href="${CORP}/contact/">${ICON.chat}無料相談（BIGLIGHT公式サイト）</a><a class="btn b-wh big" href="/download/?doc=preparation">${ICON.dl}受入れ準備ガイドを読む</a></div>
  </section>
</div></section>` });
}
const EXT = '<svg class="ext" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const GOV_IC = {
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  heart: '<path d="M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.600 12 20 12 20z"/>',
  crane: '<path d="M6 21V5l12 3M6 5l-2 3M6 9h9M15 8.300V13M13 13h4v3h-4zM3 21h9"/>',
  leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 14z"/><path d="M5 19c3-5 6-8 10-10"/>',
  gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/>',
  pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
};
function govBlock() {
  return `<section class="sec sec-cream gov" aria-labelledby="gov-h"><div class="wrap">
  <h2 class="h2c" id="gov-h">省庁の公式情報</h2>
  <details class="gov-d" open><summary>省庁別のリンクを開く</summary><div class="govg">${GOVL.CARDS.map((c) => `<div class="gv${c.id === 'etc' ? ' gv-w' : ''}">
    <div class="gv-h">${c.banner ? `<a class="gv-bn" href="${c.banner.top}" target="_blank" rel="noopener"><img src="/img/gov/${c.banner.f}" alt="${esc(c.name)}（公式サイト）" width="${c.banner.dw}" height="${c.banner.dh}" loading="lazy"></a><h3 class="vh">${esc(c.name)}</h3>` : `<span class="gv-i gv-${c.tone}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GOV_IC[c.icon]}</svg></span><div><h3>${esc(c.name)}</h3><small>${esc(c.role)}</small></div>`}</div>
    <ul>${c.links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(t)}<span class="vh">（外部サイト）</span></span>${EXT}</a></li>`).join('')}</ul>
  </div>`).join('')}</div></details>
</div></section>`;
}
function blBlock() {
  return `<section class="sec blg" aria-labelledby="bl-h"><div class="wrap">
  <h2 class="h2c" id="bl-h">BIGLIGHT のサイト</h2>
  <div class="blg-g">${GOVL.BL.map((b) => `<a class="bl" href="${b.url}"${b.host === 'biglight.jp' ? '' : ' target="_blank" rel="noopener"'}>
    <span class="bl-i">${b.icon === 'mark' ? MARK(44, '#f08a24', '#474645') : `<img src="/img/${b.icon}" alt="" width="64" height="64" loading="lazy">`}</span>
    <span class="bl-t"><small>${esc(b.role)}</small><b>${esc(b.name)}</b><span>${esc(b.desc)}</span><em>${b.host}${ICON.arrow}</em></span>
  </a>`).join('')}</div>
</div></section>`;
}
function supportBand() {
  return `<section class="sec sec-blue"><div class="wrap">
  <h2 class="h2c">BIGLIGHT の人材サポート</h2>
  <div class="spc">${[SUP[0], SUP[2]].map((s) => `<a class="spc-i" href="/support/#${s.id}-d"><div class="spc-p">${s.il()}</div><span class="lb ${s.c}">${s.t}</span><p>${esc(s.lead)}</p></a>`).join('')}<a class="spc-i" href="/support/#h24"><div class="spc-p">${ILLU.support24()}</div><span class="lb c-blue">24時間の母国語相談</span><p>夜間・休日も、本人は BIGLIGHT アプリと電話で担当者に相談できます。</p></a></div>
  <div class="more"><a class="btn b-ln" href="/support/">サポートの流れをすべて見る${ICON.arrow}</a></div>
</div></section>`;
}

function notFound() {
  return page({ url: '/404.html', noindex: true, title: 'ページが見つかりません｜特定技能ノート', desc: 'お探しのページは見つかりませんでした。', body: `<section class="ph"><div class="wrap"><h1>ページが見つかりません</h1><p>URLが変わったか、ページが削除された可能性があります。</p><div class="cta2"><a class="btn b-or big" href="/">トップへ戻る</a><a class="btn b-ln big" href="/articles/">記事一覧</a></div></div></section>` });
}

// ---------- ghi ----------
function write(rel, html) { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, html); }
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets', 'tk.css'), CSS);
fs.writeFileSync(path.join(OUT, 'assets', 'tk.js'), JS);
fs.cpSync(path.join(SRC, 'img'), path.join(OUT, 'img'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'img', 'partners'), { recursive: true });
for (const p of PARTNERS.LIST) for (const f of new Set([p.f, PARTNERS.web(p.f)])) fs.copyFileSync(path.join(PARTNERS.DIR, f), path.join(OUT, 'img', 'partners', f));
// khoá IndexNow (Bing…): dùng chung khoá với biglight.jp, file phải nằm ở gốc tên miền này
for (const f of fs.readdirSync(path.join(__dirname, '..', 'redesign', 'src'))) if (/^[0-9a-f]{32}\.txt$/.test(f)) fs.copyFileSync(path.join(__dirname, '..', 'redesign', 'src', f), path.join(OUT, f));
for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'og.png']) if (fs.existsSync(path.join(SRC, f))) fs.copyFileSync(path.join(SRC, f), path.join(OUT, f));

// 2026-12-23 /favicon.ico（ブラウザ・検索エンジンが 既定で 取りに来る）: favicon-32.png を そのまま 包んだ ICO
{ const png = fs.readFileSync(path.join(SRC, 'favicon-32.png')); const h = Buffer.alloc(22);
  h.writeUInt16LE(0, 0); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = 32; h[7] = 32; h[8] = 0; h[9] = 0; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
  fs.writeFileSync(path.join(OUT, 'favicon.ico'), Buffer.concat([h, png])); }

const urls = [];
// 2026-12-17 Bing: trang cố định (trang chủ, danh sách, 分野, data…) trước lấy ngày bài mới nhất → mỗi bài mới đổi lastmod của ~30 trang
// và IndexNow gửi lại cả 30. Giờ băm phần <main> (như biglight.jp, redesign/seo.cjs): giống bản đang chạy → giữ ngày cũ, khác → hôm nay (JST).
// Bản đang chạy: /var/www/biglight-tokutei/.pagehash.json (deploy-tokutei.yml lấy về → TK_PAGEHASH_PREV). nginx không trả file chấm.
const TODAY = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
let PREV_HASH = {}; try { PREV_HASH = JSON.parse(fs.readFileSync(process.env.TK_PAGEHASH_PREV || '', 'utf8')); } catch (e) {}
const HASHES = {};
const pageDate = (u, html) => {
  const m = html.match(/<main[\s\S]*<\/main>/); const body = (m ? m[0] : html).replace(/\?v=[0-9a-f]{6,}/g, '');
  const h = require('crypto').createHash('sha256').update(body).digest('hex').slice(0, 16);
  const d = PREV_HASH[u] && PREV_HASH[u].h === h ? PREV_HASH[u].d : TODAY;
  HASHES[u] = { h, d }; return d;
};
const add = (u, html, lastmod) => { write(u === '/404.html' ? '404.html' : u.replace(/^\//, '') + 'index.html', html); if (u !== '/404.html') urls.push([u, lastmod]); };
const PAGE = (u, html) => add(u, html, pageDate(u, html));
PAGE('/', home());
PAGE('/articles/', listPage({ url: '/articles/', h1: '記事一覧', title: '特定技能・育成就労の解説記事 一覧', desc: '特定技能・育成就労の制度改正、費用、在留資格の手続き、届出、定着と労務管理まで。受入れ企業のご担当者に向けて、登録支援機関 BIGLIGHT が実務から解説した記事の一覧です。', items: NEWS, crumb: [['記事一覧', '']] }));
for (const c of CATS) PAGE(`/category/${c.id}/`, listPage({ url: `/category/${c.id}/`, h1: `${c.name}の記事`, title: CAT_SEO[c.id][0], desc: CAT_SEO[c.id][1], items: NEWS.filter((n) => catsOf(n).includes(c)), crumb: [[c.name, '']] }));
for (const n of NEWS) add(`/articles/${n.slug}/`, article(n), iso(n.mod || n.date));
PAGE('/field/', fieldIndex());
for (const f of FIELDS) PAGE(`/field/${f.slug}/`, fieldPage(f));
PAGE('/data/', dataPage());
if (FEED.length) add('/jisseki/', jissekiPage(), iso(FEED[0].date));
if (RS) {
  const pShinsa = researchShinsa(), pUkeire = researchUkeire();   // 一覧より 先に 作る（RS_DS）
  add('/research/', researchIndex(), RS.asOf); add('/research/zairyu-shinsa-nissu/', pShinsa, RS.asOf); add('/research/ukeire-data/', pUkeire, RS.asOf);
  if (RS.quit) add('/research/taishoku-riyu/', researchQuit(), RS.asOf);
  for (const u of RS_PAGES.map((p) => p.url)) { const a = rsFile(u, '.pdf'), b = rsFile(u, '.png'); if (a) fs.copyFileSync(a, path.join(OUT, u, 'report.pdf')); if (b) fs.copyFileSync(b, path.join(OUT, u, 'og.png')); }
  const X = RS.shinsa, A = RS.active;
  fs.writeFileSync(path.join(OUT, 'research/zairyu-shinsa-nissu/data.csv'), rsCsv([['区分', '項目', '件数', '中央値（日）', '25%点（日）', '75%点（日）'], ['全体', '全体', X.n, X.median, X.p25, X.p75]].concat(X.kind.map(([k, n, m, a, b]) => ['申請の種類', k, n, m, a, b]), X.method.map(([k, n, m]) => ['申請の方法', k, n, m, '', '']), ((X.target || []).filter(([k]) => !/不明/.test(k)).length >= 2 ? X.target : []).map(([k, n]) => ['申請した在留資格', k, n, '', '', '']), X.bucket.map(([k, n]) => ['日数の分布', k, n, '', '', '']))));
  fs.writeFileSync(path.join(OUT, 'research/ukeire-data/data.csv'), rsCsv([['区分', '項目', '人数', '企業数'], ['全体', '支援中の方', A.workers, A.companies]].concat(A.field.map(([k, n, c]) => ['分野', k, n, c]), ...['pref', 'nat', 'age', 'ageJoin', 'gender', 'marital', 'tenure'].map((g) => (A[g] || []).map(([k, n]) => [{ pref: '都道府県', nat: '国籍', age: '年齢', ageJoin: '入社時の年齢', gender: '性別', marital: '結婚の状況', tenure: '在籍期間' }[g], k, n, ''])), A.perCo.map(([k, n]) => ['1社あたりの人数', k, '', n]))));
}
PAGE('/support/', supportPage());
PAGE('/download/', download());
PAGE('/about/', about());
add('/404.html', notFound());

/* 2027-01-01 管理画面で 公開中の 記事の スラッグ・掲載先を 変えた とき: 古い URL → いまの URL を 301（nginx の include）。
   いま ある 記事の URL は 触らない。データが 無ければ 空の ファイル。 */
{ const red = readData('redirects.json').filter((x) => x && x.site === 'tokutei' && /^[a-z0-9-]+$/.test(x.from) && /^[a-z0-9-]+$/.test(x.to) && !NEWS.some((n) => n.slug === x.from));
  fs.writeFileSync(path.join(__dirname, '..', 'deploy', 'biglight-tokutei', 'nginx', 'moved.inc'), '# TỰ SINH bởi tokutei/build.cjs — đừng sửa tay. Bài đổi slug / đổi 掲載先 ở admin.biglight.jp.\n' +
    red.map((x) => 'location ~ "^/articles/' + x.from + '(?:/(?:index\\.html)?)?$" { return 301 ' + (x.to_site === 'corp' ? CORP + '/news/' + x.to + '/' : '/articles/' + x.to + '/') + '; }\n').join('')); }
// bài chưa chuyển: không đưa vào sitemap (canonical đang ở biglight.jp)
const NOIDX = new Set(NEWS.filter((n) => n.noidx).map((n) => `/articles/${n.slug}/`));
const sm = urls.filter(([u]) => !NOIDX.has(u) && (MOVED || !u.startsWith('/articles/') || u === '/articles/' || OWN_SLUGS.has(u.split('/')[2])));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm.map(([u, l]) => `<url><loc>${SITE}${u}</loc>${l ? `<lastmod>${l}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
// 2026-12-23 RSS（新着記事 30 本）+ llms.txt（AI 向けの 案内）— 自動生成。index される 記事だけ。
{ const xe = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rfc = (d) => new Date(iso(d) + 'T09:00:00+09:00').toUTCString().replace('GMT', '+0000');
  const arts = NEWS.filter((n) => sm.some(([u]) => u === `/articles/${n.slug}/`));
  const has0 = (u) => sm.some(([x]) => x === u);
  const newest = arts.map((n) => iso(n.mod || n.date)).concat(RS ? [RS_PUB] : []).sort().pop();
  fs.writeFileSync(path.join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>特定技能ノート by BIGLIGHT</title>\n<link>${SITE}/</link>\n<description>受入れ企業のための特定技能・育成就労メディア（運営：BIGLIGHT株式会社）</description>\n<language>ja</language>\n<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>\n${newest ? `<lastBuildDate>${rfc(newest)}</lastBuildDate>\n` : ''}` +
    // 2026-12-31 BIGLIGHT リサーチ の 調査も フィードに 入れる（公開日 = RS_PUB）
    arts.slice(0, 30).map((n) => ({ d: n.date, x: `<item><title>${xe(n.title)}</title><link>${SITE}/articles/${n.slug}/</link><guid isPermaLink="true">${SITE}/articles/${n.slug}/</guid><pubDate>${rfc(n.date)}</pubDate>${catsOf(n).map((c) => `<category>${xe(c.name)}</category>`).join('')}<description>${xe(n.desc)}</description></item>` }))
      .concat(RS_PAGES.filter((p) => has0(p.url)).map((p) => ({ d: RS_PUB, x: `<item><title>${xe(p.h)}（BIGLIGHT リサーチ）</title><link>${SITE}${p.url}</link><guid isPermaLink="true">${SITE}${p.url}</guid><pubDate>${rfc(RS_PUB)}</pubDate><category>BIGLIGHT リサーチ</category><description>${xe(`${p.key}（${p.sub}）。BIGLIGHT株式会社が登録支援機関の現場の記録を集計した調査です。`)}</description></item>` })))
      .sort((a, b) => (iso(a.d) < iso(b.d) ? 1 : iso(a.d) > iso(b.d) ? -1 : 0)).map((i) => i.x).join('\n') + '\n</channel>\n</rss>\n');
  const has = (u) => sm.some(([x]) => x === u);
  fs.writeFileSync(path.join(OUT, 'llms.txt'), [
    '# 特定技能ノート by BIGLIGHT',
    '> 特定技能・育成就労で外国人材を受け入れる日本企業のご担当者に向けて、制度改正、費用、在留資格の手続き、届出、定着と労務管理を、登録支援機関 BIGLIGHT株式会社（愛知県名古屋市）が実務の立場から解説するメディアです。数字は出入国在留管理庁・厚生労働省などの公表資料に基づき、出典と確認日を記事内に示しています。',
    ['- 運営: BIGLIGHT株式会社（https://biglight.jp/）', ...ORG_LD.hasCredential.map((c) => `- ${c.name}`), `- 法人番号: ${ORG_LD.taxID}`, `- 監修: ${ORG_LD.founder.name}（${ORG_LD.founder.jobTitle}）`, '- お問い合わせ: 0120-300-832（通話無料・平日 9:00〜18:00）／ https://biglight.jp/contact/', `- 新着記事の RSS: ${SITE}/feed.xml`].join('\n') + '\n',
    '## 記事\n\n' + arts.map((n) => `- [${n.title}](${SITE}/articles/${n.slug}/): ${n.desc}`).join('\n') + '\n',
    '## 記事カテゴリ\n\n' + [`- [記事一覧](${SITE}/articles/)`].concat(CATS.map((c) => `- [${c.name}](${SITE}/category/${c.id}/): ${CAT_SEO[c.id][1]}`)).join('\n') + '\n',
    '## 分野別（特定技能 全19分野）\n\n' + [`- [分野一覧](${SITE}/field/)`].concat(FIELDS.map((f) => `- [${f.name}](${SITE}/field/${f.slug}/)`)).join('\n') + '\n',
    '## データ・資料\n\n' + [`- [数字で見る特定技能](${SITE}/data/): 分野別の在留者数・受入れ見込数`, has('/jisseki/') ? `- [受入れ実績](${SITE}/jisseki/): BIGLIGHT が支援した入社の実績（国籍・分野・都道府県）` : '', ...(RS ? [`- [BIGLIGHT リサーチ](${SITE}/research/): 登録支援機関 BIGLIGHT の現場データ`, `- [在留申請の許可までの日数](${SITE}/research/zairyu-shinsa-nissu/): ${RS.shinsa.n}件の実測で中央値${RS.shinsa.median}日（半数は${RS.shinsa.p25}〜${RS.shinsa.p75}日）。目安は通常 約1か月半、受入れ実績のある企業の直接申請で1か月強、初めての企業で2〜3か月`, `- [支援中の特定技能外国人のデータ](${SITE}/research/ukeire-data/): ${RS.active.workers}名・${RS.active.companies}社の分野・地域・国籍・年齢・在籍期間`].concat(RS.quit ? [`- [特定技能外国人が退職する理由](${SITE}/research/taishoku-riyu/): ${RS.quit.n}件。最も多いのは「${RS.quit.reason[0][0]}」で${rsWari(RS.quit.reason[0][1], RS.quit.n)}${RS.quit.est ? '（担当者の見立てによる推定。聞き取りの集計ではない）' : ''}`] : []) : []), `- [人材サポート](${SITE}/support/): BIGLIGHT の採用・支援サービス`, `- [資料ダウンロード](${SITE}/download/): 特定技能ガイドなどの無料資料`, `- [運営会社・編集方針](${SITE}/about/)`].filter(Boolean).join('\n') + '\n',
    '## 関連サイト\n\n- [BIGLIGHT株式会社](https://biglight.jp/): 運営会社の公式サイト（特定技能・技人国の人材紹介、登録支援機関）\n- [BIGLIGHT JOB](https://job.biglight.jp/): 外国人材向けの特定技能 求人サイト\n- [BIGLIGHT アカデミー](https://academy.biglight.jp/): 特定技能評価試験・日本語の学習サイト\n',
  ].join('\n'));
}
fs.writeFileSync(path.join(OUT, '.pagehash.json'), JSON.stringify(HASHES, null, 1) + '\n');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
// không deploy một trang gần như trống (admin không trả bài / file dữ liệu hỏng). Chạy tay ở máy: TOKUTEI_MIN_POSTS=0
if (NEWS.length < Number(process.env.TOKUTEI_MIN_POSTS || 10)) { console.error('✗ chỉ có ' + NEWS.length + ' bài — dừng, không deploy'); process.exit(1); }
// ảnh bìa đã dùng trong các trang vừa dựng (coverSrc) → /img/cover/
fs.mkdirSync(path.join(OUT, 'img', 'cover'), { recursive: true });
for (const f of COVER_USED) fs.copyFileSync(path.join(COVERS.DIR, f), path.join(OUT, 'img', 'cover', f));
console.log(`tokutei: ${urls.length} trang, ${NEWS.length} bài (${OWN.length} bài viết ở admin), 受入れ実績 ${FEED.length}, MOVED=${MOVED}`);
