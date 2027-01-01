// Bước SEO cho bản xuất: URL sạch, canonical, OGP, dữ liệu cấu trúc (JSON-LD), lazy-load ảnh, sitemap, robots, 404.
// Gọi từ build.cjs: require('./seo.cjs')(pages, {OUT, SITE, news, ARTICLES})
const fs = require('fs'); const path = require('path');
const I18N = require('./i18n/langs.cjs');   // 2026-12-05 đa ngôn ngữ: /en/ /vi/ /my/ …

const ORG = {
  // LocalBusiness ghi rõ (EmploymentAgency vốn là loại con của LocalBusiness) — 2026-11-30 theo Bing Webmaster
  '@type': ['Organization', 'LocalBusiness', 'EmploymentAgency'],
  '@id': 'https://biglight.jp/#org',
  name: 'BIGLIGHT株式会社',
  alternateName: ['BIGLIGHT', 'ビッグライト'],
  url: 'https://biglight.jp/',
  logo: 'https://biglight.jp/img/logo.png',
  image: 'https://biglight.jp/img/ogp.jpg',
  sameAs: ['https://www.facebook.com/biglight0812/', 'https://www.instagram.com/biglight_0812/', 'https://www.threads.com/@biglight_0812', 'https://x.com/biglight_jp', 'https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=1180001147458'],
  telephone: '+81-52-908-7944',
  // 2026-12-23 フリーダイヤル（特定技能ノートが 出している 番号）— 4 サイト共通の 組織ノード
  contactPoint: [{ '@type': 'ContactPoint', telephone: '+81-120-300-832', contactType: 'customer service', areaServed: 'JP' }],
  faxNumber: '+81-52-908-7267',
  foundingDate: '2021-08-12',
  // 2026-12-23 法人番号（国税庁 法人番号公表サイト）— 4 サイト共通
  taxID: '1180001147458',
  identifier: { '@type': 'PropertyValue', propertyID: '法人番号', name: '法人番号', value: '1180001147458' },
  address: { '@type': 'PostalAddress', postalCode: '462-0007', addressRegion: '愛知県', addressLocality: '名古屋市北区', streetAddress: '如意一丁目112番地 A', addressCountry: 'JP' },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }],
  areaServed: ['JP'],
  knowsAbout: ['特定技能', '技術・人文知識・国際業務', '登録支援機関', '外国人材紹介'],
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', name: '有料職業紹介事業許可番号 23-ユ-302414' },
    { '@type': 'EducationalOccupationalCredential', name: '登録支援機関登録番号 21登-006596' },
  ],
  // 2026-12-10 代表取締役（/about/message/ に Person 本体。ここは参照だけ — 写真は他ページに出さない）
  founder: { '@type': 'Person', '@id': 'https://biglight.jp/about/message/#person', name: 'グエン・タン・トゥン', jobTitle: '代表取締役' },
  employee: [{ '@type': 'Person', '@id': 'https://biglight.jp/about/message/#person', name: 'グエン・タン・トゥン', jobTitle: '代表取締役' }],
  // 2026-12-23: subOrganization（ベトナム子会社）は 解散 済み（CEO 2026-11-20）の ため 削除
};
// 代表取締役（/about/message/ の本文・署名にある情報だけ）
const PERSON = { '@type': 'Person', '@id': 'https://biglight.jp/about/message/#person', name: 'グエン・タン・トゥン', alternateName: 'Nguyen Thanh Tung', jobTitle: '代表取締役', image: 'https://biglight.jp/img/ceo-ogp.jpg', url: 'https://biglight.jp/about/message/', worksFor: { '@id': 'https://biglight.jp/#org' } };
// og:image riêng từng trang (mặc định /img/ogp.jpg 1200×630). Ảnh giám đốc CHỈ ở trang tiếng Nhật /about/message/.
const OG_IMG = { 'about/message/': ['/img/ceo-ogp.jpg', 1092, 1200] };
const WEBSITE = { '@type': 'WebSite', '@id': 'https://biglight.jp/#website', url: 'https://biglight.jp/', name: 'BIGLIGHT株式会社', alternateName: ['BIGLIGHT', 'ビッグライト', 'ビッグライト株式会社'], inLanguage: 'ja', publisher: { '@id': 'https://biglight.jp/#org' } };

// tên hiển thị cho breadcrumb theo đoạn URL
const CRUMB = {
  about: '私たちについて', message: '代表メッセージ', company: '会社概要', profile: '会社案内', sdgs: 'SDGsへの取り組み', strength: '選ばれる理由',
  service: '事業内容', 'tokutei-ginou': '特定技能 採用支援', engineer: '技人国 人材紹介', field: '対応分野',
  kogyo: '工業製品製造業', kensetsu: '建設業', inshoku: '飲食料品製造業', gaishoku: '外食業', unso: '自動車運送業', soko: '物流倉庫', logistics: '物流人材（運送・倉庫）', check: '受入れ診断',
  product: 'アプリ', news: 'お知らせ', recruit: '採用情報', contact: 'お問い合わせ', download: '資料ダウンロード', case: '導入事例',
};


// Tiêu đề + mô tả cho Google (mô tả 80〜120 ký tự, có từ khoá 特定技能・技人国・名古屋・登録支援機関)
const OG_HOME = {
  title: 'BIGLIGHT（ビッグライト）株式会社',
  desc: '設立5年目のスタートアップ企業。BIGLIGHT株式会社は、日本で働く多国籍の人材を支え、日本企業へのご紹介から入社後の定着までを一貫してサポートする人材サービス会社です。',
};
const META = {
  '': ['BIGLIGHT株式会社｜特定技能・技人国の外国人材紹介・登録支援機関【名古屋】', 'BIGLIGHT株式会社は、特定技能・技人国の外国人材を採用から定着までワンストップで支援する名古屋の登録支援機関です。完全成功報酬。製造・建設・食品・外食分野の採用に強みがあり、自動車運送業（トラックドライバー）にも対応します。'],
  'about/': ['私たちについて｜BIGLIGHT株式会社', 'BIGLIGHTのミッション・ビジョン・バリュー。「日本の成長を、もっとグローバルに。」をミッションに、名古屋から外国人材と日本企業をつなぐ理念と、全員が大切にする5つの価値観 F.I.R.S.T. をご紹介します。'],
  'about/message/': ['代表メッセージ｜BIGLIGHT株式会社', '代表取締役 グエン・タン・トゥンからのご挨拶。ベトナム出身の代表が、外国人材と日本企業の架け橋として、採用前のご相談から入社後の定着まで伴走するBIGLIGHTの想いをお伝えします。'],
  'about/company/': ['会社概要｜BIGLIGHT株式会社', 'BIGLIGHT株式会社の会社概要と沿革。愛知県名古屋市北区の有料職業紹介事業者（23-ユ-302414）・登録支援機関（21登-006596）です。法人番号 1180001147458。'],
  'about/profile/': ['会社案内｜BIGLIGHT株式会社（特定技能・技人国の外国人材紹介）', 'BIGLIGHT株式会社の会社案内（A4横・17ページ、PDFあり）。会社概要・沿革、ミッション、特定技能・技人国のサービス、支援の体制、アプリ、数字、導入事例、ご相談の流れ、対応分野、よくあるご質問をまとめています。'],
  'about/sdgs/': ['SDGsへの取り組み｜BIGLIGHT株式会社', '外国人材と企業をつなぐ事業を通じて、働きがいと経済成長、不平等の是正、デジタル化による環境負荷の低減に取り組む、BIGLIGHT株式会社のSDGsへの取り組みをご紹介します。'],
  'about/strength/': ['選ばれる理由・実績｜BIGLIGHT株式会社', '高精度マッチング、完全成功報酬、採用から定着まで自社で一貫対応。人材紹介実績600名以上・取引企業80社以上（2026年12月時点）、運営コミュニティのメンバー数は合計50万人以上。BIGLIGHTが選ばれる3つの理由です。'],
  'service/': ['事業内容｜BIGLIGHT株式会社', '特定技能・技人国の外国人材紹介。名古屋の登録支援機関BIGLIGHTの事業内容として、特定技能外国人の採用支援と、技術・人文知識・国際業務（技人国）の人材紹介を、完全成功報酬でご提供します。'],
  'service/tokutei-ginou/': ['特定技能｜BIGLIGHT株式会社', '特定技能の採用支援・登録支援機関（名古屋）。1号・2号の違いや技能実習・育成就労との制度比較から、採用、在留資格の手続き、義務的支援10項目の代行まで、BIGLIGHTが一貫してご支援します。'],
  'service/field/unso/': ['自動車運送業（トラックドライバー）の特定技能採用｜BIGLIGHT株式会社（名古屋）', '特定技能「自動車運送業」でトラックドライバーを採用。評価試験・日本語の要件、外免切替と「特定活動」の期間、協議会・働きやすい職場認証などの受入れ要件から乗務開始まで、名古屋の登録支援機関BIGLIGHTが解説・支援します。'],
  'service/field/soko/': ['物流倉庫（倉庫スタッフ）の特定技能採用｜BIGLIGHT株式会社（名古屋）', '2026年1月に特定技能の対象となった「物流倉庫」分野。対象業務、受入れ企業の3つの類型（倉庫業者・倉庫作業会社・貨物自動車運送事業者）、倉庫管理システムや協議会などの要件、試験と受入れ開始の見込みを、名古屋の登録支援機関BIGLIGHTが出典つきで解説します。'],
  'logistics/': ['物流人材（自動車運送業・物流倉庫）の特定技能採用｜BIGLIGHT株式会社', 'トラックドライバーと倉庫スタッフを特定技能で採用するための制度比較。受入れ見込数・日本語要件・試験・協議会の状況を国の公表資料から確認日つきでまとめ、受入れ企業の条件チェックリストと受入れ診断をご用意しています。'],
  'logistics/check/': ['受入れ可能か診断｜特定技能のドライバー・倉庫スタッフ｜BIGLIGHT株式会社', '8つの質問に答えるだけで、特定技能の自動車運送業・物流倉庫分野で外国人材を受け入れられるかを診断。直接雇用、認証、倉庫管理システム、協議会など会社側の条件を確認し、結果からそのまま無料相談できます。'],
  'service/engineer/': ['技人国（技術・人文知識・国際業務）の人材紹介｜BIGLIGHT株式会社', '技術・人文知識・国際業務（技人国）ビザの要件・在留期間・特定技能との違いを解説。エンジニア、機械設計、通訳・翻訳、貿易事務などの専門人材を完全成功報酬でご紹介します。'],
  'case/': ['導入事例｜BIGLIGHT株式会社', '特定技能の採用・定着支援の事例。愛知県の溶接・鉄骨加工会社、東京都の内装仕上げ工事会社など、特定技能外国人の採用から定着までをBIGLIGHTがご支援した企業様の事例と、ご担当者様の声をご紹介します。'],
  'product/': ['アプリ（BIGLIGHT ポータル・アカデミー・JOB）｜BIGLIGHT株式会社', '企業と外国人材の手続き・連絡をひとつにまとめる「BIGLIGHT ポータル」、特定技能試験対策の「アカデミー」、特定技能専門の求人サイト「JOB」。App Store・Google Playで配信中です。'],
  'news/': ['お知らせ・HR Magazine｜外国人採用コラム｜BIGLIGHT株式会社', 'BIGLIGHTからのお知らせと、特定技能・外国人採用に役立つHR Magazine。制度改正の最新情報、分野別の採用ノウハウ、定着支援の実務をわかりやすく解説します。'],
  'recruit/': ['採用情報｜BIGLIGHT株式会社', '外国人材と日本企業をつなぐ仕事を、BIGLIGHTで。法人営業・ルート営業・外国人管理支援スタッフを名古屋本社で募集しています。国籍不問、インドネシア・ネパールなど多国籍の方を歓迎。会社文化、先輩の声、募集要項をご紹介します。'],
  'contact/': ['お問い合わせ｜BIGLIGHT株式会社', 'お問い合わせ・無料相談。特定技能・技人国の外国人材採用、登録支援機関への支援委託のご相談はこちら。採用人数や時期が未定でも無料でご相談いただけます。TEL 0120-300-832（通話無料・平日9:00〜18:00）'],
  'terms/': ['サイトご利用にあたって（利用規約）｜BIGLIGHT株式会社', 'BIGLIGHT株式会社のウェブサイトの利用条件です。著作権・商標、掲載情報の免責事項、リンク、禁止事項、Cookie、推奨環境、準拠法・管轄裁判所について定めています。'],
  'antisocial/': ['反社会的勢力に対する基本方針｜BIGLIGHT株式会社', 'BIGLIGHT株式会社は、反社会的勢力との取引を含めた一切の関係を遮断し、不当要求には組織として毅然と対応します。警察・弁護士等と連携し、裏取引や資金提供は一切行いません。'],
  'privacy/': ['プライバシーポリシー（個人情報保護方針）｜BIGLIGHT株式会社', 'BIGLIGHT株式会社の個人情報保護方針です。お問い合わせ・資料請求・採用応募・サービス提供で取得する個人情報の利用目的、第三者提供、安全管理、開示請求の窓口について定めています。'],
};
// Trang chính dùng tiêu đề ngắn ở 8 tiếng (đường dẫn sau /<lang>/)
const SHORT = new Set(['about/', 'about/message/', 'about/company/', 'service/', 'service/tokutei-ginou/', 'recruit/', 'contact/', 'case/']);
// Google しごと検索（JobPosting）
const JOBS = {
};
// Trang không công khai trên Google / sitemap (chỉ vào bằng nút trong trang): 会社案内 (CEO 2026-10-30), 特定技能ガイド (2026-11-01)
// 2026-12-31 title / description của bản 8 tiếng vừa khung kết quả tìm kiếm
function fitTitle(t) {
  if (t.length <= 60) return t;
  const m = t.match(/^(.+?)[:：៖] .+ \| (BIGLIGHT Co\., Ltd\.)$/); if (m) t = `${m[1]} | ${m[2]}`;   // "Careers: <khẩu hiệu> | …" → "Careers | …"
  if (t.length > 60) t = t.replace('BIGLIGHT Co., Ltd.', 'BIGLIGHT');
  if (t.length > 60) t = t.replace(/\s*[(（][^()（）]*[)）]\s*$/, '');
  return t;
}
function fitDesc(d, max = 160, min = 70) {
  if (d.length <= max) return d;
  const ss = d.split(/(?<=[.!?。။।។])\s+/);
  const take = (from) => { let o = ''; for (const x of ss.slice(from)) { if (o && o.length + 1 + x.length > max) break; o = (o + ' ' + x).trim(); } return o; };
  for (const from of [0, 1]) { const o = take(from); if (o.length >= min && o.length <= max) return o; }
  const whole = [take(0), take(1)].filter((o) => o.length >= 40 && o.length <= max).sort((x, y) => y.length - x.length)[0]; if (whole) return whole;   // câu trọn vẹn hơn là cắt giữa câu
  const two = ss.slice(0, 2).join(' '); const cut = two.slice(0, max - 1); const i = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf('၊'), cut.lastIndexOf('、'), cut.lastIndexOf('; '));
  return (i > min ? cut.slice(0, i) : cut.slice(0, cut.lastIndexOf(' ') > min ? cut.lastIndexOf(' ') : cut.length)) + '…';
}
const NOINDEX = new Set(['about/profile/', 'guide/tokutei-ginou/', 'guide/preparation/', 'guide/logistics/', ...['kensetsu', 'kogyo', 'inshoku', 'gaishoku', 'unso', 'soko'].map(f => `guide/field/${f}/`)]);
// Nút chọn tiếng: header (máy tính), menu điện thoại, chân trang. Chỉ tiếng đã duyệt (live) + tiếng của chính trang.
const GLOBE = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.6 2.7 3.9 5.8 3.9 9.2s-1.3 6.5-3.9 9.2M12 2.8C9.4 5.5 8.1 8.6 8.1 12s1.3 6.5 3.9 9.2"/></svg>';
function langSwitch(dir, lang) {
  const list = I18N.ORDER.filter((l) => I18N.isLive(l) || l === lang);
  const items = list.map((l) => `<a href="${I18N.hrefFor(dir, l)}" hreflang="${l}" lang="${l}"${l === lang ? ' class="on" aria-current="page"' : ''}>${I18N.LANGS[l].name}</a>`).join('');
  const cur = I18N.LANGS[lang];
  return {
    hd: `<div class="dd lsw"><button type="button" class="lsw-b" aria-haspopup="true" aria-expanded="false" aria-label="Language / 言語: ${cur.name}">${GLOBE}<span>${cur.short}</span></button><div class="menu"><div>${items}</div></div></div>`,
    m: `<div class="mlsw"><span>${GLOBE}Language / 言語</span><div>${items}</div></div>`,
    f: `<p class="glb lng"><span>Language / 言語</span>${items}</p>`,
  };
}
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// DATED: trang có「最終更新日」(facts.json) → dateModified trong JSON-LD + lastmod trong sitemap
module.exports = function seo(pages, { OUT, SITE, ARTICLES, WEBP = {}, VARIANTS = {}, DATED = {}, HAS_MAG = true }) {
  // 2026-12-12: bài HR Magazine sang 特定技能ノート → /news/ chỉ còn お知らせ
  if (!HAS_MAG) META['news/'] = ['お知らせ｜BIGLIGHT株式会社', 'BIGLIGHT株式会社からのお知らせ（会社の新着情報・プレスリリース）。特定技能・育成就労の制度解説や採用ノウハウの記事は、姉妹サイト「特定技能ノート」に掲載しています。'];
  const webp = (x) => { for (const [a, b] of Object.entries(WEBP)) x = x.split(a).join(b); return x; };
  const ver = {};
  for (const f of ['css/site.css', 'js/site.js']) { const p = path.join(OUT, f); const c = webp(fs.readFileSync(p, 'utf8')); fs.writeFileSync(p, c); ver[f] = require('crypto').createHash('md5').update(c).digest('hex').slice(0, 8); }
  const urls = [];
  // lastmod cho trang cố định (2026-11-29, Bing dựa nhiều vào lastmod): băm phần <main> của trang;
  // giống bản đang chạy (PAGEHASH_PREV = pagehash.json lấy từ VPS lúc deploy) → giữ ngày cũ, khác → hôm nay (JST).
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  let prev = {}; try { prev = JSON.parse(fs.readFileSync(process.env.PAGEHASH_PREV || path.join(__dirname, 'pagehash.prev.json'), 'utf8')); } catch (e) {}
  const hashes = {};
  const pageDate = (dir, html) => {
    const m = html.match(/<main[\s\S]*<\/main>/); const body = (m ? m[0] : html).replace(/\?v=[0-9a-f]{8}/g, '');
    const h = require('crypto').createHash('sha256').update(body).digest('hex').slice(0, 16);
    const d = prev[dir] && prev[dir].h === h ? prev[dir].d : today;
    hashes[dir] = { h, d }; return d;
  };
  for (const [f, raw] of Object.entries(pages)) {
    let html = raw;
    if (f === '404.html' || f === 'optout/index.html') { html = webp(html).replace('<!--SEO-->', '<meta name="robots" content="noindex">' + (f === '404.html' ? '' : '<link rel="canonical" href="' + SITE + '/' + f.replace(/index\.html$/, '') + '">')).replace('__CSSV__', ver['css/site.css']).replace('__JSV__', ver['js/site.js']).replace(/<!--[\s\S]*?-->/g, ''); fs.writeFileSync(path.join(OUT, f), html); continue; }
    const dir = f.replace(/index\.html$/, '');
    const url = SITE + '/' + dir;
    const lang = I18N.langOf(dir), L = I18N.LANGS[lang], ja = lang === 'ja';
    const moved = I18N.MOVED[dir];
    // 2026-12-31 /<lang>/news/ (8 tiếng): danh sách chỉ dẫn tới bài tiếng Nhật, rất ít chữ → noindex, không vào sitemap, không hreflang. Bản tiếng Nhật giữ nguyên.
    const thinNews = /^news\/$/.test(dir.slice(I18N.ROOT[lang].length));
    // 2027-01-01 管理画面で「Noindex」に した お知らせ（news.json の noidx）→ noindex・sitemap と RSS から 外す
    const artNoidx = !!((ARTICLES[(dir.match(/^news\/([^/]+)\/$/) || [])[1]] || {}).noidx);
    const noindex = NOINDEX.has(dir) || !I18N.isLive(lang) || !!moved || (lang !== 'ja' && thinNews) || artNoidx;
    let alts = thinNews ? [] : I18N.alternates(dir).filter((a) => pages[a.dir + 'index.html']);   // chỉ trang thật sự có
    if (alts.filter((a) => a.l !== 'x-default').length < 2) alts = [];
    let title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || 'BIGLIGHT株式会社';
    let desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    if (ja && META[dir]) [title, desc] = META[dir];
    // 2026-12-10 tiêu đề ngắn cho các trang chính 8 tiếng: "<tên trang = H1> | BIGLIGHT Co., Ltd."; phần giải thích bỏ ra → đầu description
    const base = dir.slice(I18N.ROOT[lang].length);
    if (!ja && SHORT.has(base)) {
      const h1 = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '');
      const mm = title.match(/^(.*?)\s*\|\s*(BIGLIGHT Co\., Ltd\.)\s*(?:\((.*)\))?\s*$/);
      if (h1 && mm) {
        const head = mm[1].trim();
        const sep = head.startsWith(h1) && head.slice(h1.length).match(/^\s*[:：៖\-–—]\s*/);
        const expl = head === h1 ? '' : sep ? head.slice(h1.length + sep[0].length).trim() : head;
        let add = [expl, mm[3]].filter(Boolean).filter((x) => !desc.includes(x)).join(' · ');
        add = add.charAt(0).toUpperCase() + add.slice(1);
        title = `${h1} | ${mm[2]}`;
        if (add) desc = `${add}. ${desc}`;
      }
    }
    else if (desc.length < 70) { const lead = (html.match(/<p class="lead16">([\s\S]*?)<\/p>/) || [])[1]; if (lead) { const d = strip(lead); desc = d.length > 120 ? d.slice(0, 118) + '…' : d; } }
    // 2026-12-31 8 tiếng: title ≤ 60, description ≤ 160 (Google cắt ngang nếu dài hơn). Cắt theo câu có sẵn, không viết lại câu chữ.
    if (!ja) { title = fitTitle(title); desc = fitDesc(desc); }
    html = html.replace(/<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>').replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(desc) + '">');
    const slug = (dir.match(/^news\/([^/]+)\/$/) || [])[1];
    const art = slug && ARTICLES[slug];
    const ogX = ja && OG_IMG[dir];
    const ogImg = art ? (/^https?:\/\//.test(art.img) ? art.img : `${SITE}/img/${art.img}`) : ogX ? SITE + ogX[0] : `${SITE}/img/ogp.jpg`;
    const [ogW, ogH] = ogX ? [ogX[1], ogX[2]] : [1200, 630];
    // Link Preview (LINE / Slack / Facebook…): trang chủ dùng kiểu Guidable — tên công ty + câu giới thiệu
    const [ogT, ogD] = dir === '' ? [OG_HOME.title, OG_HOME.desc] : [title, desc];
    { const sw = langSwitch(dir, lang); html = html.replace('<!--LSW-->', sw.hd).replace('<!--LSWM-->', sw.m).replace('<!--LSWF-->', sw.f); }

    html = html.replace(/<!--(?!SEO)[\s\S]*?-->/g, '').replace(/(<script>[^<]*?)\/\*[\s\S]*?\*\//g, '$1');
    html = webp(html).replace('__CSSV__', ver['css/site.css']).replace('__JSV__', ver['js/site.js']);
    // link ngoài → tab mới
    html = html.replace(/<a ([^>]*?)href="(https?:\/\/(?!(?:new\.)?biglight\.jp)[^"]+)"(?![^>]*target=)/g, '<a $1href="$2" target="_blank" rel="noopener"');
    // 1) URL sạch: ".../index.html" → ".../"
    // 2026-12-26 SEO 監査: ?t=job の ような 問い合わせ 付き の リンク（index.html?t=…）が 残って 301 を 1 回 通って いた
    html = html.replace(/(href=")([^"#?]*?)index\.html([?#][^"]*)?"/g, (m, a, p, h) => `${a}${p || './'}${h || ''}"`);

    // 2) JSON-LD
    const graph = [ORG, WEBSITE];
    const segs = dir.split('/').filter(Boolean);
    const page = { '@type': art ? 'Article' : 'WebPage', '@id': url + '#page', url, name: title, description: desc, inLanguage: lang, isPartOf: { '@id': 'https://biglight.jp/#website' }, publisher: { '@id': 'https://biglight.jp/#org' } };
    if (!art && DATED[dir]) Object.assign(page, { dateModified: DATED[dir], datePublished: '2026-11-03' });
    if (art) Object.assign(page, { headline: art.title, image: ogImg, datePublished: art.date.replace(/\./g, '-'), dateModified: (art.mod > art.date ? art.mod : art.date).replace(/\./g, '-'), author: { '@type': 'Organization', name: 'BIGLIGHT編集部' }, mainEntityOfPage: url });
    graph.push(page);
    if (!ja && segs.length > 1) {
      graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' + I18N.ROOT[lang] }, { '@type': 'ListItem', position: 2, name: title.split(/[｜|]/)[0].trim(), item: url }] });
    } else if (ja && segs.length) {
      const items = [{ '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE + '/' }];
      let acc = '';
      segs.forEach((s, i) => {
        acc += s + '/';
        if (s === 'field') return; // /service/field/ không có trang riêng
        const name = i === segs.length - 1 ? (art ? art.title : (CRUMB[s] || title.split('｜')[0])) : (CRUMB[s] || s);
        items.push({ '@type': 'ListItem', position: items.length + 1, name, item: SITE + '/' + acc });
      });
      graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
    }
    // FAQ có trên trang → FAQPage
    const qa = [...html.matchAll(/<details><summary><b>Q<\/b><span>([\s\S]*?)<\/span><i><\/i><\/summary><div class="ans"><b>A<\/b><div>([\s\S]*?)<\/div><\/div><\/details>/g)];
    if (qa.length) graph.push({ '@type': 'FAQPage', mainEntity: qa.map(([, q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
    if (JOBS[dir]) graph.push(JOBS[dir]);
    // 2026-12-24 料金の目安（build.cjs の FEE_SHIEN と 同じ 金額）: 登録支援 月額 25,000円／1名
    if (ja && dir === 'service/tokutei-ginou/') graph.push({ '@type': 'Service', '@id': url + '#shien', name: '登録支援（特定技能外国人の支援委託）', serviceType: '登録支援機関による義務的支援', provider: { '@id': 'https://biglight.jp/#org' }, areaServed: { '@type': 'Country', name: 'JP' },
      offers: { '@type': 'Offer', url: url + '#fee', priceCurrency: 'JPY', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: 25000, priceCurrency: 'JPY', valueAddedTaxIncluded: false, unitText: '特定技能外国人1名あたり・月額', billingDuration: 'P1M' } } });
    if (ja && dir === 'about/message/') { graph.push(PERSON); page.about = { '@id': PERSON['@id'] }; page.primaryImageOfPage = { '@type': 'ImageObject', url: PERSON.image, width: 1092, height: 1200 }; }
    const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });

    // 3) thẻ head
    const head = [
      `<link rel="canonical" href="${url}">`,
      ...alts.map((a) => `<link rel="alternate" hreflang="${a.l}" href="${SITE}/${a.dir}">`),
      `<meta property="og:site_name" content="${ja ? 'BIGLIGHT株式会社' : 'BIGLIGHT Co., Ltd.'}">`,
      `<meta property="og:type" content="${art ? 'article' : (dir ? 'website' : 'website')}">`,
      `<meta property="og:title" content="${esc(ogT)}">`,
      `<meta property="og:description" content="${esc(ogD)}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${ogImg}">`,
      `<meta property="og:image:width" content="${ogW}"><meta property="og:image:height" content="${ogH}">`,
      `<meta property="og:locale" content="${L.og}">`,
      ...alts.filter((a) => a.l !== lang && a.l !== 'x-default').map((a) => `<meta property="og:locale:alternate" content="${I18N.LANGS[a.l].og}">`),
      `<meta name="twitter:card" content="summary_large_image">`,
      ...(ja ? [`<link rel="alternate" type="application/rss+xml" title="BIGLIGHT株式会社 お知らせ" href="${SITE}/feed.xml">`] : []),
      ...(ogX ? [`<meta name="twitter:image" content="${ogImg}">`] : []),
      `<meta name="format-detection" content="telephone=no">`,
      `<script type="application/ld+json">${ld.replace(/</g, '\\u003c')}</script>`,
    ].join('\n');
    html = html.replace('<!--SEO-->', (noindex ? '<meta name="robots" content="noindex">\n' : '') + (moved ? `<meta http-equiv="refresh" content="0;url=/${moved}">\n` : '') + head);

    // 4) ảnh ngoài màn hình đầu: lazy-load + decode async (ảnh hero giữ tải ngay)
    const heroEnd = html.indexOf('</section>', html.indexOf('<section class="hero">'));
    html = html.replace(/<img (?![^>]*loading=)/g, (m, off) => (html.indexOf('<section class="hero">') >= 0 && off < heroEnd) ? '<img decoding="async" ' : '<img loading="lazy" decoding="async" ');

    // 5) 2026-12-26 LCP điện thoại (Lighthouse: trang chủ 4.4 s, 分野 3.0 s):
    //    a) hero trang chủ (mọi ngôn ngữ): ảnh họp = fetchpriority="high" + sizes; ảnh 2 slide sau (đang ẩn) = fetchpriority="low" để không tranh băng thông
    //       khung hero rộng 1373px thu theo --hs = min(1, vw/1120) → ảnh hiện rộng 123vw (tối đa 1374px); 2 thiết bị (đo bằng Chrome, có biến dạng 3D): máy tính ≤ 400px, điện thoại ≤ 150px; màn ≤ 860px thì 45vw / 23vw
    //    b) thẻ <img> có sizes=… và có bản nhỏ (VARIANTS, build.cjs) → thêm srcset; không có bản nhỏ → bỏ sizes
    //    c) ảnh fetchpriority="high" đầu tiên → <link rel="preload" as="image"> ngay đầu <head> (trình duyệt thấy ảnh trước khi đọc tới <body>); có srcset thì KHÔNG ghi href — Safari cũ không hiểu imagesrcset sẽ tải thừa ảnh lớn
    const hs = html.indexOf('<section class="hero">');
    if (hs >= 0) {
      const he = html.indexOf('</section>', hs);
      const hero = html.slice(hs, he)
        .replace(/<img ([^>]*?)class="mt"(?: fetchpriority="high")?/g, '<img $1class="mt" fetchpriority="high" sizes="(max-width:1120px) 123vw, 1374px"')
        .replace(/<div class="pf"><img /g, '<div class="pf"><img fetchpriority="low" sizes="(max-width:860px) 23vw, 150px" ')
        .replace(/<div class="sc2"><img /g, '<div class="sc2"><img fetchpriority="low" sizes="(max-width:860px) 45vw, 400px" ');
      html = html.slice(0, hs) + hero + html.slice(he);
    }
    html = html.replace(/<img [^>]*\ssizes="[^"]*"[^>]*>/g, (tag) => {
      const m = tag.match(/\ssrc="([^"]*?)(img\/[^"?]+)"/); const vs = m && VARIANTS[m[2]];
      if (!vs || /\ssrcset=/.test(tag)) return vs ? tag : tag.replace(/\ssizes="[^"]*"/, '');
      return tag.replace(/\ssizes="/, ` srcset="${vs.map(([p, w]) => m[1] + p + ' ' + w + 'w').join(', ')}" sizes="`);
    });
    // 6) 2026-12-28 LCP điện thoại (đo 3.6 s): ảnh 2 slide sau + logo お取引企業 vẫn tải cùng lúc với ảnh họp (nginx không xếp hàng theo fetchpriority) →
    //    giữ chỗ bằng ảnh 1×1 trong, địa chỉ thật ở data-ds / data-dss; đoạn mã cuối trang gắn lại NGAY khi ảnh họp tải xong (chậm nhất 4 giây). width/height giữ nguyên → không giật trang
    //    2027-01-01 logo お取引企業 (~200 KB): thêm điều kiện «dải logo đã tới gần màn hình»
    if (hs >= 0) {
      const PX = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
      const hold = (tag) => /\sdata-ds=/.test(tag) ? tag : tag.replace(/\ssrcset="([^"]*)"/, ' data-dss="$1"').replace(/\ssrc="([^"]*)"/, ` data-ds="$1" src="${PX}"`);
      const he2 = html.indexOf('</section>', hs);
      html = html.slice(0, hs) + html.slice(hs, he2).replace(/<img [^>]*fetchpriority="low"[^>]*>/g, hold) + html.slice(he2);
      html = html.replace(/<img loading="eager" src="[^"]*img\/partners\/[^>]*>/g, hold);
      if (/\sdata-ds="/.test(html)) html = html.replace('</body>', `<script>(function(){var h=document.querySelector('.hero img[fetchpriority="high"]'),d=0;function go(){if(d)return;d=1;function set(q){[].forEach.call(document.querySelectorAll(q),function(i){var s=i.getAttribute('data-dss');if(s)i.srcset=s;i.src=i.getAttribute('data-ds')})}set('.hero img[data-ds]');var p=document.querySelector('.ptn');if(!p||!('IntersectionObserver' in window))return set('.ptn img[data-ds]');var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){o.disconnect();set('.ptn img[data-ds]')}},{rootMargin:'200px 0px'});o.observe(p)}if(!h||(h.complete&&h.naturalWidth))go();else{h.addEventListener('load',go);h.addEventListener('error',go);setTimeout(go,4000)}})()</script>\n</body>`);
    }
    const lcp = html.match(/<img [^>]*fetchpriority="high"[^>]*>/);
    if (lcp) {
      const at = (k) => { const x = lcp[0].match(new RegExp('\\s' + k + '="([^"]*)"')); return x ? x[1] : ''; };
      html = html.replace('<link rel="preconnect" href="https://fonts.googleapis.com">', `<link rel="preload" as="image"${at('srcset') ? ` imagesrcset="${at('srcset')}" imagesizes="${at('sizes')}"` : ` href="${at('src')}"`} fetchpriority="high">\n<link rel="preconnect" href="https://fonts.googleapis.com">`);
    }

    fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true });
    fs.writeFileSync(path.join(OUT, f), html);
    if (!noindex) urls.push({ dir, lang, title, desc, art, alts, loc: url, pri: dir === '' ? '1.0' : (segs.length === 1 ? '0.8' : '0.6'), lastmod: art ? (art.mod > art.date ? art.mod : art.date).replace(/\./g, '-') : (DATED[dir] || pageDate(dir, html)) });
  }

  // 5) sitemap + robots (bản chính thức; bản xem trước bị chặn bằng X-Robots-Tag ở Caddy)
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls.map((u) => `  <url><loc>${u.loc}</loc>${u.alts.map((a) => `<xhtml:link rel="alternate" hreflang="${a.l}" href="${SITE}/${a.dir}"/>`).join('')}${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.pri}</priority></url>`).join('\n') + `\n</urlset>\n`);
  // 6) 2026-12-23 RSS（お知らせ）+ llms.txt（AI 向けの 案内）— どちらも ここで 自動生成。手で 書かない。
  const xe = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rfc = (d) => new Date(d + 'T09:00:00+09:00').toUTCString().replace('GMT', '+0000');
  const feed = urls.filter((u) => u.art).sort((a, b) => (a.lastmod < b.lastmod ? 1 : -1)).slice(0, 30);
  fs.writeFileSync(path.join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>BIGLIGHT株式会社 お知らせ</title>\n<link>${SITE}/news/</link>\n<description>BIGLIGHT株式会社からのお知らせ（会社の新着情報・プレスリリース）</description>\n<language>ja</language>\n<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>\n` +
    (feed.length ? `<lastBuildDate>${rfc(feed[0].lastmod)}</lastBuildDate>\n` : '') +
    feed.map((u) => `<item><title>${xe(u.art.title)}</title><link>${u.loc}</link><guid isPermaLink="true">${u.loc}</guid><pubDate>${rfc(u.art.date.replace(/\./g, '-'))}</pubDate><description>${xe(u.desc)}</description></item>`).join('\n') + `\n</channel>\n</rss>\n`);
  const byDir = Object.fromEntries(urls.filter((u) => u.lang === 'ja').map((u) => [u.dir, u]));
  const li = (dir, label) => (byDir[dir] ? `- [${label || byDir[dir].title.split('｜')[0]}](${byDir[dir].loc}): ${byDir[dir].desc}` : '');
  const sec = (h, rows) => { const r = rows.filter(Boolean); return r.length ? `## ${h}\n\n${r.join('\n')}\n` : ''; };
  const langs = I18N.ORDER.filter((l) => l !== 'ja' && I18N.isLive(l) && urls.some((u) => u.dir === I18N.ROOT[l]));
  fs.writeFileSync(path.join(OUT, 'llms.txt'), [
    `# ${ORG.name}`,
    `> ${ORG.name}（${ORG.alternateName.join('・')}）は、愛知県名古屋市の登録支援機関・有料職業紹介事業者です。特定技能と技術・人文知識・国際業務（技人国）の外国人材を、日本企業へのご紹介から在留資格の手続き、入社後の定着支援まで一貫して支援します。`,
    [`- 所在地: 〒${ORG.address.postalCode} ${ORG.address.addressRegion}${ORG.address.addressLocality}${ORG.address.streetAddress}`,
      `- 設立: ${ORG.foundingDate}`, `- 法人番号: ${ORG.taxID}`, ...ORG.hasCredential.map((c) => `- ${c.name}`),
      `- 代表者: ${ORG.founder.jobTitle} ${ORG.founder.name}`, `- 電話: 052-908-7944（平日 9:00〜18:00）／ 0120-300-832（通話無料）`, `- 公式サイト: ${SITE}/`].join('\n') + '\n',
    sec('会社について', [li('about/company/'), li('about/'), li('about/message/'), li('about/strength/'), li('case/'), li('about/sdgs/')]),
    sec('サービス（受入れ企業向け）', [li('service/'), li('service/tokutei-ginou/'), li('service/engineer/'), li('logistics/'), li('logistics/check/'), li('contact/')]),
    sec('対応分野（特定技能）', Object.keys(byDir).filter((d) => /^service\/field\/[^/]+\/$/.test(d)).map((d) => li(d))),
    sec('外国人材・求職者向け', [
      '- [BIGLIGHT JOB](https://job.biglight.jp/): 特定技能の求人サイト（求人検索・応募・履歴書作成）。アプリあり',
      '- [BIGLIGHT アカデミー](https://academy.biglight.jp/): 特定技能評価試験・日本語の学習サイト。アプリあり',
      li('product/'), li('recruit/'),
      ...langs.map((l) => `- [${I18N.LANGS[l].name}](${SITE}/${I18N.ROOT[l]}): ${I18N.LANGS[l].name} 版の会社・サービス案内`)]),
    sec('関連サイト', ['- [特定技能ノート](https://tokutei.biglight.jp/): 受入れ企業向けに特定技能・育成就労の制度と実務を解説するメディア（BIGLIGHT株式会社 運営）', li('news/')]),
  ].filter(Boolean).join('\n'));
  fs.writeFileSync(path.join(__dirname, 'pagehash.json'), JSON.stringify(hashes, null, 1) + '\n');
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  return urls.length;
};
module.exports.DIRS = Object.keys(META).filter(Boolean);   // thư mục của biglight.jp (tokutei/corplinks.cjs: thêm «/» cuối cho link trong bài)
module.exports.ORG = ORG;   // tokutei/build.cjs dùng chung một nút tổ chức (@id https://biglight.jp/#org)

