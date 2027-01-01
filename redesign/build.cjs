// Sinh bộ HTML tĩnh (prototype) cho biglight.jp theo bố cục Guidable.
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'dist');
const SITE = 'https://biglight.jp'; // URL chính thức (canonical). Bản xem trước new.biglight.jp bị chặn index ở tầng Caddy.
fs.rmSync(OUT, { recursive: true, force: true });
for (const d of ['terms','antisocial','optout','css','js','img','about','about/message','about/company','about/sdgs','service','service/tokutei-ginou','service/engineer','img/field','product','news','recruit','contact']) fs.mkdirSync(path.join(OUT,d),{recursive:true});

// ---------- assets ----------
const copies = {
  'img/logo-mark.png':'img/logo.png','img/wordmark.png':'img/wordmark.png','img/wordmark-s.webp':'img/wordmark-s.webp','img/engineer.jpg':'img/engineer.jpg','img/desk-portal.jpg':'img/desk-portal.jpg','img/news-kokunai.jpg':'img/news-kokunai.jpg','img/news-renewal.jpg':'img/news-renewal.jpg','img/news-nhk-kojima.jpg':'img/news-nhk-kojima.jpg','img/news-nhk-kojima-1.jpg':'img/news-nhk-kojima-1.jpg','img/news-nhk-kojima-2.jpg':'img/news-nhk-kojima-2.jpg','img/news-nhk-kojima-3.jpg':'img/news-nhk-kojima-3.jpg','img/news-nhk-kojima-4.jpg':'img/news-nhk-kojima-4.jpg','img/news-renewal-2026.jpg':'img/news-renewal-2026.jpg','img/news-renewal-2026-vi.jpg':'img/news-renewal-2026-vi.jpg','img/illu-culture-1.svg':'img/illu-culture-1.svg','img/illu-culture-2.svg':'img/illu-culture-2.svg','img/illu-culture-3.svg':'img/illu-culture-3.svg','img/illu-mission.svg':'img/illu-mission.svg','img/illu-vision.svg':'img/illu-vision.svg','img/mark-alpha.png':'img/mark.png','img/icon-portal.png':'img/icon-portal.png','img/icon-academy.png':'img/icon-academy.png','img/icon-job.png':'img/icon-job.png',
  'img/recruit-1.jpg':'img/team.jpg','img/hero-team.jpg':'img/hero-team.jpg','img/ceo-full.jpg':'img/ceo.jpg','img/ceo-ogp.jpg':'img/ceo-ogp.jpg',
  'img/hero-kensetsu.jpg':'img/svc-kensetsu.jpg','img/hero-gaishoku.jpg':'img/svc-gaishoku.jpg','img/hero-inshokuryohin.jpg':'img/svc-seizo.jpg',
  'img/staff-1.jpg':'img/staff-1.jpg','img/staff-2.jpg':'img/staff-2.jpg','img/staff-3.jpg':'img/staff-3.jpg',
  'img/recruit-bg.jpg':'img/field/kogyo.jpg','img/recruit-3.jpg':'img/office-hcm.jpg','img/recruit-2.jpg':'img/office-nagoya.jpg',
  'img/desk-academy.jpg':'img/desk-academy.jpg','img/desk-job2.jpg':'img/desk-job2.jpg','img/shot-portal-916.jpg':'img/shot-portal.jpg','img/shot-academy.jpg':'img/shot-academy.jpg','img/shot-job2.jpg':'img/shot-job2.jpg',
  'badges/apple-ja.svg':'img/badge-appstore.svg','badges/google-ja.png':'img/badge-googleplay.png','badges/google-ja.webp':'img/badge-googleplay.webp',
};
Object.assign(copies,{'img/logo-s.webp':'img/logo-s.webp','img/recruit-movie.jpg':'img/recruit-movie.jpg','video/recruit-shigoto.mp4':'video/recruit-shigoto.mp4','img/rc-grain.webp':'img/rc-grain.webp','img/hero-meeting5.jpg':'img/hero-meeting5.jpg','img/recruit-team.jpg':'img/recruit-team.jpg','img/svc-ssw2.jpg':'img/svc-ssw2.jpg','img/engineer-cad.jpg':'img/engineer-cad.jpg','img/field-kogyo.jpg':'img/field-kogyo.jpg','img/field-kensetsu.jpg':'img/field-kensetsu.jpg','img/field-inshoku.jpg':'img/field-inshoku.jpg','img/field-gaishoku.jpg':'img/field-gaishoku.jpg','img/field-unso.jpg':'img/field-unso.jpg','img/field-soko.jpg':'img/field-soko.jpg','img/case-welding.jpg':'img/case-welding.jpg','img/og-image.jpg':'img/og-image.jpg','img/ogp.jpg':'img/ogp.jpg','img/aichi-sdgs-partners.jpg':'img/aichi-sdgs-partners.jpg','img/qr-contact.svg':'img/qr-contact.svg','favicon.ico':'favicon.ico','apple-touch-icon.png':'apple-touch-icon.png','icon-96.png':'icon-96.png','icon-48.png':'icon-48.png','icon-192.png':'icon-192.png','15fa251cf951639f3da79b4cc4db001c.txt':'15fa251cf951639f3da79b4cc4db001c.txt'});
fs.mkdirSync(path.join(OUT,'img/sdg'),{recursive:true});for(const f of fs.readdirSync(path.join(__dirname,'src/img/sdg')).filter(f=>f.endsWith('.png')))fs.copyFileSync(path.join(__dirname,'src/img/sdg',f),path.join(OUT,'img/sdg',f));
fs.mkdirSync(path.join(OUT,'img/partners'),{recursive:true});for(const f of fs.readdirSync(path.join(__dirname,'src/img/partners')).filter(f=>/\.(png|webp)$/.test(f)))fs.copyFileSync(path.join(__dirname,'src/img/partners',f),path.join(OUT,'img/partners',f));
fs.mkdirSync(path.join(OUT,'img/people'),{recursive:true});for(const f of fs.readdirSync(path.join(__dirname,'src/img/people')).filter(f=>f.endsWith('.webp')))fs.copyFileSync(path.join(__dirname,'src/img/people',f),path.join(OUT,'img/people',f));
{ let out='';const N=34,S=80;const A=t=>330+110*Math.sin(t*Math.PI*1.9+0.2)-210*t, B=t=>330+110*Math.sin(t*Math.PI*1.9+2.9)-210*t+70*Math.sin(t*Math.PI);
  const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));const navy=[11,61,145],blue=[30,111,214],gold=[245,166,35];
  for(let i=0;i<N;i++){const k=i/(N-1);const c=k<.55?mix(navy,blue,k/.55):mix(blue,gold,(k-.55)/.45);let d='';for(let j=0;j<=S;j++){const t=j/S,x=-40+t*1080,y=A(t)+(B(t)-A(t))*k;d+=(j?'L':'M')+x.toFixed(0)+' '+y.toFixed(0);}out+='<path d="'+d+'" stroke="rgb('+c.join(',')+')"/>';}
  fs.writeFileSync(path.join(OUT,'img/bg-wave.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 520" fill="none" stroke-width="1">'+out+'</svg>'); }
// ảnh chụp: dùng bản WebP (src/img/*.webp) nếu có — tên đích đổi .jpg → .webp, tham chiếu được thay ở bước SEO
const WEBP = {};
fs.mkdirSync(path.join(OUT,'video'),{recursive:true});
for (const [s,d] of Object.entries(copies)) {
  const w = s.replace(/\.jpg$/, '.webp');
  if (w !== s && fs.existsSync(path.join(__dirname,'src',w))) { const dw = d.replace(/\.jpg$/, '.webp'); fs.copyFileSync(path.join(__dirname,'src',w), path.join(OUT,dw)); WEBP[d] = dw; }
  else fs.copyFileSync(path.join(__dirname,'src',s), path.join(OUT,d));
}
// 2026-12-26 ảnh đúng cỡ cho điện thoại: src/img/<tên>-w<N>.webp (redesign/tools/img-variants.sh) → chép sang dist theo TÊN ĐÍCH,
// VARIANTS['img/x.webp'] = [['img/x-w800.webp',800],…,['img/x.webp',<rộng gốc>]] — seo.cjs gắn srcset cho thẻ <img> có sizes=…
const IMGSIZE = require('./imgsize.cjs');
const VARIANTS = {};
for (const [s,d] of Object.entries(copies)) {
  if (!/^img\/[^/]+\.(jpg|png|webp)$/.test(s)) continue;
  const vs = IMGSIZE.variants(path.join(__dirname,'src/img'), path.basename(s)); if (!vs.length) continue;
  const fin = WEBP[d] || d, db = d.replace(/\.[a-z]+$/, '');
  VARIANTS[fin] = vs.map(v => { const o = db+'-w'+v.w+'.webp'; fs.copyFileSync(path.join(__dirname,'src/img',v.f), path.join(OUT,o)); return [o, v.w]; }).concat([[fin, IMGSIZE.size(path.join(OUT,fin))[0]]]);
}

// ---------- SNS (chân trang) ----------
// Địa chỉ mạng xã hội. Để trống = nút đó KHÔNG hiện (tránh link chết). X: https://x.com/<tên>, WhatsApp: https://wa.me/<số quốc tế không dấu +>
const SNS = [
  { k:'fb', name:'Facebook',  url:'https://www.facebook.com/biglight0812/' },
  { k:'ig', name:'Instagram', url:'https://www.instagram.com/biglight_0812/' },
  { k:'th', name:'Threads',   url:'https://www.threads.com/@biglight_0812' },
  { k:'x', name:'X',         url:'https://x.com/biglight_jp' },
  { k:'wa', name:'WhatsApp',  url:'https://wa.me/message/SUQMJ5KHTSQVA1' },
];
const SNS_ICON = {
  fb:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#1877F2"/><path fill="#fff" d="M22.2 20.6l.7-4.6h-4.4v-3c0-1.3.6-2.5 2.6-2.5h2V6.6s-1.8-.3-3.6-.3c-3.6 0-6 2.2-6 6.2V16h-4v4.6h4V32a16 16 0 0 0 5 0V20.6z"/></svg>',
  ig:'<svg viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="igg" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><rect width="32" height="32" rx="8" fill="url(#igg)"/><rect x="7" y="7" width="18" height="18" rx="5.5" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="16" cy="16" r="4.4" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="21.4" cy="10.6" r="1.4" fill="#fff"/></svg>',
  th:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#000"/><path fill="#fff" transform="translate(7 7) scale(.75)" d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>',
  x:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#000"/><path fill="#fff" d="M18.2 14.6 25.5 6h-1.7l-6.4 7.4L12.3 6H6.5l7.7 11.2L6.5 26h1.7l6.8-7.8 5.4 7.8h5.8zm-2.4 2.7-.8-1.1L8.9 7.3h2.7l5 7.1.8 1.1 6.5 9.2h-2.7z"/></svg>',
  wa:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#25D366"/><path fill="#fff" d="M16 6.4a9.6 9.6 0 0 0-8.3 14.4L6.4 25.6l4.9-1.3A9.6 9.6 0 1 0 16 6.4zm0 17.5a7.9 7.9 0 0 1-4-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.9 7.9 0 1 1 16 23.9zm4.4-5.9c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z"/></svg>',
};
// Web seminar cho người lao động (repo biglight-vietnam, một mã nguồn hai tên miền) — 2026-10-12
const GLB = [ { lang:'vi', label:'Tiếng Việt', url:'https://vn.biglight.jp/' }, { lang:'id', label:'Bahasa Indonesia', url:'https://id.biglight.jp/' } ];
const glbHtml = () => '<p class="glb"><span>外国人材向けサイト</span>'+GLB.map(g=>`<a href="${g.url}" hreflang="${g.lang}" lang="${g.lang}">${g.label}<i aria-hidden="true">↗</i></a>`).join('')+'</p><p class="glb"><span>受入れ企業向けメディア</span><a href="https://tokutei.biglight.jp/">特定技能ノート<i aria-hidden="true">↗</i></a></p><p class="glb"><span>求職者向け</span><a href="https://job.biglight.jp/">BIGLIGHT JOB<i aria-hidden="true">↗</i></a><a href="https://academy.biglight.jp/">BIGLIGHT アカデミー<i aria-hidden="true">↗</i></a></p>';
const snsHtml = () => '<div class="sns">'+SNS.filter(s=>s.url).map(s=>`<a href="${s.url}" class="sn sn-${s.k}" aria-label="BIGLIGHT公式 ${s.name}">${SNS_ICON[s.k]}<span>${s.name}</span></a>`).join('')+'</div>';

// ---------- CSS ----------
const css = `
/* BIGLIGHT corporate prototype — bố cục theo guidable.co.jp, màu theo BIGLIGHT */
:root{
  --ink:#202020; --ink2:#444; --grey:#737373; --line:#e0e0e0; --bg:#fff;
  --accent:#0b3d91; --accent-d:#072a66; --gold:#f5a623; --gold-l:#ffcb05; --blue:#1e6fd6;
  --loop:rgba(245,166,35,.16);
  --jp:"Noto Sans JP","Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic",Meiryo,sans-serif;
  --en:Roboto,"Noto Sans JP",Arial,sans-serif;
  --wrap:1120px;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--jp);font-size:16px;line-height:2;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
h1,h2,h3,h4,p{margin:0}
.wrap{max-width:var(--wrap);margin:0 auto;padding-inline:40px}
.en{font-family:var(--en);font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.ja-lb{font-size:14px;font-weight:700;letter-spacing:.1em;color:var(--accent);line-height:1.5}
.dots{display:flex;gap:28px;margin-top:22px}
.dots i{width:9px;height:9px;border-radius:50%;display:block}
.dots i:nth-child(1){background:var(--gold-l)}.dots i:nth-child(2){background:var(--gold)}.dots i:nth-child(3){background:var(--blue)}.dots i:nth-child(4){background:var(--accent)}

/* header */
.hd{position:sticky;top:0;z-index:50;background:#fff;height:69px;display:flex;align-items:center;justify-content:space-between;padding:0 40px}
.hd .logo{display:flex;align-items:center;gap:10px}
.hd .logo img{height:44px;width:auto}
.hd .logo img.wm{height:15px}
.ft .logo{display:flex;align-items:center;gap:12px}
.ft .logo img.wm{height:18px;width:auto}
.hd .brand{display:flex;align-items:center;gap:22px}
.sdgs-mark{display:flex;align-items:center;gap:9px;padding-left:22px;border-left:1px solid var(--line);height:34px}
.sdgs-mark .wheel{width:32px;height:32px;flex:none;transition:transform 1.2s cubic-bezier(.2,.6,.2,1)}
.sdgs-mark:hover .wheel{transform:rotate(360deg)}
.sdgs-mark span{font-family:var(--en);font-size:8.5px;font-weight:700;letter-spacing:.12em;line-height:1.25;color:var(--ink2)}
@media (max-width:860px){.hd .brand{gap:14px}.sdgs-mark{padding-left:14px}.sdgs-mark span{display:none}.sdgs-mark .wheel{width:28px;height:28px}}
.hd nav{display:flex;align-items:center;gap:36px}
.hd nav>a,.hd nav .dd>a{font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.1em;padding:6px 0;position:relative;display:inline-flex;align-items:center;gap:8px}
.hd nav>a::after,.hd nav .dd>a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--ink);transform:scaleX(0);transform-origin:left;transition:transform .25s}
.hd nav>a:hover::after,.hd nav .dd>a:hover::after{transform:scaleX(1)}
.hd nav .dd{position:relative}
.hd nav .dd>a .chev{width:10px;height:10px;border-right:2px solid var(--accent);border-bottom:2px solid var(--accent);transform:rotate(45deg) translateY(-3px);display:inline-block}
.hd nav .dd .menu{position:absolute;top:100%;left:50%;transform:translateX(-50%);padding-top:14px;display:none}
.hd nav .dd:hover .menu,.hd nav .dd:focus-within .menu{display:block}
.hd nav .dd .menu div{background:#fff;border:1px solid var(--line);border-radius:10px;padding:20px 24px;display:flex;flex-direction:column;gap:22px;min-width:150px}
.hd nav .dd .menu a{font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.1em;white-space:nowrap}
.hd nav .dd .menu a:hover{color:var(--accent)}
.hd .cta{background:var(--accent);color:#fff;border-radius:19px;padding:10px 22px;font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.1em;line-height:1;margin-left:4px}
.hd .cta:hover{background:var(--accent-d)}
.hd .burger{display:none;border:0;background:none;cursor:pointer;padding:6px 0 0;width:52px;height:52px;flex-direction:column;align-items:center;justify-content:center;gap:7px;-webkit-tap-highlight-color:transparent}
.hd .burger .sq{display:grid;grid-template-columns:repeat(2,auto);gap:7px;transition:gap .35s cubic-bezier(.2,.6,.2,1)}
.hd .burger .sq i{width:7px;height:7px;border-radius:50%;display:block;transition:width .35s cubic-bezier(.2,.6,.2,1),height .35s cubic-bezier(.2,.6,.2,1)}
.hd .burger .sq i:nth-child(1){background:var(--gold-l)}.hd .burger .sq i:nth-child(2){background:var(--gold)}.hd .burger .sq i:nth-child(3){background:var(--blue)}.hd .burger .sq i:nth-child(4){background:var(--accent)}
.hd .burger .mt{font-family:var(--en);font-size:9px;font-weight:700;letter-spacing:.2em;color:var(--ink);line-height:1}
body.menu-open .hd .burger .sq{gap:2px}
body.menu-open .hd .burger .sq i{width:11px;height:11px}
.mnav{position:fixed;inset:0;background:#fff;z-index:49;padding:77px 24px 40px;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .3s,transform .3s,visibility .3s}
body.menu-open .mnav{opacity:1;visibility:visible;transform:none}
body.menu-open{overflow:hidden}
/* メニュー表示中: ヘッダーとメニューを1枚に固定（iPhone でヘッダー部分を引っぱるとページが動き、すき間が出ていた 2026-11-12） */
html.menu-lock,html.menu-lock body{overflow:hidden;overscroll-behavior:none}
html.menu-lock body{position:fixed;left:0;right:0;width:100%}
body.menu-open .hd{position:fixed;left:0;right:0;top:0;touch-action:none}
.mnav .mi,.mnav summary{display:flex;align-items:baseline;gap:14px;padding:22px 4px;border-bottom:1px solid var(--line);cursor:pointer;list-style:none}
.mnav summary::-webkit-details-marker{display:none}
.mnav b{font-family:var(--en);font-size:17px;font-weight:700;letter-spacing:.12em;color:var(--ink)}
.mnav small{font-size:12px;color:var(--grey);font-weight:500}
.mnav summary i{margin-left:auto;align-self:center;width:9px;height:9px;border-right:2px solid var(--accent);border-bottom:2px solid var(--accent);transform:translateY(-3px) rotate(45deg);transition:transform .3s}
.mnav details[open] summary i{transform:translateY(3px) rotate(-135deg)}
.mnav .sub{display:flex;flex-direction:column;padding:6px 0 14px 18px;border-bottom:1px solid var(--line)}
.mnav .sub a{font-family:var(--en);font-size:14px;font-weight:500;letter-spacing:.06em;color:var(--ink2);padding:11px 0}
.mnav .mbtn{display:flex;gap:12px;margin-top:32px}
.mnav .mbtn a{flex:1;text-align:center;font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.1em;border-radius:40px;padding:14px 0}
.mnav .mbtn .dl-btn{border:1.5px solid var(--accent);color:var(--accent)}
.mnav .mbtn .cta{background:var(--gold);color:var(--accent-d)}
.mnav .mtel{margin-top:24px;text-align:center;font-size:12px;color:var(--grey);line-height:1.9}
.mnav .mtel b{font-family:var(--en);font-size:16px;color:var(--ink);letter-spacing:.06em}

/* hero (Guidable式 — 実測: h766 / title 80px lh104 ls8 y203 / lead 20px y451 / dots y531 / scroll x80) */
.hero{position:relative;height:766px;padding:0 80px;overflow:hidden}
.hero .tx{position:absolute;left:80px;top:170px;z-index:2}
.hero h1{font-size:80px;line-height:1.3;letter-spacing:.03em;font-weight:700;color:var(--ink);white-space:nowrap;-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto}
.hero .sub{font-family:var(--en);font-weight:500;letter-spacing:.8px;color:#a5a5a5;-webkit-font-smoothing:auto;font-size:20px;margin-top:40px;text-transform:uppercase}
.hero .dots{margin-top:40px;gap:40px}
.hero .dots i{width:10px;height:10px;animation:none!important}
/* khung ảnh: cao 766 + nghiêng 263 như Guidable; 10-12 CEO cho nới ngang: 3 dải lộ 370 (inner 1373 = bề ngang ảnh). JS đặt --hx = max(sát chữ, ảnh chạm mép phải màn), --dx giữ slide thiết bị đúng chỗ Guidable */
.hero .vis{position:absolute;left:var(--hx,calc(100% - 990px * var(--gs,1)));top:0;width:1373px;height:766px;z-index:1;transform:scale(var(--gs,1));transform-origin:0 0}
.hero .sl{position:absolute;inset:0}
.hero .strip{position:absolute;top:0;margin:0;width:633px;height:766px;overflow:hidden;clip-path:polygon(263px 0,634.5px 0,371.5px 100%,0 100%);opacity:0;transform:translateX(30px);transition:opacity 1.3s cubic-bezier(.2,.6,.2,1),transform 1.3s cubic-bezier(.2,.6,.2,1)}
.hero .strip:nth-child(1){left:0}.hero .strip:nth-child(2){left:370px;transition-delay:.15s}.hero .strip:nth-child(3){left:740px;transition-delay:.3s}
.hero .sl.on .strip{opacity:1;transform:none}
.hero .sl.out .strip{opacity:0;transform:translateX(-30px);transition-duration:1.2s;transition-timing-function:cubic-bezier(.4,0,.6,1)}
.hero .sl.out .strip:nth-child(1){transition-delay:0s}.hero .sl.out .strip:nth-child(2){transition-delay:.12s}.hero .sl.out .strip:nth-child(3){transition-delay:.24s}
.hero .strip .inner{position:absolute;top:0;left:0;width:1373px;height:766px}
.hero .strip:nth-child(2) .inner{left:-370px}.hero .strip:nth-child(3) .inner{left:-740px}
.hero .inner img.full{width:100%;height:100%;object-fit:cover;display:block}
/* ảnh họp: ảnh gốc cỡ theo chiều cao khung, trọng tâm chị trình bày + anh kính; chấp nhận mất phần hai bên (CEO 10-12) */
.hero .inner img.mt{position:absolute;left:0;top:0;width:1374px;max-width:none;height:766px;display:block}
.hero .inner.devs{background:transparent}
/* slide thiết bị kiểu Guidable (10-12): điện thoại và laptop TÁCH RỜI. Vị trí = 4 góc đo trên ảnh mv_img_3 của Guidable, quy về khung 929×766:
 laptop màn [409,345][699,278][692,575][409,567], điện thoại [180,262][277,250][337,452][250,492] → matrix3d (scratchpad gd/homo.cjs) */
.hero .hd2{position:absolute;left:var(--dx,174px);top:0;width:929px;height:766px}
.hero .hd2 .ph2{position:absolute;left:0;top:0;width:120px;height:250px;transform-origin:0 0;transform:matrix3d(1.13608107,0.19580121,0,0.0011832,0.29702213,0.95349955,0,0.00006809,0,0,1,0,180,262,0,1)}
.hero .hd2 .pf{width:100%;height:100%;box-sizing:border-box;border-radius:20px;border:5px solid #16181d;box-shadow:0 0 0 2px #c3c7ce,-5px 4px 0 1px #9aa0a8;overflow:hidden;background:#000}
.hero .hd2 img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;border-radius:0}
/* MacBook: nắp nhôm bạc mỏng + viền đen mảnh + cằm đen; cạnh nắp bên phải lộ nhôm */
.hero .hd2 .lp2{position:absolute;left:0;top:0;width:320px;height:200px;transform-origin:0 0;transform:matrix3d(0.35355303,-0.42918867,0,-0.0007907,0.03778437,1.16238078,0,0.00009238,0,0,1,0,409,345,0,1)}
.hero .hd2 .sc2{position:relative;width:100%;height:100%;box-sizing:border-box;border:3px solid #0b0b0c;border-bottom-width:9px;border-radius:7px 7px 1px 1px;overflow:hidden;background:#000;
 box-shadow:0 0 0 1.5px #c2c6cc,1.5px 0 0 1.5px #b9bec5,3px .5px 0 1.5px #aeb3ba,4.5px 1px 0 1.5px #9da2aa}
.hero .hd2 .sc2 img{object-position:top left}
/* đế: thanh nhôm nhìn ngang, rãnh mở nắp, cổng bên phải */
.hero .hd2 .bs2{position:absolute;left:210px;top:574px;width:484px;height:19px;border-radius:3px 9px 9px 7px/3px 9px 10px 8px;
 background:linear-gradient(#f4f5f7 0,#dcdfe3 22%,#c3c7cd 55%,#a9aeb5 82%,#8d929a 100%)}
.hero .hd2 .bs2 .sh{position:absolute;left:2%;right:0;top:100%;height:16px;margin-top:-4px;background:radial-gradient(50% 60% at 55% 30%,rgba(0,0,0,.16),rgba(0,0,0,0));filter:blur(2px)}
.hero .hd2 .bs2 .nt{position:absolute;left:84px;width:78px;top:0;height:8px;border-radius:0 0 7px 7px;background:linear-gradient(#bfc3c9,#d9dce0 70%,#e9ebee);box-shadow:inset 0 1px 1px rgba(0,0,0,.18)}
.hero .hd2 .bs2 .ud{position:absolute;left:199px;right:0;top:0;bottom:0;border-radius:0 9px 9px 0;background:linear-gradient(#e9ebee 0,#d3d6db 30%,#bfc3c9 60%,#a3a8b0 100%);box-shadow:-1px 0 0 rgba(255,255,255,.35)}
.hero .hd2 .bs2 .pt{position:absolute;right:16px;top:6px;display:flex;gap:6px;align-items:center}
.hero .hd2 .bs2 .pt b{display:block;height:4px;width:11px;border-radius:3px;background:#2a2c31;box-shadow:inset 0 1px 1px #000,0 1px 0 rgba(255,255,255,.5)}
.hero .hd2 .bs2 .pt b:first-child{width:4px;border-radius:50%}
.hero .inner.devs .dev{position:absolute;left:110px;top:150px;width:600px;aspect-ratio:auto;height:480px;perspective:1400px}
.hero .inner.devs .dev .lap{right:20px;top:110px;width:400px;transform:rotateY(-22deg) rotateX(6deg) rotateZ(1.5deg);transform-origin:50% 60%;transform-style:preserve-3d}
.hero .inner.devs .dev .iph{left:120px;top:20px;bottom:auto;width:118px;z-index:2;transform:rotate(-14deg) rotateY(16deg);transform-origin:50% 50%;box-shadow:none}
.hero .inner.devs .dev .iph{box-shadow:0 30px 50px rgba(0,0,0,.25)}
.hero .scrl{position:absolute;left:80px;top:686px;width:1px;height:80px;background:var(--ink);z-index:2}
.hero .scrl::after{content:"";position:absolute;left:-3px;top:0;width:7px;height:7px;border-radius:50%;background:var(--ink);animation:scrl 2s ease-in-out infinite}
@keyframes scrl{0%{transform:translateY(0);opacity:1}100%{transform:translateY(74px);opacity:0}}
/* opening overlay: 4 chấm bay rồi xếp hàng */
.opening{position:fixed;inset:0;background:#fff;z-index:100;display:flex;align-items:center;justify-content:center}
.opening i{position:absolute;width:10px;height:10px;border-radius:50%;left:50%;top:50%;margin:-5px 0 0 -5px}
.opening i:nth-child(1){background:var(--gold-l);animation:op1 2s linear forwards}
.opening i:nth-child(2){background:var(--gold);animation:op2 2s linear forwards}
.opening i:nth-child(3){background:var(--blue);animation:op3 2s linear forwards}
.opening i:nth-child(4){background:var(--accent);animation:op4 2s linear forwards}
@keyframes op1{0.00%{transform:translate(-45px,0.0px)}6.25%{transform:translate(-45px,22.6px)}12.50%{transform:translate(-45px,31.6px)}18.75%{transform:translate(-45px,22.0px)}25.00%{transform:translate(-45px,0.0px)}31.25%{transform:translate(-45px,-20.5px)}37.50%{transform:translate(-45px,-27.6px)}43.75%{transform:translate(-45px,-18.3px)}50.00%{transform:translate(-45px,-0.0px)}56.25%{transform:translate(-45px,15.1px)}62.50%{transform:translate(-45px,18.5px)}68.75%{transform:translate(-45px,10.8px)}75.00%{transform:translate(-45px,0.0px)}81.25%{transform:translate(-45px,-5.6px)}87.50%{transform:translate(-45px,-3.7px)}93.75%{transform:translate(-45px,0.0px)}100.00%{transform:translate(-45px,0.0px)}}
@keyframes op2{0.00%{transform:translate(-15px,32.0px)}6.25%{transform:translate(-15px,22.6px)}12.50%{transform:translate(-15px,0.0px)}18.75%{transform:translate(-15px,-22.0px)}25.00%{transform:translate(-15px,-30.2px)}31.25%{transform:translate(-15px,-20.5px)}37.50%{transform:translate(-15px,-0.0px)}43.75%{transform:translate(-15px,18.3px)}50.00%{transform:translate(-15px,23.7px)}56.25%{transform:translate(-15px,15.1px)}62.50%{transform:translate(-15px,0.0px)}68.75%{transform:translate(-15px,-10.8px)}75.00%{transform:translate(-15px,-11.8px)}81.25%{transform:translate(-15px,-5.6px)}87.50%{transform:translate(-15px,-0.0px)}93.75%{transform:translate(-15px,0.0px)}100.00%{transform:translate(-15px,0.0px)}}
@keyframes op3{0.00%{transform:translate(15px,0.0px)}6.25%{transform:translate(15px,-22.6px)}12.50%{transform:translate(15px,-31.6px)}18.75%{transform:translate(15px,-22.0px)}25.00%{transform:translate(15px,-0.0px)}31.25%{transform:translate(15px,20.5px)}37.50%{transform:translate(15px,27.6px)}43.75%{transform:translate(15px,18.3px)}50.00%{transform:translate(15px,0.0px)}56.25%{transform:translate(15px,-15.1px)}62.50%{transform:translate(15px,-18.5px)}68.75%{transform:translate(15px,-10.8px)}75.00%{transform:translate(15px,-0.0px)}81.25%{transform:translate(15px,5.6px)}87.50%{transform:translate(15px,3.7px)}93.75%{transform:translate(15px,0.0px)}100.00%{transform:translate(15px,0.0px)}}
@keyframes op4{0.00%{transform:translate(45px,-32.0px)}6.25%{transform:translate(45px,-22.6px)}12.50%{transform:translate(45px,-0.0px)}18.75%{transform:translate(45px,22.0px)}25.00%{transform:translate(45px,30.2px)}31.25%{transform:translate(45px,20.5px)}37.50%{transform:translate(45px,0.0px)}43.75%{transform:translate(45px,-18.3px)}50.00%{transform:translate(45px,-23.7px)}56.25%{transform:translate(45px,-15.1px)}62.50%{transform:translate(45px,-0.0px)}68.75%{transform:translate(45px,10.8px)}75.00%{transform:translate(45px,11.8px)}81.25%{transform:translate(45px,5.6px)}87.50%{transform:translate(45px,0.0px)}93.75%{transform:translate(45px,0.0px)}100.00%{transform:translate(45px,0.0px)}}
html.js .opening{animation:opout .4s 1s ease forwards}
@keyframes opout{to{opacity:0;visibility:hidden}}
html:not(.js) .opening{display:none}
/* mở trang: thứ tự thời gian như Guidable */
html.js.home .hd{opacity:0;animation:pagein 1.2s 2.7s ease forwards}
html.js .hero .ch{display:inline-block;opacity:.02;transform:translateY(31px);animation:chin .75s cubic-bezier(.2,.6,.2,1) forwards}
@keyframes chin{to{opacity:1;transform:none}}
html.js .hero .sub{opacity:0;transform:translateY(15px);animation:leadin .75s 1.9s cubic-bezier(.2,.6,.2,1) forwards}
@keyframes leadin{to{opacity:1;transform:none}}
html.js .hero .dots{opacity:0;animation:pagein .8s 2.25s ease forwards}
html.js .hero .dots i{transform:translateY(14px);animation:dotup 1.1s cubic-bezier(.2,.6,.2,1) 2.25s forwards!important}
html.js .hero .dots i:nth-child(2){animation-delay:2.35s!important}html.js .hero .dots i:nth-child(3){animation-delay:2.45s!important}html.js .hero .dots i:nth-child(4){animation-delay:2.55s!important}
@keyframes dotup{to{transform:none}}
html.js .hero .scrl{opacity:0;animation:pagein 1.2s 2.7s ease forwards}
@media (prefers-reduced-motion:reduce){.opening{display:none}html.js.home .hd,html.js .hero .sub,html.js .hero .dots,html.js .hero .scrl{opacity:1;animation:none;transform:none}html.js .hero .dots i{animation:none!important;transform:none}}

/* thiết bị: MacBook + iPhone */
.dev{position:relative;width:100%;aspect-ratio:16/10}
.dev .lap{position:absolute;right:0;top:0;width:86%}
.dev .scr{border:9px solid #1c1f26;border-bottom-width:14px;border-radius:12px 12px 4px 4px;background:#000;aspect-ratio:16/10;overflow:hidden}
.dev .scr img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;border-radius:0}
.dev .base{height:12px;margin:0 -4%;background:linear-gradient(#e9ecf1,#b5bbc5);border-radius:0 0 14px 14px;box-shadow:0 14px 30px rgba(0,0,0,.14)}
.dev .iph{position:absolute;left:0;bottom:-3%;width:25%}
.iph{aspect-ratio:9/19.5;border:6px solid #1c1f26;border-radius:28px;overflow:hidden;background:#000;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.iph.solo{width:100%}
.iph img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;border-radius:0}
.iph.solo{aspect-ratio:9/16}
.svc .devwrap{width:100%;max-width:560px}
.svc .phwrap{width:190px}

/* message */
.message{padding:200px 0 0;text-align:center}
.message .t{font-family:var(--en);font-size:20px;font-weight:500;letter-spacing:.04em;color:var(--accent);text-transform:lowercase}
.message p{font-size:28px;font-weight:700;letter-spacing:.1em;line-height:1.9;margin-top:40px}
.message .more{margin-top:74px}
.message .t.tag{font-family:var(--jp);font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:none;color:var(--accent)}
.message p .mph{display:inline-block}
.message .t.tag span{margin:0 .5em;color:var(--line);font-weight:400}

/* pill button (c-buttonPrimary) */
.pill{display:inline-flex;align-items:center;gap:22px;border:1px solid var(--ink);border-radius:64px;padding:14px 14px 14px 24px;font-size:16px;font-weight:700;letter-spacing:.06em;line-height:1;background:#fff;transition:background .25s,color .25s}
.pill .circ{width:38px;height:38px;border-radius:50%;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:16px;transition:transform .25s}
.pill:hover{background:var(--ink);color:#fff}
.pill:hover .circ{transform:translateX(4px)}
.pill.center{margin-inline:auto}

/* loop text */
.loop{overflow:hidden;white-space:nowrap;margin-top:-120px;pointer-events:none;position:relative;z-index:-1}
.loop span{display:inline-block;font-family:var(--en);font-weight:500;font-size:150px;letter-spacing:.04em;line-height:300px;color:var(--loop);padding-right:.5em;animation:loop 80s linear infinite;text-transform:none}
@keyframes loop{to{transform:translateX(-100%)}}
@media (prefers-reduced-motion:reduce){.loop span{animation:none}}
/* お取引企業: dải logo chạy ngang dưới đoạn giới thiệu trang chủ (2026-12-11) */
.ptn{margin-top:88px}
.ptn-in{display:flex;align-items:center;max-width:1440px;margin:0 auto;padding-left:clamp(20px,8vw,120px)}
.ptn-lb{flex:none;display:flex;flex-direction:column;gap:6px;padding-right:32px;margin-right:0;border-right:1px solid var(--line);min-height:80px;justify-content:center}
.ptn-lb .en{font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.22em;color:var(--accent)}
.ptn-lb .ja{font-size:13px;font-weight:700;line-height:1.6}
.ptn-vp{flex:1;min-width:0;overflow:hidden;padding-left:48px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 40px,#000 calc(100% - 64px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 40px,#000 calc(100% - 64px),transparent 100%)}
.ptn-tr{display:flex;width:max-content;animation:ptn 72s linear infinite}
.ptn-vp:hover .ptn-tr{animation-play-state:paused}
.ptn-g{display:flex;align-items:center;gap:96px;padding:12px 96px 12px 0;height:120px;box-sizing:border-box}
.ptn-g img{display:block;flex:none;height:var(--h);width:auto;max-width:none}
@keyframes ptn{to{transform:translateX(-50%)}}
@media (max-width:860px){
  .ptn{margin-top:48px}
  .ptn-in{flex-direction:column;align-items:stretch;padding-left:0}
  .ptn-lb{flex-direction:row;align-items:baseline;gap:12px;padding:0 20px 10px;border-right:0;min-height:0}
  .ptn-vp{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%)}
  .ptn-g{gap:56px;padding:8px 56px 8px 0;height:96px}
  .ptn-vp{padding-left:24px}
  .ptn-g img{height:calc(var(--h)*.78)}
  .ptn-tr{animation-duration:55s}
}
@media (prefers-reduced-motion:reduce){
  .ptn-tr{animation:none;width:auto}
  .ptn-g[aria-hidden]{display:none}
  .ptn-vp{-webkit-mask-image:none;mask-image:none;overflow:visible}
  .ptn-g{flex-wrap:wrap;height:auto;row-gap:24px}
}

/* section title block (c-title) */
.sec{padding:180px 0 0}
.sec-head{display:grid;grid-template-columns:360px 1fr;gap:40px;align-items:start}
.sec-head .en{font-size:50px;line-height:65px;letter-spacing:.1em;font-weight:700}
.sec-head .ja-lb{margin-top:8px}
.sec-head .lead{font-size:16px;line-height:2;padding-top:12px}
.sec-head .lead b{display:block;font-size:28px;letter-spacing:.1em;line-height:1.9;margin-bottom:12px}

/* 3-col rows (c-button3col) */
.rows{margin-top:60px;border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:360px 1fr 40px;gap:32px;align-items:center;padding:55px 0;border-bottom:1px solid var(--line);transition:background .25s}
.row:hover{background:#fafafa}
.row .nm{font-size:26px;font-weight:700;letter-spacing:.06em;line-height:1.4}
.row .nm small{display:block;font-family:var(--en);font-size:12px;letter-spacing:.14em;color:var(--grey);margin-top:6px}
.row .ds{font-size:16px;line-height:2}
.circ40{width:40px;height:40px;border-radius:50%;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:16px;flex:none;position:relative}
.circ40 i{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--gold)}
.circ40 i:nth-child(1){top:-6px;right:2px}.circ40 i:nth-child(2){top:2px;right:-8px;background:var(--blue)}.circ40 i:nth-child(3){top:-10px;right:12px;background:var(--gold-l);width:4px;height:4px}
.more-r{text-align:right;margin-top:28px}
.more-r a{font-weight:700;letter-spacing:.06em;display:inline-flex;align-items:center;gap:12px}
.more-r a .ar{color:var(--accent)}

/* product rows */
.prow{display:grid;grid-template-columns:360px 1fr 300px;gap:32px;align-items:center;padding:48px 0;border-bottom:1px solid var(--line)}
.prow .head{display:flex;align-items:center;gap:18px}
.prow .head img{width:64px;height:64px;border-radius:15px;border:1px solid var(--line)}
.prow .nm{font-size:22px;font-weight:700;letter-spacing:.04em;line-height:1.3}
.prow .nm small{display:block;font-family:var(--en);font-size:11px;letter-spacing:.14em;color:var(--grey);margin-top:6px;font-weight:700}
.prow .ds{font-size:16px;line-height:2}
.prow .ds .for{display:block;font-size:13px;font-weight:700;color:var(--accent);letter-spacing:.06em;margin-bottom:4px}
.store{display:flex;gap:18px;align-items:center;justify-content:flex-end}
.prow .badges{flex-direction:row;align-items:flex-start;gap:10px}
.prow .badges .soon em{white-space:nowrap;font-size:10px}
.badges{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.badges img{height:40px;width:auto}
.badges.pb{flex-direction:row;flex-wrap:wrap;align-items:flex-start;gap:6px 14px;margin-top:26px}.badges.pb .soon{display:flex;flex-direction:column;align-items:flex-start}
.badges img.gp{height:54px;margin:-7px 0 -7px -8px}
.badges .soon{display:inline-block}
.badges .soon img{opacity:.35;filter:grayscale(1)}
.badges .soon em{display:block;font-style:normal;font-size:11px;color:#7a4d00;background:#fff3da;padding:1px 6px;margin-top:4px;border-radius:2px;line-height:1.6}
.qr{width:88px;text-align:center;font-family:var(--en);font-size:10px;letter-spacing:0;text-transform:none;color:var(--grey);line-height:1.3;font-weight:500}
.qr canvas{width:88px;height:88px;display:block;border:1px solid var(--line);padding:5px;background:#fff}

/* news list (c-newsListItem) */
.nlist{border-top:1px solid var(--line)}
.nitem{display:grid;grid-template-columns:1fr 40px;gap:24px;align-items:center;padding:24px 0 25px;border-bottom:1px solid var(--line)}
.nitem .tt{font-size:16px;line-height:2}
.nitem .mt{font-family:var(--en);font-weight:500;letter-spacing:.06em;text-transform:none;font-size:12px;color:var(--grey);margin-top:6px}
.nitem .mt b{font-family:var(--jp);font-weight:500;margin-left:14px;padding-left:14px;border-left:1px solid var(--line)}

/* recruit block */
.recruit .sec-head .lead b{font-size:28px}

/* wave band */
.band{position:relative;overflow:hidden;margin-top:160px;padding:200px 0 80px}
.band svg{position:absolute;left:-40px;top:-40px;width:min(1040px,76%);height:auto;pointer-events:none}
.band .wrap{position:relative;display:grid;grid-template-columns:1fr auto;gap:40px;align-items:center}
.band .big{font-family:var(--en);font-size:clamp(40px,6.4vw,92px);font-weight:700;letter-spacing:.02em;line-height:1.08;text-transform:uppercase}
.band .tag{font-size:28px;font-weight:700;letter-spacing:.1em;line-height:1.7;text-align:right}

/* contact box (c-buttonSquare) */
.cbox-wrap{padding:60px 0 0}
.cbox2{display:grid;grid-template-columns:1fr 1fr;gap:20px}.cbox2 .cbox{padding:52px 44px 48px;min-height:190px}
.dcta-wrap{padding:60px 0 0}.dcta{display:grid;grid-template-columns:220px 1fr auto;gap:32px;align-items:center;padding:22px 36px 22px 22px;background:#f3f6fc;border-radius:16px;color:inherit;text-decoration:none;transition:background .25s}
.dcta:hover{background:#eaf1fb}.dcta img{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:4px;background:#fff}
.dcta-k{font-size:12.5px;font-weight:700;letter-spacing:.1em;color:var(--accent)}.dcta b{display:block;font-size:22px;letter-spacing:.04em;margin-top:4px}.dcta p{font-size:14px;color:var(--ink2);margin:6px 0 0;line-height:1.8}
.dcta .circ{width:40px;height:40px;border-radius:50%;background:var(--gold);color:var(--accent-d);display:inline-flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;flex:none}
@media (max-width:860px){.cbox2{grid-template-columns:1fr;gap:12px}.dcta{grid-template-columns:96px 1fr;gap:16px;padding:14px}.dcta .circ{display:none}.dcta b{font-size:17px}.dcta p{font-size:13px}}
.cbox{display:flex;align-items:center;justify-content:space-between;gap:32px;border:1px solid var(--line);border-radius:16px;padding:60px 70px 56px;min-height:218px;background:#fff;transition:background .25s}
.cbox:hover{background:#fcfcfc}
.cbox .en{font-size:50px;line-height:1;letter-spacing:.1em}
.cbox .ja-lb{margin-top:22px}
.ctel{margin-top:18px;font-size:13px;color:var(--grey);text-align:right;letter-spacing:.04em}
.ctel b{font-family:var(--en);font-size:15px;color:var(--ink2);letter-spacing:.06em}
.cbox .circ{width:40px;height:40px;border-radius:50%;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:20px;flex:none}
.cbox .tel{text-align:right;color:var(--ink2);font-size:14px;line-height:1.8}
.cbox .tel b{display:block;font-family:var(--en);font-size:28px;letter-spacing:.04em;color:var(--ink);text-transform:none;font-weight:700}

/* footer */
.ft{margin-top:140px;border-top:1px solid var(--line);padding:100px 0 40px}
.ft .top{display:grid;grid-template-columns:1fr auto auto auto;gap:80px;align-items:start}
.ft .logo img{height:56px;width:auto}
.ft .addr{font-size:13px;color:var(--ink2);line-height:1.9;margin-top:28px}
.ft .col a{display:block;font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.1em;padding:8px 0}
.ft .col .sub a{font-size:12px;color:var(--grey);font-weight:500;letter-spacing:.08em;padding:6px 0}
.ft .col .sub{margin:8px 0 18px}
.ft .cert{font-size:12px;color:var(--ink2);line-height:1.8;max-width:260px}
.ft .cert b{display:block;font-family:var(--en);font-size:13px;letter-spacing:.1em;color:var(--ink);margin-bottom:8px}
.ft .cert .lic{border:1px solid var(--line);border-radius:8px;padding:12px 14px;margin-top:8px}
.ft .bot{border-top:1px solid var(--line);margin-top:100px;padding-top:30px;display:flex;gap:40px;flex-wrap:wrap;font-size:13px;letter-spacing:.06em}
.ft .copy{text-align:center;font-family:var(--en);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:none;margin-top:40px}

/* sub pages */
.ph{padding:80px 0 0}
.ph .en{font-size:50px;line-height:65px}
.tabs{display:flex;gap:24px;margin-top:70px}
@media (min-width:861px) and (max-width:1000px){.tabs{gap:16px}.tabs a{min-width:0;flex:1}}
.tabs a{min-width:150px;gap:16px;white-space:nowrap;display:flex;justify-content:space-between;align-items:center;padding:0 10px 10px 0;border-bottom:1px solid var(--line);font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.1em}
.tabs a .ch{color:var(--accent);font-size:12px}
.tabs a.on{border-bottom-color:var(--accent)}
.blk{padding:200px 0 0}
.blk .lbl,.vscroll .lbl{font-family:var(--en);font-size:20px;font-weight:700;letter-spacing:.06em;color:var(--accent)}
.blk .lbl::before,.vscroll .lbl::before{content:"::";margin-right:10px;letter-spacing:0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;margin-top:40px}
.two>*{min-width:0}
@media (min-width:861px) and (max-width:1000px){.two{grid-template-columns:1fr;gap:24px}}
.two h2{font-size:44px;font-weight:700;letter-spacing:.06em;line-height:1.45;white-space:nowrap}
.two .sub-en{font-family:var(--en);font-weight:500;font-size:13px;letter-spacing:.14em;color:var(--grey);margin-top:22px}
.two .txt{font-size:16px;font-weight:700;line-height:2.2}
.two .txt p+p{margin-top:28px}
.two img{border-radius:8px;width:100%;height:auto}
.vals{display:grid;grid-template-columns:repeat(5,1fr);gap:24px;margin-top:60px}
.vals div{border-top:1px solid var(--ink);padding-top:22px}
.vals b{display:block;font-family:var(--en);font-size:50px;line-height:1;color:var(--accent);font-weight:700}
.vals h3{font-size:16px;font-weight:700;margin-top:18px;letter-spacing:.06em}
.vals h3 small{display:block;font-family:var(--en);font-size:11px;letter-spacing:.14em;color:var(--grey);font-weight:700;margin-top:2px}
.vals p{font-size:14px;line-height:1.9;margin-top:10px;color:var(--ink2)}

.side{display:grid;grid-template-columns:330px 1fr;gap:40px;align-items:start;margin-top:80px}
.wrap.side>.en{font-size:clamp(30px,3vw,42px)}
.wrap.side>.en.long{font-size:clamp(26px,2.3vw,33px);letter-spacing:.06em}
.side>div{min-width:0}
.side .en{font-size:50px;line-height:1.2}
.dl{border-top:1px solid var(--line)}
.dl div{display:grid;grid-template-columns:270px 1fr;gap:24px;padding:32px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:2}
.dl dt{color:var(--grey)}
.dl dd{margin:0}
.msg-ph{border-radius:8px;overflow:hidden;aspect-ratio:1/1;background:#ededed}
.msg-photo{position:relative;top:-6%;width:100%;height:112%;object-fit:cover;object-position:50% 0;display:block;will-change:transform}
.msg-body b{color:var(--accent)}
.msg-body{margin-top:80px;font-size:16px;line-height:2}
.msg-body p+p{margin-top:32px}
.msg-sign{text-align:right;margin-top:56px;font-weight:700}
.msg-sign .sig{display:block;font-family:"Mrs Saint Delafield",cursive;font-weight:400;font-size:54px;line-height:1.15;color:var(--ink);letter-spacing:0;margin-top:4px}
@media (max-width:860px){.msg-sign .sig{font-size:44px}}
.msg-sign small{display:block;font-weight:500;color:var(--grey);font-size:13px;font-family:var(--en);letter-spacing:.1em;text-transform:none}

.svc{padding:100px 0 0}
.svc+.svc{border-top:1px solid var(--line);margin-top:100px}
.svc .num{font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.14em;color:var(--accent)}
.svc .g{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;margin-top:40px}
.svc h2{font-size:36px;font-weight:700;letter-spacing:.06em;line-height:1.4}
.svc h2 small{display:block;font-family:var(--en);font-size:12px;letter-spacing:.16em;color:var(--grey);margin-top:8px;font-weight:700}
.svc .ds{margin-top:24px;font-size:16px;line-height:2}
.svc .acts{display:flex;gap:40px;flex-wrap:wrap;margin-top:34px}
.svc .acts div{font-size:14px;font-weight:700;display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.svc img.photo{border-radius:8px;width:100%;aspect-ratio:3/2;object-fit:cover}
.svc .ic{display:flex;align-items:center;gap:22px}
.svc .ic img{width:96px;height:96px;border-radius:22px;border:1px solid var(--line);aspect-ratio:1}
.svc .ic h2{font-size:30px;white-space:nowrap}
.svc img.shot{width:200px;border-radius:14px;box-shadow:0 20px 50px rgba(11,42,102,.16);aspect-ratio:auto}
.flow{display:grid;grid-template-columns:repeat(5,1fr);gap:24px;margin-top:60px}
.flow div{border-top:1px solid var(--ink);padding-top:20px}
.flow b{font-family:var(--en);font-size:13px;letter-spacing:.14em;color:var(--accent);font-weight:700}
.flow h3{font-size:18px;font-weight:700;margin-top:10px}
.flow p{font-size:14px;color:var(--ink2);line-height:1.9;margin-top:8px}
.lead28{font-size:28px;font-weight:700;letter-spacing:.1em;line-height:1.9;margin-top:60px}
.lead16{font-size:16px;margin-top:24px}
.pv{max-width:860px;padding-top:56px;font-size:15px;line-height:2;color:var(--ink2)}.pv h2{font-size:18px;font-weight:700;color:var(--ink);margin:48px 0 12px;letter-spacing:.04em}.pv ul{padding-left:1.4em;margin:8px 0}.pv li{margin:4px 0}.pv .pv-ext{overflow-x:auto;margin:16px 0 8px;-webkit-overflow-scrolling:touch}.pv .pv-ext table{width:100%;min-width:640px;border-collapse:collapse;font-size:13px;line-height:1.7}.pv .pv-ext th,.pv .pv-ext td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}.pv .pv-ext th{background:#f5f7fa;font-weight:700;color:var(--ink);white-space:nowrap}.pv .pv-ext td:first-child{white-space:nowrap;font-weight:700;color:var(--accent)}
.pv .pv-date{margin-top:48px;font-size:13px;color:var(--grey)}
.lead-end{border-bottom:1px solid var(--line);padding-bottom:60px}

.news-side{display:grid;grid-template-columns:245px 1fr;gap:0;margin-top:0}
@media (min-width:861px){.news-side>div+div,.news-home .sec-head>div+div{margin-right:0}.news-home .sec-head{grid-template-columns:245px 1fr;gap:0}.nitem .tt{font-size:16px}.nitem{padding:30px 0 31px}}
@media (min-width:1201px){.news-side>div+div,.news-home .sec-head>div+div{margin-right:-40px}}
.filters{display:flex;flex-direction:column;gap:12px;margin-top:60px;font-size:14px;font-weight:700;letter-spacing:.06em}
.filters a{color:var(--grey)}.filters a.on{color:var(--accent)}
.pager{display:flex;gap:28px;justify-content:center;margin-top:60px;font-family:var(--en);font-weight:700;font-size:16px;letter-spacing:.06em;color:var(--grey)}
.pager b{color:var(--ink)}.pager .ch{color:var(--accent)}

.ctype{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:64px}
.ctype button{font:inherit;text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:22px 26px;cursor:pointer;color:var(--ink);transition:border-color .2s,background .2s}
.ctype button b{display:block;font-size:17px;font-weight:700;letter-spacing:.06em}
.ctype button small{display:block;font-size:13px;color:var(--grey);margin-top:6px}
.ctype button:hover{border-color:var(--blue)}
.ctype button.on{border-color:var(--accent);background:#f3f6fc;box-shadow:inset 0 0 0 1px var(--accent)}
.ctype+*{margin-top:0}
#p-cf .form,#p-dl .form,#p-cf.form{margin-top:48px}
.form.mtr{display:block;margin-top:48px}
.mtr-h{font-size:18px;font-weight:700;letter-spacing:.04em;margin:0 0 18px}
.mtr-list{display:grid;gap:14px}
.form .mtc{position:relative;font-weight:400;letter-spacing:0;display:grid;grid-template-columns:150px 1fr 26px;gap:24px;align-items:center;padding:14px 22px 14px 14px;border:1px solid #e0e0e0;border-radius:10px;cursor:pointer;background:#fff;transition:border-color .15s,background .15s;margin:0}
.form .mtc:hover{border-color:#0b3d91}
.form .mtc input{position:absolute;opacity:0;width:1px;height:1px;padding:0;border:0}
.mtc:focus-within{outline:2px solid #1e6fd6;outline-offset:2px}
.mtc-im{display:flex;align-items:center;justify-content:center;aspect-ratio:297/210;border:1px solid #e0e0e0;border-radius:4px;overflow:hidden;background:#f5f6f8}
.mtc-im img{width:100%;height:100%;object-fit:cover;display:block}.mtc-im i{font:700 34px/1 Roboto,sans-serif;color:#9a9a9a}
.mtc-tx{display:grid;gap:4px;min-width:0}.mtc-tx b{font-size:18px;letter-spacing:.04em}.mtc-tx span{font-size:14px;color:#444}.mtc-tx small{font-size:12.5px;color:#737373}
.mtc-tx em{font-style:normal;justify-self:start;font-size:12px;font-weight:700;color:#c47d00;background:#fff5e0;border-radius:12px;padding:3px 10px}
.mtc-ck{width:26px;height:26px;border:1.5px solid #bdbdbd;border-radius:6px;display:block;position:relative}
.form .mtc.on{border-color:#0b3d91;background:#eaf1fb}.mtc.on .mtc-ck{background:#0b3d91;border-color:#0b3d91}
.mtc.on .mtc-ck:after{content:"";position:absolute;left:8px;top:3px;width:6px;height:12px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.form .mtc small{color:#737373;margin-left:0;font-weight:400}.mtr-g label{margin-top:18px}
.mtf{display:flex;flex-wrap:wrap;gap:10px;padding:4px 14px 8px}.mtf p{width:100%;margin:0;font-size:14px;font-weight:700;color:#0b3d91}
.form .mtf label{margin:0;font-weight:700;font-size:15px;letter-spacing:0;cursor:pointer}.form .mtf input{position:absolute;opacity:0;width:1px;height:1px;padding:0;border:0}
.mtf span{display:block;padding:9px 16px;border:1px solid #bdbdbd;border-radius:20px;background:#fff}.mtf input:checked+span{background:#0b3d91;border-color:#0b3d91;color:#fff}.mtf input:focus-visible+span{outline:2px solid #1e6fd6;outline-offset:2px}
.bmail-n{display:block;font-size:12px;color:var(--grey);margin-top:2px}
.mtr-form{margin-top:44px}.mtr-sel{font-size:14px;color:#0b3d91;font-weight:700;margin:-8px 0 22px}
.mtr-g{display:grid;grid-template-columns:1fr 1fr;gap:6px 40px}.mtr-g label small.opt{color:#737373}
.form .mtr-done{grid-column:auto;text-align:left}.mtr-links{display:grid;gap:12px;margin-top:22px}
.mtr-lk{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:16px 20px;border:1px solid #e0e0e0;border-radius:10px}.mtr-lk b{flex:1 1 180px;font-size:16px}
.mtr-lk a{font-size:14px;font-weight:700;color:#fff;background:#0b3d91;border-radius:18px;padding:7px 18px;text-decoration:none}.mtr-lk a+a{background:#fff;color:#0b3d91;box-shadow:inset 0 0 0 1px #0b3d91}
@media (max-width:700px){.form .mtc{grid-template-columns:96px 1fr 24px;gap:14px;padding:10px 14px 10px 10px}.mtc-tx b{font-size:16px}.mtc-tx span{font-size:13px}.mtr-g{grid-template-columns:1fr}}
@media (max-width:860px){.ctype{grid-template-columns:1fr 1fr;gap:10px;margin-top:36px}.ctype button{padding:14px 14px;line-height:1.5}.ctype button b{font-size:14px;line-height:1.5}.ctype button small{font-size:11px;line-height:1.5;margin-top:4px}}
.form{display:grid;grid-template-columns:270px 1fr;gap:40px;margin-top:80px}
.form .info{font-size:14px;line-height:2;color:var(--ink2)}
.form .info b{display:block;font-family:var(--en);font-size:28px;color:var(--ink);letter-spacing:.04em;text-transform:none}
/* CONTACT: 新規のお客様向け フリーダイヤル 0120 を主番号に、052 は既存のお取引先向けに小さく（2026-11-06） */
.form .info .tel0120{border:2px solid var(--accent);background:#f3f6fc;border-radius:12px;padding:16px 18px 14px;margin-bottom:18px;line-height:1.5}
.form .info .tel0120 .lb{display:block;font-size:12px;font-weight:700;color:var(--accent);letter-spacing:.04em}
.form .info .tel0120 b{font-size:28px;line-height:1.3;letter-spacing:.02em;margin-top:2px}
.form .info .tel0120 .hr{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:12px;color:var(--ink2)}
.form .info .tel0120 em{font-style:normal;font-size:11px;font-weight:700;color:#fff;background:var(--accent);border-radius:4px;padding:2px 8px;letter-spacing:.06em;white-space:nowrap}
.form .info .tel-sub{margin:16px 0;font-size:12px;color:var(--grey);line-height:1.8}
.form .info .tel-sub b{display:inline;font-size:13px;color:var(--ink2);letter-spacing:.04em}
.form label{display:block;font-size:14px;font-weight:700;letter-spacing:.06em;margin-top:34px}
.form label small{color:var(--accent);margin-left:8px}
.form input,.form textarea,.form select{width:100%;border:0;border-bottom:1px solid var(--ink);padding:12px 0;font:inherit;font-size:16px;background:transparent;border-radius:0;outline:none}
.form textarea{min-height:140px;resize:vertical}
.form .send{margin-top:48px}
.form .note{font-size:12px;color:var(--grey);margin-top:16px}

.sg-h{font-size:15px;font-weight:700;color:var(--accent);letter-spacing:.08em;margin-bottom:10px}
.sg-all{list-style:none;display:flex;flex-wrap:wrap;gap:10px;margin-top:56px;padding:0}
.sg-all img{width:92px;height:92px;display:block}
.sg-pt{display:grid;grid-template-columns:minmax(0,560px) 1fr;gap:48px;align-items:center;margin-top:64px;padding:36px 40px;border:1px solid var(--line);border-radius:16px;background:#fff}
.sg-pt .bn{display:block;transition:opacity .2s}.sg-pt .bn:hover{opacity:.85}
.sg-pt .bn img{display:block;width:100%;height:auto}
.sg-pt small{display:block;font-family:var(--en);font-size:12px;font-weight:700;letter-spacing:.16em;color:var(--gold);margin-bottom:8px}
.sg-pt h3{font-size:20px;font-weight:700;letter-spacing:.06em;line-height:1.5}
.sg-pt p{font-size:14px;line-height:1.9;margin-top:12px}
.sg-pt .lk{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:6px;font-size:14px;font-weight:700;color:var(--accent)}
.sg-pt .lk i{font-style:normal}
.ft .sdgp{display:inline-block;margin:16px 0 0;line-height:0}
.ft .sdgp img{height:44px;width:auto;display:block}
.sg-area{padding:96px 0 0}
.sg-area .wrap>*{border-top:0}
.sg-head{display:grid;grid-template-columns:80px 1fr auto;align-items:end;gap:24px;border-bottom:1px solid var(--ink);padding-bottom:28px}
.sg-head .no{font-family:var(--en);font-size:40px;font-weight:700;color:var(--gold);line-height:1}
.sg-head h2{font-size:22px;font-weight:700;letter-spacing:.08em;line-height:1.3}
.sg-head h2 .en{display:block;font-family:var(--en);font-size:44px;letter-spacing:.06em;margin-bottom:6px}
.sg-goals small{display:block;font-size:12px;font-weight:700;color:var(--grey);letter-spacing:.08em;margin-bottom:10px}
.sg-goals div{display:flex;gap:8px}
.sg-goals img{width:84px;height:84px;display:block}
.sg-body{display:grid;grid-template-columns:1fr 1.25fr;gap:64px;padding-top:40px}
.sg-body h3{font-size:15px;font-weight:700;letter-spacing:.08em;margin-bottom:18px}
.sg-act ol{list-style:none;counter-reset:a;padding:0;margin:0}
.sg-act li{counter-increment:a;position:relative;padding:14px 0 14px 40px;border-bottom:1px solid var(--line);font-size:15px;line-height:1.8}
.sg-act li::before{content:counter(a);position:absolute;left:0;top:14px;width:26px;height:26px;border-radius:50%;background:var(--accent);color:#fff;font-family:var(--en);font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}
.sg-kpi .kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0}
.sg-kpi .kp>div{padding:6px 24px 18px 0;margin-bottom:18px}
.sg-kpi .kp>div+div{padding-left:24px;border-left:1px solid var(--line)}
.sg-kpi b{display:block;font-family:var(--en);font-size:48px;font-weight:700;color:var(--accent);line-height:1.1;letter-spacing:.01em}
.sg-kpi b small{font-family:var(--jp);font-size:15px;margin-left:4px;letter-spacing:.02em}
.sg-kpi p{font-size:14px;font-weight:700;line-height:1.6;margin-top:10px}
.sg-kpi span{display:inline-block;font-size:12px;color:var(--grey);margin-top:6px}
@media (max-width:860px){.sg-pt{grid-template-columns:1fr;gap:20px;padding:22px 18px;margin-top:40px}.sg-pt h3{font-size:17px}.ft .sdgp img{height:40px}.sg-all img{width:60px;height:60px}.sg-all{gap:6px;margin-top:36px}.sg-area{padding-top:64px}.sg-head{grid-template-columns:1fr;gap:14px}.sg-head .no{font-size:28px}.sg-head h2 .en{font-size:32px}.sg-goals img{width:64px;height:64px}.sg-body{grid-template-columns:1fr;gap:36px;padding-top:28px}.sg-kpi .kp{grid-template-columns:1fr 1fr}.sg-kpi .kp>div{padding:4px 12px 14px 0}.sg-kpi .kp>div+div{padding-left:0;border-left:0}.sg-kpi .kp>div:nth-child(even){padding-left:14px;border-left:1px solid var(--line)}.sg-kpi b{font-size:36px}}
.sdg{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:60px}
.sdg div{border-top:1px solid var(--ink);padding-top:22px}
.sdg b{font-family:var(--en);font-size:40px;color:var(--accent);line-height:1}
.sdg h3{font-size:18px;font-weight:700;margin-top:16px;letter-spacing:.04em;line-height:1.6}
.sdg p{font-size:14px;color:var(--ink2);margin-top:10px;line-height:1.9}

.proto{position:fixed;left:12px;bottom:12px;z-index:60;background:rgba(32,32,32,.78);color:#fff;font-family:var(--en);font-size:10px;letter-spacing:.14em;padding:5px 10px;border-radius:4px;text-transform:uppercase;font-weight:700}



/* chấm nhảy */
@keyframes bounce{0%,30%,100%{transform:translateY(0)}15%{transform:translateY(-9px)}}
html.js .dots i{animation:bounce 2.8s cubic-bezier(.3,.7,.3,1) infinite}
html.js .dots i:nth-child(2){animation-delay:.12s}html.js .dots i:nth-child(3){animation-delay:.24s}html.js .dots i:nth-child(4){animation-delay:.36s}
html.js .circ40 i{animation:bounce 2.8s ease-in-out infinite}
html.js .circ40 i:nth-child(2){animation-delay:.15s}html.js .circ40 i:nth-child(3){animation-delay:.3s}
/* ảnh thực có chuyển động (mission/vision) */
.pic{position:relative;margin-top:60px}
/* RECRUIT: ảnh tập thể — tĩnh (không zoom/parallax để không cắt người ở mép) */
.teamph-s{padding-top:160px}
.teamph{margin:0}
.teamph .tp{border-radius:8px;overflow:hidden;aspect-ratio:3/2}
.teamph .tp img{width:100%;height:100%;object-fit:cover;display:block}
@media (max-width:860px){.teamph-s{padding-top:80px}}
.pic .main{position:relative;overflow:hidden;border-radius:8px;aspect-ratio:4/3}
.pic .main img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0}
html.js .pic .main{clip-path:inset(0 100% 0 0);transition:clip-path 1.3s cubic-bezier(.7,0,.2,1)}
html.js .pic.in .main{clip-path:inset(0 0 0 0)}
html.js .pic .main img{animation:kb 22s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1)}to{transform:scale(1.1)}}
.pic .sub{position:absolute;right:-8%;bottom:-14%;width:42%;aspect-ratio:1;border-radius:8px;overflow:hidden;box-shadow:0 20px 50px rgba(11,42,102,.15);border:6px solid #fff}
.pic .sub img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0}
html.js .pic .sub{opacity:0;transform:translateY(30px);transition:opacity .9s .6s,transform .9s .6s}
html.js .pic.in .sub{opacity:1;transform:none}
.pic .fl{position:absolute;border-radius:50%;pointer-events:none}
.pic .fl.a{width:22px;height:22px;background:var(--gold);left:-22px;top:12%}
.pic .fl.b{width:14px;height:14px;background:var(--blue);right:18%;top:-14px}
.pic .fl.c{width:10px;height:10px;background:var(--accent);left:30%;bottom:-20px}
.pic .fl.d{width:46px;height:46px;border:2px solid var(--gold);left:-40px;bottom:18%;background:transparent}
html.js .pic .fl{animation:float 5s ease-in-out infinite}
html.js .pic .fl.b{animation-duration:6.2s;animation-delay:.6s}html.js .pic .fl.c{animation-duration:4.4s;animation-delay:1.1s}html.js .pic .fl.d{animation-duration:7s;animation-delay:.3s}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
/* recruit */
.cul{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;padding:100px 0;border-bottom:1px solid var(--line)}
.cul .num{font-family:var(--en);font-size:14px;letter-spacing:.14em;color:var(--accent);font-weight:700}
.cul h2{font-size:40px;letter-spacing:.08em;line-height:1.4;margin-top:16px}
.cul h2 small{display:block;font-family:var(--en);font-size:12px;letter-spacing:.16em;color:var(--grey);margin-top:8px;font-weight:700}
.cul p{margin-top:24px;font-size:16px;line-height:2}
.cul img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px}
.cul.rev .ph-col,.cul.rev .illu{order:-1}
.cul .illu{margin:0 auto;max-width:440px;width:100%}
.voices{margin-top:60px;border-top:1px solid var(--line)}
.voice{display:grid;grid-template-columns:400px 1fr;gap:64px;align-items:center;padding:70px 0;border-bottom:1px solid var(--line)}
.voice.rev{grid-template-columns:1fr 400px}
.voice.rev .vph{order:2}
.voice .vph{border-radius:8px;overflow:hidden;aspect-ratio:4/5}
.voice .vph img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;border-radius:0}
.voice .num{font-family:var(--en);font-size:12px;letter-spacing:.14em;color:var(--accent);font-weight:700}
.voice .num span{font-family:var(--jp);color:var(--grey);margin-left:14px;letter-spacing:.06em}
.voice h3{font-size:30px;letter-spacing:.08em;margin-top:16px;line-height:1.4}
.voice h3 small{font-size:13px;color:var(--grey);font-weight:700;margin-left:14px;letter-spacing:.1em}
.voice .ld{font-size:16px;font-weight:700;line-height:1.9;margin-top:22px}
.voice .q{font-size:15px;line-height:2.1;margin-top:14px;color:var(--ink2)}
.req dt{font-weight:700;color:var(--ink)}
.req ul{margin:0;padding-left:18px}
.req .pos{display:flex;flex-direction:column;gap:6px}
.req .pos small{color:var(--grey);margin-left:10px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:60px}
.steps div{border-top:1px solid var(--ink);padding-top:20px}
.steps b{font-family:var(--en);font-size:13px;letter-spacing:.14em;color:var(--accent);font-weight:700}
.steps h3{font-size:18px;margin-top:10px}
.steps p{font-size:14px;color:var(--ink2);margin-top:8px;line-height:1.9}
.strip{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:16px;margin-top:70px}
.strip img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px}
@media (max-width:860px){.cul{grid-template-columns:1fr;gap:28px;padding:60px 0}.cul.rev .ph-col,.cul.rev .illu{order:0}.voice,.voice.rev{grid-template-columns:1fr;gap:24px;padding:44px 0}.voice.rev .vph{order:0}.voice h3{font-size:24px}.voice h3 small{display:block;margin:6px 0 0}.steps{grid-template-columns:1fr 1fr}.strip{grid-template-columns:1fr 1fr}.pic .sub{right:0;bottom:-10%}}

/* ảnh nổi khi rê chuột (Guidable式) */
.hv{position:fixed;left:0;top:0;z-index:40;pointer-events:none;width:400px;padding:0;background:transparent;opacity:0;transform:translate(-50%,-50%) scale(.9) rotate(-1deg);transition:opacity .35s cubic-bezier(.2,.6,.2,1),transform .45s cubic-bezier(.2,.6,.2,1)}
.hv.on{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(0)}
.hv.port{width:190px}
.hv.land{width:420px}
.hv .iph.solo{box-shadow:none}
.hv .dev{margin-bottom:4%}
.hv>img{width:100%;aspect-ratio:3/2;object-fit:cover;display:block;border-radius:10px;box-shadow:0 24px 60px rgba(11,42,102,.22)}
.hv .dev .base{box-shadow:0 18px 40px rgba(11,42,102,.18)}
.hv .cap{display:none}
.row,.prow{cursor:pointer}
@media (hover:none){.hv{display:none}}

/* cụm chấm trang trí giữa các khối (Guidable式) */
.deco{position:relative;height:0;max-width:var(--wrap);margin:0 auto;padding-inline:40px}
.deco i{position:absolute;width:9px;height:9px;border-radius:50%}
.deco.a i:nth-child(1){left:48%;top:120px;background:var(--gold-l)}.deco.a i:nth-child(2){left:50%;top:124px;background:var(--gold)}.deco.a i:nth-child(3){left:52%;top:134px;background:var(--blue)}.deco.a i:nth-child(4){left:54%;top:152px;background:var(--accent)}
.deco.b i:nth-child(1){left:49%;top:90px;background:var(--gold)}.deco.b i:nth-child(2){left:51%;top:90px;background:var(--accent)}
html.js .deco i{animation:float 5s ease-in-out infinite}html.js .deco i:nth-child(2){animation-delay:.4s}html.js .deco i:nth-child(3){animation-delay:.8s}html.js .deco i:nth-child(4){animation-delay:1.2s}
/* ===== v7 service detail ===== */
.slant{position:relative;height:460px;container-type:inline-size}
.slant .s{position:absolute;top:0;height:100%;width:37.9%;overflow:hidden;clip-path:polygon(22% 0,100% 0,78% 100%,0 100%)}
.slant .s:nth-child(1){left:0}.slant .s:nth-child(2){left:30%}.slant .s:nth-child(3){left:60%}
.slant .s img{position:absolute;top:0;height:100%;width:100cqw;max-width:none;object-fit:cover;border-radius:0}
.slant .s:nth-child(1) img{left:0}.slant .s:nth-child(2) img{left:-30cqw}.slant .s:nth-child(3) img{left:-60cqw}
html.js .slant .s{opacity:0;transform:translateX(30px);transition:opacity 1s cubic-bezier(.2,.6,.2,1),transform 1s cubic-bezier(.2,.6,.2,1)}
html.js .slant .s:nth-child(2){transition-delay:.15s}html.js .slant .s:nth-child(3){transition-delay:.3s}
html.js .slant.in .s{opacity:1;transform:none}
.ftiles{display:grid;grid-template-columns:repeat(4,1fr);gap:48px 28px;margin-top:60px}
.ftile{display:grid;grid-template-columns:1fr 40px;gap:14px;align-items:center}
.ftile .im{grid-column:1/-1;overflow:hidden;border-radius:8px;aspect-ratio:4/3;background:#eef2f8}
.ftile .im img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.6,.2,1);border-radius:0}
.ftile:hover .im img{transform:scale(1.06)}
.ftile .nm span{display:block;font-size:17px;font-weight:700;letter-spacing:.06em;line-height:1.5}
.ftile .nm small{font-family:var(--en);font-size:11px;letter-spacing:.14em;color:var(--grey);font-weight:700;text-transform:uppercase}
.ftile:hover .circ40{transform:translateX(6px)}
.sup10{display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin-top:60px;border-top:1px solid var(--ink)}
.sup10 div{padding:24px 18px 26px 0;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:10px}
.sup10 b{font-family:var(--en);font-size:28px;color:var(--accent);line-height:1}
.sup10 span{font-size:15px;font-weight:700;line-height:1.7}
.jobs4{display:grid;grid-template-columns:repeat(4,1fr);gap:32px;margin-top:60px}
.jobs4 div{border-top:1px solid var(--ink);padding-top:22px}
.jobs4 h3{font-size:18px;letter-spacing:.06em}
.jobs4 h3 small{display:block;font-family:var(--en);font-size:11px;letter-spacing:.14em;color:var(--grey);margin-top:2px}
.jobs4 p{font-size:14px;color:var(--ink2);line-height:2;margin-top:12px}
.faq{border-top:1px solid var(--line)}
.faq details{border-bottom:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:40px 1fr 24px;align-items:center;padding:28px 0;font-size:16px;font-weight:700;letter-spacing:.04em}
.faq summary::-webkit-details-marker{display:none}
.faq b{font-family:var(--en);font-size:22px;color:var(--accent)}
.faq summary i{width:14px;height:14px;position:relative}
.faq summary i::before,.faq summary i::after{content:"";position:absolute;left:0;top:6px;width:14px;height:2px;background:var(--ink);transition:transform .3s}
.faq summary i::after{transform:rotate(90deg)}
.faq details[open] summary i::after{transform:rotate(0)}
.faq .ans{display:grid;grid-template-columns:40px 1fr;padding:0 24px 30px 0;font-size:15px;line-height:2;color:var(--ink2)}
.faq .ans>b{color:var(--blue);line-height:1.4}
.faq .ans p+p,.faq .ans .fpath+p,.faq .ans p+.fpath{margin-top:14px}
.faq details[open] .ans{animation:faqin .45s cubic-bezier(.2,.6,.2,1)}
@keyframes faqin{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.fpath{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px;font-weight:700;color:var(--ink)}
.fpath span{border:1px solid var(--line);border-radius:64px;padding:6px 16px}
.fpath span.hl{border-color:var(--accent);color:var(--accent)}
.fpath i{font-style:normal;color:var(--grey)}
.faq summary:hover span{color:var(--accent)}
.faq summary span{transition:color .25s}
.ja-sub{display:block;font-family:var(--jp);font-size:14px;letter-spacing:.1em;color:var(--accent);margin-top:14px;text-transform:none;line-height:1.5}
.crumb{font-family:var(--en);font-size:12px;letter-spacing:.14em;color:var(--grey);font-weight:700;margin-bottom:30px;display:flex;gap:10px;flex-wrap:wrap}
.crumb a:hover{color:var(--accent)}
.note{color:var(--grey);font-size:13px}
.fnav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.fnav a{display:flex;align-items:center;gap:18px;padding:30px 0;font-size:18px;font-weight:700;letter-spacing:.06em}
.fnav a small{display:block;font-family:var(--en);font-size:11px;letter-spacing:.16em;color:var(--grey)}
.fnav a.nx{justify-content:flex-end;text-align:right}
.fnav a.all{font-size:14px;color:var(--accent)}
.fnav .ar{width:40px;height:40px;border-radius:50%;border:1px solid var(--ink);display:inline-flex;align-items:center;justify-content:center;transition:background .25s,color .25s}
.fnav a:hover .ar{background:var(--accent);border-color:var(--accent);color:#fff}
@media (max-width:860px){.slant{height:260px}.ftiles{grid-template-columns:1fr 1fr;gap:32px 16px}.sup10,.jobs4{grid-template-columns:1fr 1fr}.fnav{grid-template-columns:1fr 1fr}.fnav a.all{display:none}.ftile .nm span{font-size:15px}}

/* ===== EFFECTS (Guidable式) — nội dung luôn hiện khi không có JS / giảm chuyển động ===== */
@keyframes pagein{from{opacity:0}to{opacity:1}}
html.js body{animation:pagein .6s ease both}
/* 2027-01-01 trang chủ trên điện thoại: màn mở đầu trắng đã che cả trang → bỏ fade của body (trình duyệt không tính ảnh vẽ lúc opacity 0 → LCP bị lùi 1 giây) */
@media (max-width:860px){html.js.home body{animation:none}}
html.js .fx{opacity:0;transform:translateY(26px);transition:opacity .9s cubic-bezier(.2,.6,.2,1),transform .9s cubic-bezier(.2,.6,.2,1)}
html.js .fx.in{opacity:1;transform:none}
html.js .fx img.photo{transform:scale(1.05);transition:transform 1.4s cubic-bezier(.2,.6,.2,1)}
html.js .fx.in img.photo{transform:none}
.pill .tx{position:relative;display:block;overflow:hidden;line-height:1.3}
.pill .tx span{display:block;transition:transform .5s cubic-bezier(.65,0,.35,1)}
.pill .tx span+span{position:absolute;left:0;top:100%}
.pill:hover .tx span{transform:translateY(-100%)}
.circ40,.cbox .circ{transition:transform .35s cubic-bezier(.2,.6,.2,1)}
.row:hover .circ40,.nitem:hover .circ40,.cbox:hover .circ{transform:translateX(6px)}
.badges a img{transition:transform .3s}
.badges a:hover img{transform:translateY(-3px)}
html.js .hero .ch{display:inline-block;opacity:.02;transform:translateY(30%);animation:chin .75s cubic-bezier(.2,.6,.2,1) forwards}
@keyframes chin{to{opacity:1;transform:none}}
html.js .hero .line,html.js .hero .btns{opacity:0;animation:pagein .9s ease forwards}
html.js .hero .line{animation-delay:1.1s}html.js .hero .btns{animation-delay:1.5s}
html.js .chars .w,html.js .hero h1 .w{display:inline-block;white-space:nowrap}
html.js .chars .ch{display:inline-block;opacity:0;transform:translateY(.3em)}
html.js .chars.in .ch{animation:chin .6s cubic-bezier(.2,.6,.2,1) forwards}
html.js .band svg path{stroke-dasharray:3200;stroke-dashoffset:3200}
html.js .band.in svg path{animation:draw 3s cubic-bezier(.3,.5,.2,1) forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.fld{position:relative}
.fld::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform .4s}
.fld:focus-within::after{transform:scaleX(1)}
.tabs a{position:relative}
.tabs a::after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:100%;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform .3s}
.tabs a:hover::after,.tabs a.on::after{transform:scaleX(1)}
.tabs a.on{border-bottom-color:transparent}
/* value slider */
/* VALUE kiểu Guidable: ghim + dải xám xiên + chấm màu tăng dần */
.vscroll{position:relative;height:320vh;margin-top:120px}
.vsticky{position:sticky;top:69px;height:calc(100vh - 69px);overflow:hidden;display:flex;align-items:center}
.vband{display:none}
.vin{position:relative;z-index:1;width:100%}
.vstage{position:relative;height:330px;margin-top:40px}
.vslide{position:absolute;inset:0;opacity:0;transform:translateY(40px);transition:opacity .6s ease,transform .8s cubic-bezier(.2,.6,.2,1);pointer-events:none}
.vslide.past{transform:translateY(-40px)}
.vslide.on{opacity:1;transform:none;pointer-events:auto;transition-delay:.12s}
.vslide h2{font-size:56px;letter-spacing:.1em;line-height:1.6}
.vslide p{font-size:16px;line-height:2;margin-top:30px}
.vslide .k{font-family:var(--en);font-size:12px;letter-spacing:.14em;color:var(--grey);font-weight:700;margin-top:22px}
.vslide .k b{color:var(--accent);font-size:20px;margin-right:10px}
.vdots{display:flex;gap:18px;margin-top:44px}
.vdots button{width:10px;height:10px;border-radius:50%;border:0;background:#d8dbe0;padding:0;cursor:pointer;transition:background .3s,transform .3s}
.vdots button.on{background:var(--accent);transform:scale(1.2)}
.vmarks{position:absolute;right:22%;top:44%;display:flex;z-index:1}
.vmarks i{width:22px;height:22px;border-radius:50%;margin-left:-5px;transform:scale(0);transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.vmarks i:nth-child(1){background:var(--gold-l);margin-left:0}.vmarks i:nth-child(2){background:var(--gold)}.vmarks i:nth-child(3){background:var(--blue)}.vmarks i:nth-child(4){background:var(--accent)}.vmarks i:nth-child(5){background:var(--ink)}
.vmarks i.on{transform:scale(1)}
.vlbl{position:relative;z-index:1}
/* tranh minh hoạ Mission / Vision */
.illu{position:relative;margin-top:60px;max-width:520px}
.illu img{width:100%;height:auto;display:block}
html.js .illu img{opacity:0;transform:translateY(50px) scale(.94);transition:opacity 1s ease,transform 1.2s cubic-bezier(.2,.6,.2,1)}
html.js .illu.in img{opacity:1;transform:none}
html.js .illu.in img{animation:bob 6s ease-in-out 1.3s infinite}
@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -10px}}
.illu .fl{position:absolute;border-radius:50%;pointer-events:none;transform:scale(0);transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.illu.in .fl{transform:scale(1)}
.illu.in .fl.b{transition-delay:.25s}.illu.in .fl.c{transition-delay:.4s}.illu.in .fl.d{transition-delay:.55s}
.illu .fl.a{width:22px;height:22px;background:var(--gold);left:-14px;top:10%}
.illu .fl.b{width:14px;height:14px;background:var(--blue);right:8%;top:-10px}
.illu .fl.c{width:10px;height:10px;background:var(--accent);left:34%;bottom:-16px}
.illu .fl.d{width:46px;height:46px;border:2px solid var(--gold);right:-20px;bottom:20%;background:transparent}
@media (max-width:860px){.vscroll{height:300vh;margin-top:60px}.vsticky{top:69px}.vband{left:40%;width:28%}.vstage{height:340px}.vslide h2{font-size:34px}.vslide p{font-size:14px}.vmarks{right:10%;top:20%}.vmarks i{width:16px;height:16px}.illu{max-width:100%}}
@media (prefers-reduced-motion:reduce){html.js .illu img{opacity:1;transform:none;animation:none}.illu .fl{transform:scale(1)}.vslide{transition:none}}
@media (prefers-reduced-motion:reduce){html.js .fx{opacity:1;transform:none;transition:none}html.js .hero .ch,html.js .chars .ch,html.js .hero .line,html.js .hero .sub,html.js .hero .btns{opacity:1;transform:none;animation:none}html.js .band svg path{stroke-dashoffset:0;animation:none}html.js body{animation:none}.vslide.on{animation:none}}
@media (max-width:860px){.vslide{grid-template-columns:1fr;gap:24px}.vslide h2{font-size:30px}.vbg{display:none}}

/* v8: hiệu ứng nhẹ toàn trang */
.cul .ph-col{overflow:hidden;border-radius:8px;aspect-ratio:4/3}
.cul .ph-col img{height:100%;border-radius:0}
.slant{overflow:hidden}
#value{overflow-x:clip}
.svc .ic h2{min-width:0;overflow-wrap:anywhere}
.par{scale:1.12;translate:0 var(--py,0px);will-change:translate}
.msg-photo.par{scale:1}
html.js .wipe{clip-path:inset(0 100% 0 0);transition:clip-path 1.3s cubic-bezier(.7,0,.2,1)}
html.js .wipe.in{clip-path:inset(0 0 0 0)}
html.js .en.chars .ch{transform:translateY(.6em)}
.hd{transition:box-shadow .3s}
.hd.scrolled{box-shadow:0 1px 0 var(--line),0 8px 24px rgba(11,42,102,.05)}
.totop{position:fixed;right:28px;bottom:28px;z-index:40;width:52px;height:52px;border-radius:50%;border:1px solid var(--line);background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .35s,transform .35s,background .25s,border-color .25s;font-family:var(--en);font-size:16px;color:var(--ink)}
.totop.on{opacity:1;transform:none;pointer-events:auto}
.totop:hover{background:var(--accent);border-color:var(--accent);color:#fff}
.totop svg{position:absolute;inset:-1px;width:54px;height:54px;transform:rotate(-90deg)}
.totop circle{fill:none;stroke:var(--gold);stroke-width:2;stroke-dasharray:163.4;stroke-dashoffset:calc(163.4 - 163.4 * var(--pg,0))}
@media (prefers-reduced-motion:reduce){.par{translate:none;scale:1}html.js .wipe{clip-path:none;transition:none}}
@media (max-width:860px){.totop{right:16px;bottom:16px;width:44px;height:44px}.totop svg{width:46px;height:46px}}
/* v10: chất BIGLIGHT — vàng = chỗ bấm/chỗ nhớ, navy = khối nhấn; chữ trên vàng luôn là navy (tương phản 4,9) */
.pill .circ,.circ40,.cbox .circ{background:var(--gold);color:var(--accent-d);font-weight:700}
.pill:hover{background:var(--accent);border-color:var(--accent);color:#fff}
.row:hover .circ40,.nitem:hover .circ40{background:var(--accent);color:#fff}
.hd nav>a::after,.hd nav .dd>a::after{background:var(--gold);height:2px}
.hd .cta{background:var(--gold);color:var(--accent-d)}
.hd .cta:hover{background:var(--accent);color:#fff}
.hd .dl-btn{font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.1em;line-height:1;border:1.5px solid var(--accent);color:var(--accent);border-radius:19px;padding:9px 20px;transition:background .25s,color .25s}
.hd .dl-btn:hover{background:var(--accent);color:#fff}
.hd nav{gap:32px}
.sec-head .en::after,.wrap.side>.en::after{content:"";display:block;width:40px;height:4px;border-radius:2px;background:var(--gold);margin-top:18px}
.wrap.side>.en:has(small)::after{display:none}
.wrap.side>.en small{position:relative;padding-top:22px}
.wrap.side>.en small::before{content:"";position:absolute;left:0;top:0;width:40px;height:4px;border-radius:2px;background:var(--gold)}
.blk .lbl::before,.vscroll .lbl::before{content:"";display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--gold);margin-right:12px;vertical-align:2px}
.tabs a::after{background:var(--gold);height:2px}
.tabs a .ch{color:var(--gold)}
.message .t::before{content:"";display:block;width:10px;height:10px;border-radius:50%;background:var(--gold);margin:0 auto 14px}
.ft{border-top:0;position:relative}
.ft::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,var(--accent) 0 70%,var(--blue) 70% 88%,var(--gold) 88%)}
/* dải con số (navy) */
.nums{margin-top:140px}
.nums .nb{background:var(--accent);color:#fff;border-radius:16px;padding:64px 70px 70px;position:relative;overflow:hidden}
.nums .nb::after{content:"";position:absolute;right:-90px;top:-90px;width:260px;height:260px;border-radius:50%;border:40px solid rgba(245,166,35,.14)}
.nums-h{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap}
.nums-h .en{font-size:28px;letter-spacing:.1em}
.nums-h .en span{color:var(--gold);text-transform:lowercase;font-weight:500;letter-spacing:.04em}
.nums-h p{font-size:14px;color:rgba(255,255,255,.8)}
.nums-g{display:grid;grid-template-columns:repeat(4,1fr);margin-top:44px}
.nums-g>div{padding:6px 28px;border-left:1px solid rgba(255,255,255,.18)}
.nums-g>div:first-child{border-left:0;padding-left:0}
.nums-g b{display:block;font-family:var(--en);font-size:72px;line-height:1;color:var(--gold);font-weight:700;letter-spacing:.02em}
.nums-g b small{font-family:var(--jp);font-size:18px;color:#fff;margin-left:6px;letter-spacing:.06em}
.nums-g span{display:block;margin-top:16px;font-size:13px;line-height:1.8;color:rgba(255,255,255,.85)}

@media (max-width:1100px){.hd nav{gap:22px}}
@media (max-width:860px){
  .nums{margin-top:90px}.nums .nb{padding:44px 24px}
  .nums-g{grid-template-columns:1fr 1fr;gap:32px 0}.nums-g>div:nth-child(3){border-left:0;padding-left:0}
  .nums-g b{font-size:48px}.nums-h .en{font-size:22px}.nums-g>div{padding:4px 0 4px 16px}.nums-g>div:nth-child(odd){padding-left:0}
  .cbox{padding:36px 24px}
}
/* trang ngành (v13) */
.flow.f4{grid-template-columns:repeat(4,1fr);row-gap:44px}
.src{font-size:11px;color:var(--grey);line-height:1.8;margin-top:28px}
.fstats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:48px;border-top:1px solid var(--line)}
.fstats>div{min-width:0}
@media (min-width:861px) and (max-width:1100px){.fstats b{font-size:34px}.fstats span{white-space:normal}}
.fstats>div{padding:26px 22px 0 0}
.fstats>div+div{padding-left:22px;border-left:1px solid var(--line)}
.fstats b{display:block;font-family:var(--en);font-size:44px;line-height:1.1;font-weight:700;color:var(--accent);letter-spacing:.02em;white-space:nowrap}
.fstats b i{font-style:normal;font-family:var(--jp);font-size:16px;margin-left:4px;color:var(--ink)}
.fstats span{display:block;margin-top:10px;font-size:13px;line-height:1.8;color:var(--ink2)}
.fnotice{border:1px solid var(--accent);border-radius:12px;padding:36px 40px}
.fnotice>b{display:inline-block;background:var(--accent);color:#fff;font-size:12px;letter-spacing:.1em;padding:4px 12px;border-radius:64px}
.fnotice h3{font-size:22px;letter-spacing:.04em;line-height:1.6;margin-top:16px}
.fnotice p{font-size:15px;line-height:2;margin-top:14px;color:var(--ink2)}
.fnotice p b{color:var(--ink)}
.froutes,.fwork{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:60px}
.froutes>div,.fwork>div{border:1px solid var(--line);border-radius:12px;padding:30px 28px}
.tg{display:inline-block;border:1px solid var(--accent);color:var(--accent);font-size:12px;font-weight:700;letter-spacing:.06em;padding:3px 12px;border-radius:64px;vertical-align:middle}
.froutes h3{font-size:19px;margin-top:16px;letter-spacing:.04em}
.froutes small{display:block;font-size:12px;color:var(--grey);margin-top:4px;font-weight:700}
.froutes p,.fwork p{font-size:14px;line-height:1.9;color:var(--ink2);margin-top:12px}
.fwork h3{font-size:18px;letter-spacing:.04em}
.fwork>div:only-child{grid-column:1/-1}
.fwork>div.off{background:#f6f7f9;border-color:transparent}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.chips span{border:1px solid var(--line);border-radius:64px;padding:6px 14px;font-size:13px;font-weight:700;background:#fff;line-height:1.5}
.fwork .off .chips span{color:var(--ink2);font-weight:500}
.frules{display:grid;grid-template-columns:1fr 1fr;gap:0 48px;margin-top:50px;border-top:1px solid var(--line)}
.frules>div{border-bottom:1px solid var(--line);padding:28px 0}
.frules h3{font-size:17px;letter-spacing:.04em;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.frules p{font-size:14px;line-height:1.95;color:var(--ink2);margin-top:10px}
.fcareer{display:grid;grid-template-columns:1fr 32px 1fr 32px 1fr;align-items:stretch;margin-top:60px}
.fcareer>i{font-style:normal;align-self:center;text-align:center;color:var(--grey);font-size:20px}
.fcareer>div{border:1px solid var(--line);border-radius:12px;padding:28px 26px}
.fcareer>div:last-child{border-color:var(--accent)}
.fcareer small{font-family:var(--en);font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--accent)}
.fcareer h3{font-size:22px;margin-top:8px;letter-spacing:.04em}
.fcareer b{display:block;font-size:13px;color:var(--ink2);margin-top:4px}
.fcareer p{font-size:14px;line-height:1.9;margin-top:14px}
@media (max-width:860px){.flow.f4{grid-template-columns:1fr 1fr}.fstats{grid-template-columns:1fr}.fstats>div+div{border-left:0;padding-left:0;border-top:1px solid var(--line)}.fstats>div{padding:20px 0}.fstats b{font-size:36px}.froutes,.fwork,.frules{grid-template-columns:1fr}.fcareer{grid-template-columns:1fr}.fcareer>i{transform:rotate(90deg);padding:6px 0}.fnotice{padding:26px 22px}}
/* ngành mới: 1 hàng kẻ ngang dưới lưới 4 ô */
.fnews{margin-top:56px;border-top:1px solid var(--line)}
.fnew{display:grid;grid-template-columns:280px 1fr 40px;gap:40px;align-items:center;padding:36px 0;border-bottom:1px solid var(--line);transition:background .25s}
.fnew:hover{background:#fafbfc}
.fnew .im{overflow:hidden;border-radius:8px;aspect-ratio:4/3;background:#eef2f8}
.fnew .im img{width:100%;height:100%;object-fit:cover;border-radius:0;transition:transform .8s cubic-bezier(.2,.6,.2,1)}
.fnew:hover .im img{transform:scale(1.06)}
.fnew .tx{min-width:0}
.fnew .lb{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 14px;font-family:var(--en);font-size:12px;font-weight:700;letter-spacing:.14em;color:var(--accent)}
.fnew .lb small{font-family:var(--jp);font-size:12px;letter-spacing:.04em;color:var(--grey);font-weight:500}
.fnew .tx>b{display:block;font-size:22px;letter-spacing:.06em;line-height:1.5;margin-top:10px}
.fnew .tx>b small{display:block;font-family:var(--en);font-size:11px;letter-spacing:.14em;color:var(--grey);text-transform:uppercase}
.fnew p{font-size:14px;line-height:1.95;color:var(--ink2);margin-top:12px;max-width:640px}
.fnew:hover .circ40{transform:translateX(6px)}
/* lộ trình tới ngày lái xe (đường nối 1px + chấm) */
.froad{margin-top:56px;border-top:1px solid var(--line)}
.froad .ln{display:grid;grid-template-columns:200px 1fr;gap:28px;padding:36px 0;border-bottom:1px solid var(--line)}
.froad .rh h3{font-size:18px;letter-spacing:.06em}
.froad .rh small{display:block;font-size:13px;font-weight:700;color:var(--accent);margin-top:6px}
.froad ol{list-style:none;margin:0;padding:0;display:grid;grid-auto-flow:column;grid-auto-columns:1fr}
.froad li{position:relative;padding:22px 14px 0 0;border-top:1px solid var(--line);min-width:0}
.froad li::before{content:"";position:absolute;left:0;top:-4px;width:7px;height:7px;border-radius:50%;background:#b9c3d3}
.froad li.end::before{background:var(--accent)}
.froad li b{display:block;font-family:var(--en);font-size:11px;letter-spacing:.12em;color:var(--grey)}
.froad li.end b{color:var(--accent)}
.froad li span{display:block;font-size:14px;font-weight:700;line-height:1.7;margin-top:6px}
.froad li small{display:inline-block;font-size:12px;font-weight:700;color:var(--accent);background:#eef2f8;border-radius:64px;padding:2px 10px;margin-top:8px}
.fnote{font-size:14px;line-height:1.95;margin-top:32px;padding:20px 24px;background:#f6f7f9;border-radius:8px}
@media (max-width:860px){.fnew{grid-template-columns:1fr;gap:20px}.fnew .circ40{display:none}.froad .ln{grid-template-columns:1fr;gap:18px}.froad ol{grid-auto-flow:row}.froad li{border-top:0;border-left:1px solid var(--line);padding:0 0 22px 22px}.froad li:last-child{padding-bottom:0}.froad li::before{left:-4px;top:6px}}
/* footer gọn */
.ft{margin-top:110px;padding:40px 0 22px}
.ft>.wrap{max-width:1400px}
@media (min-width:1181px){.ft .fsite{flex:1;justify-content:space-between;gap:0 32px;margin-right:64px}.ft .fmap{width:360px;margin-left:0}.ft .bot{padding-right:72px}}
.ft .top{display:flex;justify-content:space-between;align-items:center;gap:32px;flex-wrap:wrap}
.ft .logo img{height:38px}.ft .logo img.wm{height:14px}
.ft .addr{font-size:12px;color:var(--ink2);line-height:1.7;margin-top:10px}
.ft .top{align-items:flex-start}
.ft .fb{flex-basis:100%}
.ft .fmap{margin-left:auto;width:340px;flex:none;position:relative}
.ft .fmap iframe:not([src]){display:none}
.fmap-ph{height:210px;border-radius:8px;background:#eef1f5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:0 24px;text-align:center}
.fmap-ph p{font-size:11.5px;line-height:1.7;color:#5b616e}
.fmap-load{font:inherit;font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--accent);background:#fff;border:1px solid var(--accent);border-radius:30px;padding:8px 22px;cursor:pointer}
.fmap.on .fmap-ph{display:none}
a:focus-visible,button:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--blue);outline-offset:3px;border-radius:4px}
.form input:focus-visible,.form textarea:focus-visible,.form select:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.skip{position:absolute;left:8px;top:-60px;z-index:200;background:var(--accent);color:#fff;font-size:14px;font-weight:700;padding:10px 16px;border-radius:6px}
.skip:focus{top:8px}
.ck-link{font:inherit;background:none;border:0;padding:0;color:inherit;cursor:pointer;letter-spacing:inherit}
.ck-link:hover{color:var(--accent)}
@media (max-width:360px){.ftiles{grid-template-columns:1fr}.ph .phh .en,.ph h1 .en{font-size:30px}.chars .w{white-space:normal}h2.chars{font-size:26px!important}}
/* Cookie同意バナー */
.totop{bottom:calc(28px + var(--ckh,0px));transition:bottom .3s ease,opacity .3s,transform .3s}
@media (max-width:860px){.totop{bottom:calc(16px + var(--ckh,0px))}}
/* スマホ・iPad縦: 画面下に固定の 電話（0120 通話無料）＋ お問い合わせ の2ボタン（2026-11-06）。Cookieバナーの上に乗り、メニュー表示中は隠す */
.mbar{display:none}
@media (max-width:860px){
  :root{--mbh:58px}
  body{padding-bottom:calc(var(--mbh) + env(safe-area-inset-bottom,0px))}
  .mbar{display:grid;grid-template-columns:1fr 1fr;position:fixed;left:0;right:0;bottom:var(--ckh,0px);z-index:48;background:#fff;box-shadow:0 -4px 16px rgba(11,61,145,.12);padding-bottom:env(safe-area-inset-bottom,0px);transition:bottom .3s ease,transform .3s ease}
  .mbar a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:var(--mbh);text-decoration:none;line-height:1.25}
  .mbar b{font-family:var(--en);font-size:18px;font-weight:700;letter-spacing:.03em}
  .mbar span{font-size:10px;letter-spacing:.02em}
  .mbar a.mb-tel{background:var(--accent);color:#fff}.mbar .mb-tel b{color:#fff}.mbar .mb-tel span{color:#d7e2f7}
  .mbar a.mb-form{background:var(--gold);color:var(--accent-d)}.mb-form b{font-family:var(--jp);font-size:15px;letter-spacing:.06em}
  body.menu-open .mbar{transform:translateY(calc(100% + 24px))}
  .totop{bottom:calc(16px + var(--ckh,0px) + var(--mbh,0px))}
}
.ckb{position:fixed;left:0;right:0;bottom:0;z-index:90;background:#fff;border-top:1px solid var(--line);box-shadow:0 -6px 24px rgba(11,61,145,.08);transform:translateY(100%);transition:transform .3s ease;padding-bottom:env(safe-area-inset-bottom)}
.ckb.on{transform:none}
.ck-in{max-width:1180px;margin:0 auto;padding:18px 40px;display:flex;align-items:center;gap:32px}
.ck-tx{flex:1;font-size:13px;line-height:1.85;color:var(--ink2)}
.ck-tx a{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
.ck-bt{display:flex;gap:10px;flex:none}
.ck-bt button,.ck-save{font:inherit;font-size:13px;font-weight:700;letter-spacing:.04em;border-radius:30px;padding:10px 20px;cursor:pointer;white-space:nowrap;line-height:1.2}
.ck-ok,.ck-save{background:var(--accent);color:#fff;border:1px solid var(--accent)}
.ck-no{background:#fff;color:var(--accent);border:1px solid var(--accent)}
.ck-set{background:#fff;color:var(--ink2);border:1px solid var(--line)}
.ck-bt button:hover,.ck-save:hover{opacity:.85}
.ck-panel{max-width:1180px;margin:0 auto;padding:0 40px 18px}
.ck-row{display:flex;align-items:center;gap:24px;padding:12px 0;border-top:1px solid var(--line);cursor:pointer}
.ck-row span{flex:1}
.ck-row b{display:block;font-size:13px;font-weight:700}
.ck-row small{display:block;font-size:12px;color:var(--grey);line-height:1.7;margin-top:2px}
.ck-row input{position:absolute;opacity:0;width:1px;height:1px}
.ck-row i{position:relative;flex:none;width:40px;height:22px;border-radius:22px;background:#cfd5de;transition:background .2s}
.ck-row i::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}
.ck-row input:checked+i{background:var(--accent)}
.ck-row input:checked+i::after{transform:translateX(18px)}
.ck-row input:disabled+i{opacity:.55}
.ck-row input:focus-visible+i{outline:2px solid var(--blue);outline-offset:2px}
.ck-sv{display:flex;justify-content:flex-end;padding-top:12px;border-top:1px solid var(--line)}
@media (max-width:860px){.ck-in{flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px}.ck-tx{font-size:12px;line-height:1.75}.ck-bt{gap:8px}.ck-bt button{flex:1;padding:10px 6px;font-size:12px}.ck-panel{padding:0 16px 14px;max-height:52vh;overflow:auto}.ck-row{gap:14px}.ck-save{width:100%}}.ft .fmap iframe{display:block;width:100%;height:210px;border:0;border-radius:8px;background:#eef1f5}.ft .fmap a{display:inline-block;margin-top:8px;font-size:12px;color:var(--accent);letter-spacing:.04em}
@media (max-width:1180px) and (min-width:861px){.ft .fmap{margin-left:0;width:100%}.ft .fmap iframe{height:240px}}
.ft .fsite{display:grid;grid-template-columns:repeat(6,auto);gap:0 36px}
.ft .fsite div{display:flex;flex-direction:column;gap:7px}
.ft .fsite a{font-family:var(--en);font-size:11.5px;font-weight:500;letter-spacing:.06em;color:var(--ink2);white-space:nowrap}
.ft .fsite a.h{font-size:13px;font-weight:700;letter-spacing:.1em;color:var(--ink);margin-bottom:5px}
.ft .fsite a:hover{color:var(--accent)}
.ft .fsite .tg{display:none}
/* PC: thông tin công ty trái + bản đồ phải cùng hàng (thẳng mép trên/dưới), sitemap 6 cột trải đều bên dưới (CEO chọn bản E 2026-10-17) */
@media (min-width:1181px){
  .ft .top{display:grid;grid-template-columns:1fr 520px;gap:40px 72px;align-items:stretch}
  .ft .fb{grid-column:1;grid-row:1;flex-basis:auto}
  .ft .fmap{grid-column:2;grid-row:1;width:auto;margin:0;display:flex;flex-direction:column}
  .ft .fmap .fmap-ph{flex:1;height:auto;min-height:200px}
  .ft .fmap iframe{width:100%;flex:1;height:auto;min-height:200px}
  .ft .fsite{grid-column:1/-1;grid-row:2;display:grid;grid-template-columns:repeat(6,1fr);gap:0 36px;margin:0;padding-top:36px;border-top:1px solid var(--line)}
}
.ft .sns{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 0}
/* web seminar VN/ID — tối giản: chữ nhỏ + mũi tên (10-12) */
.ft .glb{display:flex;flex-wrap:wrap;align-items:center;gap:6px 20px;margin:14px 0 0;font-size:13px;line-height:1.6;color:var(--grey)}
.ft .glb a{display:inline-flex;align-items:center;gap:4px;min-height:32px;color:var(--ink);font-weight:500}
.ft .glb a i{font-style:normal;font-size:11px;color:var(--grey)}
.ft .glb a:hover{color:var(--accent)}
.chn{margin-top:40px;border-top:1px solid var(--line)}
.chn a{display:grid;grid-template-columns:220px 1fr 24px;align-items:center;gap:20px;padding:22px 4px;border-bottom:1px solid var(--line);transition:color .2s}
.chn .l{font-family:var(--en);font-size:18px;font-weight:700;letter-spacing:.02em}
.chn .d{font-family:var(--en);font-size:14px;color:var(--grey)}
.chn i{font-style:normal;color:var(--grey);text-align:right;transition:transform .2s}
.chn a:hover{color:var(--accent)}.chn a:hover i{transform:translate(2px,-2px);color:var(--accent)}
@media (max-width:860px){.ft .glb{justify-content:center;gap:0 18px}.ft .glb span{flex-basis:100%;text-align:center}.chn a{grid-template-columns:1fr 24px;gap:2px 12px;padding:18px 2px}.chn .d{grid-column:1;grid-row:2;font-size:13px}.chn i{grid-column:2;grid-row:1/3}}
/* nút mạng xã hội: logo màu đặc trưng + tên, xếp ngang, có khung (10-12) */
.ft .sns a{display:inline-flex;align-items:center;gap:10px;min-height:46px;padding:8px 18px 8px 10px;border:1px solid #dfe3ea;border-radius:12px;background:#fff;color:#1f2937;transition:border-color .2s,box-shadow .2s,transform .2s}
.ft .sns a svg{width:28px;height:28px;flex:none;display:block}
.ft .sns a span{font-family:var(--en);font-size:15px;font-weight:700;letter-spacing:.02em}
.ft .sns a:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(11,42,102,.10)}
.ft .sns .sn-fb:hover{border-color:#1877F2}.ft .sns .sn-ig:hover{border-color:#d6249f}.ft .sns .sn-th:hover{border-color:#000}.ft .sns .sn-x:hover{border-color:#000}.ft .sns .sn-wa:hover{border-color:#25D366}
.ft .fnavl a{font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.1em}
.ft .fnavl a:hover{color:var(--accent)}
.ft .bot{border-top:1px solid var(--line);margin-top:26px;padding-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px 28px;flex-wrap:wrap;font-size:12px}
.ft .bot .links{display:flex;gap:22px;flex-wrap:wrap}
.ft .bot .lic{color:var(--grey);font-size:11px;letter-spacing:.04em}
.ft .copy{font-family:var(--en);font-size:11px;font-weight:700;letter-spacing:.06em;margin:0;text-align:right}
@media (max-width:860px){
.ft{margin-top:72px;padding:8px 0 24px}
.ft .top{flex-direction:column;align-items:stretch;gap:36px}
.ft .fsite{order:-1;display:block;width:100%}
.ft .fsite div{position:relative;display:block;border-bottom:1px solid var(--line)}
.ft .fsite a{display:none;white-space:normal;font-size:13px;padding:10px 0 10px 16px}
.ft .fsite a.h{display:block;font-size:15px;letter-spacing:.12em;padding:20px 48px 20px 2px;margin:0}
.ft .fsite div.open{padding-bottom:12px}.ft .fsite div.open a{display:block}
.ft .fsite .tg{display:block;position:absolute;right:0;top:12px;width:44px;height:44px;border:0;background:none;cursor:pointer}
.ft .fsite .tg::before,.ft .fsite .tg::after{content:"";position:absolute;left:15px;top:21px;width:14px;height:2px;background:var(--accent);transition:transform .3s}
.ft .fsite .tg::after{transform:rotate(90deg)}
.ft .fsite div.open .tg::after{transform:rotate(0)}
.ft .fb{text-align:center}.ft .logo{justify-content:center}.ft .sns{justify-content:center;margin:8px 0 0}.ft .fmap{width:100%;margin:0}.ft .fmap iframe{height:220px}.ft .fmap a{display:block;text-align:center}
.ft .logo img{height:44px}.ft .logo img.wm{height:16px}
.ft .addr{margin-top:12px;font-size:11.5px}.ft .addr .tel{display:block}
.ft .bot{margin-top:28px;padding-top:20px;flex-direction:column;align-items:center;gap:10px;text-align:center}
.ft .bot .links{justify-content:center;gap:6px 18px;font-size:12px;display:flex;flex-wrap:wrap}
.ft .bot .lic{font-size:11px;color:var(--grey)}
.ft .copy{text-align:center;margin-top:14px;font-size:10.5px;letter-spacing:.02em;padding:0 64px 0 0}}
/* v17: số liệu / lý do / 事例 / download */
.kstats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:56px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.kstats>div{padding:34px 0 30px 28px}
.kstats>div+div{border-left:1px solid var(--line)}
.kstats b{display:block;font-family:var(--en);font-size:clamp(44px,4.6vw,64px);line-height:1;font-weight:700;color:var(--accent);letter-spacing:.02em}
.kstats b i{font-style:normal;font-size:.5em;margin-left:4px}
.kstats-note{margin-top:12px;font-size:12px;color:var(--grey);text-align:right}
.kstats span{display:block;margin-top:14px;font-size:13px;font-weight:700;color:var(--ink2);letter-spacing:.06em}
.kstats b i.jp{font-family:var(--jp);font-size:.36em;letter-spacing:.04em}
.cg{margin-top:120px}
.cg .kstats-note{text-align:left;line-height:1.9}
.cg .dl dt small{display:block;font-weight:400;font-size:12px;color:var(--grey)}
.cg .dl dd{display:flex;justify-content:space-between;align-items:baseline;gap:24px}
.cg .dl dd b{font-family:var(--en);font-size:28px;font-weight:700;color:var(--accent);white-space:nowrap;letter-spacing:.02em}
.cg .dl dd b i{font-style:normal;font-family:var(--jp);font-size:.5em;margin-left:3px;color:var(--ink)}
.cg .dl dd a:hover{color:var(--accent)}
.cg .dl dd a.go{font-weight:700;white-space:nowrap}
.cg .dl dd a.go span{color:var(--accent);margin-left:8px}
@media (max-width:860px){.cg{margin-top:64px}.cg .dl dd b{font-size:22px}.kstats-note{text-align:left;line-height:1.8}}
.reasons{margin-top:60px;border-top:1px solid var(--line)}
.reasons .rs{display:grid;grid-template-columns:360px 1fr;gap:32px;padding:52px 0;border-bottom:1px solid var(--line);align-items:start}
.reasons .no{display:block;font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--grey)}
.reasons h3{font-size:26px;letter-spacing:.06em;line-height:1.5;margin-top:10px}
.reasons .rb p{font-size:16px;line-height:2}
.reasons .pts{display:flex;flex-wrap:wrap;gap:8px 0;margin-top:18px;font-size:13px;color:var(--ink2)}
.reasons .pts span+span::before{content:"／";margin:0 12px;color:var(--line)}
.tags{display:flex;flex-wrap:wrap;gap:8px}
.tags span{border:1px solid var(--line);border-radius:64px;padding:4px 12px;font-size:12px;font-weight:700;color:var(--ink2)}
.ccards{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:56px}
.ccard{position:relative;display:flex;flex-direction:column;gap:16px;border:1px solid var(--line);border-radius:12px;padding:20px 20px 28px;transition:box-shadow .3s,transform .3s}
.ccard:hover{box-shadow:0 20px 50px rgba(11,42,102,.1);transform:translateY(-3px)}
.ccard .im{border-radius:8px;overflow:hidden;aspect-ratio:16/9}
.ccard .im img{width:100%;height:100%;object-fit:cover;transition:transform .8s}
.ccard:hover .im img{transform:scale(1.05)}
.ccard h3{font-size:19px;line-height:1.6;letter-spacing:.04em;padding-right:52px}
.ccard .kp{display:flex;gap:28px}
.ccard .kp b{display:block;font-family:var(--en);font-size:32px;color:var(--accent);line-height:1.1}
.ccard .kp b i{font-style:normal;font-family:var(--jp);font-size:14px;margin-left:2px;color:var(--ink)}
.ccard .kp small{font-size:12px;color:var(--grey);font-weight:700}
.ccard .circ40{position:absolute;right:20px;bottom:28px}
.ccard:hover .circ40{transform:translateX(6px)}
.case .chead{display:grid;grid-template-columns:1fr 440px;gap:48px;align-items:center;margin-top:28px}
.case .chead h2{font-size:32px;line-height:1.6;letter-spacing:.06em;margin-top:18px}
.case .chead .im{border-radius:10px;overflow:hidden;aspect-ratio:4/3}
.case .chead .im img{width:100%;height:100%;object-fit:cover}
.ckpi{display:flex;flex-wrap:wrap;gap:0;margin-top:44px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.ckpi>div{padding:24px 40px 22px 0;margin-right:40px}
.ckpi>div+div{padding-left:40px;border-left:1px solid var(--line)}
.ckpi b{display:block;font-family:var(--en);font-size:44px;color:var(--accent);line-height:1.1}
.ckpi b i{font-style:normal;font-family:var(--jp);font-size:16px;margin-left:4px;color:var(--ink)}
.ckpi span{font-size:13px;font-weight:700;color:var(--ink2)}
.cdl{margin-top:24px}
.cdl ul{margin:0;padding-left:1.2em}
.cvoice{margin:40px 0 0;background:#f6f7f9;border-radius:12px;padding:32px 36px}
.cvoice p{font-size:16px;line-height:2;font-weight:700}
.cvoice cite{display:block;font-style:normal;font-size:13px;color:var(--grey);margin-top:10px}
.checks{display:grid;grid-template-columns:1fr 1fr;gap:10px 24px;margin-top:14px}
.form .ck{margin:0;font-weight:500;font-size:14px;display:flex;align-items:center;gap:10px;cursor:pointer;letter-spacing:.02em}
.form .ck input{width:18px;height:18px;padding:0;border:1px solid var(--ink);accent-color:var(--accent);flex:none}
.fld.bad input{border-bottom-color:#d33}
.cf-ts:empty{display:none}.cf-ts{margin-top:8px}
.fld.bad::before{content:attr(data-err);position:absolute;right:0;bottom:-22px;font-size:12px;color:#c62828}
.dldone{grid-column:2;border:1px solid var(--line);border-radius:12px;padding:40px}
.dldone b{font-size:22px}.dldone p{margin:12px 0 28px;color:var(--ink2)}
@media (max-width:860px){.kstats{grid-template-columns:1fr 1fr}.kstats>div{padding:22px 0 20px 16px}.kstats>div:nth-child(3){border-left:0}.kstats>div:nth-child(n+3){border-top:1px solid var(--line)}.ccards{grid-template-columns:1fr}.reasons .rs{grid-template-columns:1fr;gap:14px;padding:36px 0}.reasons h3{font-size:21px}.case .chead{grid-template-columns:1fr}.case .chead h2{font-size:24px}.ckpi>div,.ckpi>div+div{padding:18px 20px 16px 0;margin-right:20px;border-left:0}.checks{grid-template-columns:1fr}.dldone{grid-column:1}.cvoice{padding:24px 20px}}
@media (max-width:860px){.kstats{grid-template-columns:repeat(3,1fr)}.kstats>div{padding:20px 0 18px 12px!important;border-top:0!important;border-left:1px solid var(--line)!important}.kstats>div:first-child{border-left:0!important;padding-left:0!important}.kstats b{font-size:clamp(28px,8.5vw,40px)!important}.kstats span{font-size:11px!important;letter-spacing:0!important;margin-top:8px!important}.kstats-note{font-size:11px}}
@media (max-width:860px){html:not([lang=ja]) .kstats{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr) minmax(0,1fr)}html:not([lang=ja]) .kstats b{font-size:clamp(24px,7.4vw,40px)!important}}
/* v19: giải thích chế độ */
.tkn-s{padding:0 0 20px}
.tkn{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:28px 56px;background:#f2f7fd;border-radius:16px;padding:48px 56px}
.tkn .tx{flex:1 1 420px;min-width:0}
.tkn .tx .en{font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.22em;color:var(--accent)}
.tkn h2{font-size:clamp(24px,2.6vw,32px);line-height:1.5;font-weight:700;margin:6px 0 12px}
.tkn p{font-size:15px;line-height:2;color:#3a4a63}
.tkn .ac{flex:0 1 340px;display:flex;flex-direction:column;gap:14px}
.tkn .mainb{display:flex;align-items:stretch;justify-content:space-between;min-height:64px;border-radius:6px;overflow:hidden;background:var(--accent-d);color:#fff;font-size:16px;font-weight:700;transition:background .25s}
.tkn .mainb:hover{background:var(--accent)}
.tkn .mainb span{display:flex;align-items:center;padding:0 26px}
.tkn .mainb i{font-style:normal;display:flex;align-items:center;justify-content:center;width:64px;border-left:1px solid rgba(255,255,255,.4)}
.tkn .sub{display:flex;flex-wrap:wrap;gap:8px}
.tkn .sub a{font-size:13px;font-weight:700;line-height:1.6;padding:6px 14px;border-radius:999px;background:#fff;border:1px solid var(--line);color:var(--accent-d)}
.tkn .sub a:hover{border-color:var(--accent);color:var(--accent)}
@media (max-width:1240px){.hd nav{gap:20px}.sdgs-mark span{display:none}}
.hd nav>a.cta:lang(ja),.mnav .mbtn a.cta:lang(ja){font-family:var(--jp);letter-spacing:.04em;white-space:nowrap}
.hd nav>.dd:not(.lsw){display:flex}
.hd nav .nt{display:inline-flex;flex-direction:column;align-items:center;line-height:1.2}
.hd nav .nt small{font-family:var(--jp);font-size:10.5px;font-weight:500;letter-spacing:.02em;color:var(--grey);margin-top:3px;white-space:nowrap}
.hd nav .dd .menu small.ja,.mnav .sub small.ja{display:block;font-family:var(--jp);font-size:11.5px;font-weight:500;letter-spacing:.02em;color:var(--grey);margin-top:2px;line-height:1.35}
.hd nav .dd .menu a:has(small.ja){line-height:1.3}
.hd nav .dd .menu a.tkn-m{font-family:inherit;letter-spacing:.04em;padding-top:18px;border-top:1px solid var(--line);display:block}
.hd nav .dd .menu a.tkn-m i{font-style:normal;margin-left:6px}
.hd nav .dd .menu a.tkn-m small{display:block;font-size:11px;font-weight:500;color:var(--grey);letter-spacing:0;margin-top:2px}
@media (max-width:860px){.tkn{padding:32px 24px}.tkn .ac{flex-basis:100%}.tkn h2{font-size:22px}}
.sysck{list-style:none;padding:0;margin:44px 0 0;border-top:1px solid var(--line)}
.sysck li{position:relative;padding:18px 0 18px 34px;border-bottom:1px solid var(--line);font-size:15px;line-height:1.9}
.sysck li::before{content:"";position:absolute;left:4px;top:26px;width:14px;height:8px;border-left:2px solid var(--accent);border-bottom:2px solid var(--accent);transform:rotate(-45deg)}
.sysck b{color:var(--accent)}
.ctitle{font-size:24px;letter-spacing:.06em;margin-top:80px}
.ctable-wrap{overflow-x:auto;margin-top:28px;-webkit-overflow-scrolling:touch}
@media (max-width:860px){.ctable-wrap{position:relative;background:linear-gradient(90deg,#fff 30%,rgba(255,255,255,0)),linear-gradient(90deg,rgba(255,255,255,0),#fff 70%) 100% 0,radial-gradient(farthest-side at 0 50%,rgba(0,0,0,.14),rgba(0,0,0,0)),radial-gradient(farthest-side at 100% 50%,rgba(0,0,0,.14),rgba(0,0,0,0)) 100% 0;background-repeat:no-repeat;background-size:40px 100%,40px 100%,14px 100%,14px 100%;background-attachment:local,local,scroll,scroll}.ctable-wrap::before{content:"← 横にスクロールできます →";display:block;font-size:11px;color:var(--grey);text-align:right;margin-bottom:6px;letter-spacing:.04em}}
.ctable{width:100%;min-width:720px;border-collapse:collapse;font-size:14px;line-height:1.7}
.ctable th,.ctable td{border:1px solid var(--line);padding:16px 18px;text-align:center;vertical-align:middle}
.ctable thead th{background:#f4f6f9;font-weight:700;letter-spacing:.04em}
.ctable thead th.hl{background:var(--accent);color:#fff}
.ctable tbody th{background:#f9fafb;font-weight:700;width:150px}
.ctable td.hl{color:var(--accent);font-weight:700;background:#f5f8fd}
.ctable thead th.hl2{background:var(--accent-d);color:#fff}
.ctable td.hl2{color:var(--accent-d);font-weight:700;background:#eef3fb}
.ctable{min-width:860px}
.ctable small{display:block;font-size:12px;color:var(--grey);font-weight:500;margin-top:2px}
.ctable.two-col{min-width:560px}
.vcat{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:50px}
.vcat>div{border:1px solid var(--line);border-radius:12px;padding:28px}
.vcat b{font-size:24px;letter-spacing:.08em;color:var(--accent)}
.vcat small{display:block;font-family:var(--en);font-size:11px;letter-spacing:.12em;color:var(--grey);font-weight:700;margin-top:4px}
.vcat p{font-size:15px;font-weight:700;line-height:1.8;margin-top:16px}
.vcat span{display:block;font-size:13px;color:var(--ink2);line-height:1.8;margin-top:10px}
@media (max-width:860px){.vcat{grid-template-columns:1fr}.ctitle{font-size:20px;margin-top:56px}.sysck li{font-size:14px}}
/* trang bài viết (Guidable: tiêu đề 28px, ngày Roboto 12px, ảnh 835 ngang; ảnh đặt TRÊN tiêu đề theo CEO) */
.art{min-width:0}
.art .thumb{border-radius:10px;overflow:hidden;aspect-ratio:1200/630;background:#f3f6fb}
.art .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.art h1.art-h{font-size:28px;line-height:1.7;letter-spacing:.04em;margin-top:36px}
.art .meta{font-family:var(--en);font-size:12px;font-weight:500;letter-spacing:.06em;color:var(--grey);margin-top:14px}
.art .meta b{font-family:var(--jp);font-weight:500;margin-left:14px;padding-left:14px;border-left:1px solid var(--line)}
.art .meta span{font-family:var(--jp);margin-left:14px;padding-left:14px;border-left:1px solid var(--line)}
.art .body{margin-top:44px;font-size:15px;line-height:2.1;color:var(--ink)}
.art .body p{margin:0 0 22px}
.art .body h2{font-size:20px;line-height:1.7;letter-spacing:.04em;margin:52px 0 18px;padding-left:16px;border-left:3px solid var(--accent)}
.art .body h3{font-size:16px;margin:30px 0 10px;letter-spacing:.04em}
.art .body ul,.art .body ol{margin:0 0 22px;padding-left:1.4em}
.art .body li{margin:6px 0}
.art .body .ctable{min-width:0;font-size:14px}
.art .body .ctable-wrap{margin:8px 0 10px}
.art .tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:40px}
.art .tags span{font-size:12px;color:var(--accent);border:1px solid var(--line);border-radius:64px;padding:4px 12px;font-weight:700}
.art .share{display:flex;gap:18px;align-items:center;margin-top:24px;font-size:12px;letter-spacing:.06em;color:var(--grey)}
.art .share a{font-family:var(--en);font-weight:700;color:var(--ink2);display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 4px}
.art .share a:hover{color:var(--accent)}
@media (max-width:860px){.art h1.art-h{font-size:21px}.art .body h2{font-size:18px}}
.phh{margin:0;font-size:inherit;font-weight:inherit;line-height:inherit}
.phh span,.phh h1{display:block}
.phh h1{margin:0}
.phh .vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.ph .phh .ja-lb{margin-top:4px}
.nm-en{display:block;font-family:var(--en);font-weight:700;letter-spacing:.06em;line-height:1.25}
.row .nm small,.svc h2 small{font-family:var(--jp);font-size:14px;letter-spacing:.08em;color:var(--accent);margin-top:10px;font-weight:700}
.row .nm .nm-en{font-size:28px}.svc h2 .nm-en{font-size:38px}
@media (max-width:860px){.row .nm .nm-en{font-size:22px}.svc h2 .nm-en{font-size:26px}}
/* trang tin */
.nitem .thumbs{display:none}
.art .body .nfig{margin:28px 0}.art .body .nfig img{width:100%;height:auto;display:block;border-radius:10px}.art .body .nfig figcaption{font-size:12px;color:var(--grey);margin-top:8px;line-height:1.7}
.nitem.has-th{grid-template-columns:160px 1fr 40px}
.nitem .th{display:block;aspect-ratio:1200/630;border-radius:8px;overflow:hidden;background:#f3f6fb}
.nitem .th img{width:100%;height:100%;object-fit:cover;display:block}
.nitem .pin{display:inline-flex;align-items:center;gap:4px;font-family:var(--jp);font-weight:700;color:var(--accent);margin-right:14px}
@media (max-width:860px){.nitem.has-th{grid-template-columns:104px 1fr;gap:14px;align-items:start}.nitem.has-th .circ40{display:none}.nitem.has-th .tt{font-size:14px;line-height:1.75}}
.art .thumb{aspect-ratio:1200/630}
.art .body .ntoc{background:#f6f8fb;border-radius:10px;padding:22px 28px;margin:0 0 36px}
.art .body .ntoc-h{font-weight:700;font-size:14px;letter-spacing:.08em;color:var(--accent);margin-bottom:8px}
.art .body .ntoc ol{margin:0;padding-left:1.3em;font-size:14px;line-height:1.9}
.art .body .ntoc li.lv3{margin-left:1.2em;list-style:circle;font-size:13px}
.art .body .ntoc a:hover{color:var(--accent)}
.art .body .nbody-tablewrap{overflow-x:auto;margin:10px 0 24px}
.art .body table{width:100%;min-width:520px;border-collapse:collapse;font-size:14px;line-height:1.7}
.art .body th,.art .body td{border:1px solid var(--line);padding:12px 14px;text-align:left;vertical-align:top}
.art .body thead th{background:#f4f6f9;font-weight:700}
.art .body blockquote{margin:0 0 22px;padding:18px 22px;border-left:3px solid var(--gold);background:#fffaf0;font-size:14px;line-height:1.9}
.art .body a{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
.art .body strong{font-weight:700}
.art .afaq{margin-top:56px}
.art .afaq h2{font-size:20px;margin-bottom:20px;padding-left:16px;border-left:3px solid var(--accent)}
.filters a{cursor:pointer}
/* rà soát 10-12: chống tràn ngang (chấm trang trí /about/), số điện thoại bấm gọi được, vùng chạm ≥44px trên máy cảm ứng */
html,body{overflow-x:clip}
a.telk{color:inherit;text-decoration:none}
@media (pointer:coarse){
  .ft .links a,.ft .links button,.ft .fsite a,.fmap a{display:inline-flex;align-items:center;min-height:44px}
  .filters a{display:flex;align-items:center;min-height:44px}
  .vdots button{position:relative}.vdots button::after{content:"";position:absolute;inset:-16px}
  .hd .dd a{padding-top:10px;padding-bottom:10px}
  .hd nav>a,.hd nav>div>a{min-height:44px;display:inline-flex;align-items:center}
}
/* CASE dạng dòng (trang chủ) */
.crows{margin-top:60px}
.crow{display:grid;grid-template-columns:300px 1fr auto 40px;gap:36px;align-items:center;padding:44px 0;border-bottom:1px solid var(--line);transition:background .25s}
.crow:hover{background:#fafbfc}
.crow .cno{font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--accent)}
.crow .cno small{display:block;font-family:var(--jp);font-size:13px;letter-spacing:.04em;color:var(--grey);font-weight:500;margin-top:8px}
.crow .ct{font-size:20px;font-weight:700;letter-spacing:.04em;line-height:1.7}
.crow .ck{display:flex;gap:28px}
.crow .ck b{display:block;font-family:var(--en);font-size:30px;color:var(--accent);line-height:1.1;white-space:nowrap}
.crow .ck b i{font-style:normal;font-family:var(--jp);font-size:13px;margin-left:2px;color:var(--ink)}
.crow .ck small{font-size:11px;color:var(--grey);font-weight:700}
.crow:hover .circ40{transform:translateX(6px)}
/* 2 dải ảnh chạy chéo */
.people{position:relative;overflow:hidden;margin-top:80px;padding:10px 0;display:flex;flex-direction:column;gap:14px}
.prow-s{position:relative;width:100%;overflow:hidden}

.people .ptrack{display:flex!important;flex-direction:row;flex-wrap:nowrap;gap:14px;width:max-content;animation:pslide 160s linear infinite}
.prow-s.rev .ptrack{animation-direction:reverse;animation-duration:115s}
.people .ptrack img{width:360px;height:240px;max-width:none;object-fit:cover;border-radius:8px;flex:none;display:block}
@keyframes pslide{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.ptrack{animation:none}}
@media (max-width:1100px){.crow{grid-template-columns:220px 1fr 40px}.crow .ck{grid-column:2}}
@media (max-width:860px){.crow{grid-template-columns:1fr 40px;gap:14px;padding:30px 0}.crow .cno,.crow .ct,.crow .ck{grid-column:1}.crow .circ40{grid-column:2;grid-row:1/4}.crow .ct{font-size:17px}.people{margin-top:60px;gap:10px}.people .ptrack img{width:240px;height:160px}}
/* responsive */
@media (max-width:1740px) and (min-width:861px){
  .hero h1{font-size:min(80px,5.556vw);line-height:1.3;letter-spacing:.03em}
  .hero .sub{font-size:min(20px,1.389vw)}
}
@media (max-width:1100px){
  .sec-head{grid-template-columns:260px 1fr}
  .row{grid-template-columns:260px 1fr 40px}
  .prow{grid-template-columns:260px 1fr 260px}
  .ft .top{gap:40px}
}
@media (max-width:860px){
  .wrap{padding-inline:20px}
  .hd{padding:0 20px}
  .mnav{padding-left:max(24px,6vw);padding-right:max(24px,6vw)}
  .hd nav,.hd .cta{display:none}
  .hd .burger{display:flex}
  /* ảnh hero điện thoại/iPad dọc: khung 1373×766 thu theo w/1120 (cao hơn ~23%), cắt bớt 130px mép trái + phần mép phải (CEO 10-12: ảnh dài ra) */
  .hero{height:auto;padding:28px 20px 0;overflow:hidden}
  .hero .tx{position:static}
  .hero h1{white-space:nowrap;font-size:min(10.9vw,58px);line-height:1.3;letter-spacing:.03em}
  .hero .sub{font-size:min(3.3vw,16px);margin-top:16px}
  .hero .dots{margin-top:22px;gap:30px}
  .hero .vis{position:relative;left:auto;top:auto;width:1373px;height:766px;margin:24px 0 0 calc(-20px - 130px * var(--hs,.35));transform:scale(var(--hs,.42));transform-origin:0 0;margin-bottom:calc(766px * (var(--hs,.42) - 1))}
  .hero .scrl{display:none}
  /* điện thoại + iPad dọc: cả khung thu nhỏ nên cụm thiết bị phóng 1.75 và đặt giữa khung (10-12) */
  .hero .hd2{left:236px;transform:scale(1.75);transform-origin:440px 420px}
  .message{padding-top:56px}
  .message p{font-size:20px;letter-spacing:.06em}
  .message .t.tag{font-size:16px;letter-spacing:.08em}
  .loop span{font-size:56px;line-height:110px}
  .loop{margin-top:30px}
  .sec{padding-top:90px}
  .sec-head,.two,.side,.svc .g,.news-side,.form,.dl div{grid-template-columns:1fr;gap:24px}
  .sec-head .en,.ph .en,.cbox .en,.side .en{font-size:36px;line-height:1.2}
  .sec-head .lead b{font-size:22px}
  .row{grid-template-columns:1fr 40px;gap:14px 16px;padding:30px 0}
  .row .nm{grid-column:1}.row .ds{grid-column:1;font-size:14px}
  .row .circ40{grid-column:2;grid-row:1/3;align-self:center}
  .row .nm{font-size:20px}
  .prow{grid-template-columns:1fr;padding:32px 0}
  .store{justify-content:flex-start}
  .qr{display:none}
  .band{margin-top:90px;padding:80px 0 40px}
  .band .wrap{grid-template-columns:1fr}
  .band .tag{text-align:left;font-size:20px}
  .band svg{width:110%}
  .cbox{flex-direction:column;align-items:flex-start;padding:36px 24px}
  .ctel{text-align:left}
  .tabs{gap:16px;flex-wrap:wrap}
  .tabs a{width:calc(50% - 8px);min-width:0;white-space:normal;font-size:12px}
  .two h2{font-size:30px;white-space:normal}
  .vals,.flow,.sdg{grid-template-columns:1fr 1fr}
  .svc h2{font-size:24px}
  .svc .ic h2{font-size:22px;white-space:normal}
  .svc .ic img{width:56px;height:56px}
  .blk{padding-top:100px}
}
/* ---------- 2026-12-05 đa ngôn ngữ: nút chọn tiếng + font từng chữ viết + trang người lao động ---------- */
.hd nav .lsw-b{display:inline-flex;align-items:center;gap:6px;border:0;background:none;cursor:pointer;padding:6px 0;font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.1em;color:var(--ink)}
.hd nav .lsw-b svg{color:var(--accent)}
.hd nav .lsw-b:hover,.hd nav .lsw.open .lsw-b{color:var(--accent)}
.hd nav .dd.open .menu{display:block}
.hd nav .lsw .menu div{min-width:170px;gap:16px}
.hd nav .lsw .menu a{font-family:var(--jp);font-weight:500;letter-spacing:.02em;font-size:14px}
.hd nav .lsw .menu a.on{color:var(--accent);font-weight:700}
.mlsw{margin-top:28px}
.mlsw>span{display:flex;align-items:center;gap:8px;font-family:var(--en);font-size:12px;font-weight:700;letter-spacing:.1em;color:var(--grey)}
.mlsw>span svg{color:var(--accent)}
.mlsw>div{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.mlsw a{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border:1px solid var(--line);border-radius:20px;font-size:14px;font-weight:500;color:var(--ink)}
.mlsw a.on{border-color:var(--accent);color:var(--accent);font-weight:700}
.ft .glb.lng a.on{color:var(--accent);font-weight:700}
html:not([lang=ja]) .lead28,html:not([lang=ja]) .blk h2,html:not([lang=ja]) .vslide h2,html:not([lang=ja]) .cul h2,html:not([lang=ja]) .ja-lb,html:not([lang=ja]) .message p{letter-spacing:.01em}
html:not([lang=ja]) .lead28{line-height:1.6}
html:not([lang=ja]) .two h2{white-space:normal}
html:not([lang=ja]) .two .txt{font-weight:500;line-height:2}
html:not([lang=ja]) .recruit .lead b{letter-spacing:.02em}
html:not([lang=ja]) .hero h1{font-size:68px;line-height:1.2;letter-spacing:0}
@media (max-width:860px){html:not([lang=ja]) .hero h1{font-size:min(10vw,52px)}}
:is(html[lang=my],html[lang=bn],html[lang=si],html[lang=ne],html[lang=km]) .hero h1{font-size:60px;line-height:1.45}
@media (max-width:860px){:is(html[lang=my],html[lang=bn],html[lang=si],html[lang=ne],html[lang=km]) .hero h1{font-size:min(8.4vw,46px)}}
html[lang=my] *,html[lang=bn] *,html[lang=si] *,html[lang=ne] *,html[lang=km] *{letter-spacing:0!important}
html[lang=my] h1,html[lang=my] h2,html[lang=my] h3,html[lang=km] h1,html[lang=km] h2,html[lang=km] h3,html[lang=si] h1,html[lang=si] h2,html[lang=si] h3{line-height:1.7}
.wk-lead{max-width:880px}
.wk-note{margin-top:18px;font-size:13px;color:var(--grey)}
.wk-cards{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:48px}
.wk-cards>div{border:1px solid var(--line);border-radius:14px;padding:30px 30px 26px}
.wk-cards b{display:block;font-family:var(--en);font-size:13px;letter-spacing:.12em;color:var(--accent)}
.wk-cards h3{margin:10px 0 0;font-size:21px;line-height:1.6}
.wk-cards p{margin:12px 0 0;font-size:15px;line-height:1.9;color:var(--ink2)}
.wk-cards .lk{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-weight:700;color:var(--accent)}
.jao{font-size:.85em;color:var(--grey);font-weight:400}
${Object.entries(require('./i18n/langs.cjs').LANGS).filter(([,L])=>L.stack).map(([k,L])=>`html[lang=${k}]{--jp:${L.stack},"Noto Sans JP",sans-serif}`).join('\n')}
.wk-langs{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.wk-langs span{display:inline-flex;align-items:center;min-height:40px;padding:0 18px;border-radius:20px;background:#eaf1fb;color:var(--accent-d);font-weight:700;font-size:15px}
.wk-ch{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:36px}
.wk-ch a{display:flex;align-items:center;gap:14px;min-height:72px;padding:14px 20px;border:1px solid var(--line);border-radius:14px;font-weight:700;color:var(--ink);transition:border-color .15s}
.wk-ch a:hover{border-color:var(--accent)}
.wk-ch a svg{width:36px;height:36px;flex:none}
.wk-ch a small{display:block;font-weight:400;font-size:13px;color:var(--grey)}
.wk-dl{margin-top:36px}
@media (max-width:860px){.wk-cards,.wk-ch{grid-template-columns:1fr}.wk-cards{gap:14px;margin-top:32px}.wk-cards>div{padding:22px 20px}.wk-cards h3{font-size:18px}}
/* ===== RECRUIT 2026-12-10: bản «dải xanh» (CEO duyệt mẫu C). Chỉ trang tiếng Nhật dùng .rc-*; 8 tiếng khác vẫn dùng .cul/.voice/.steps cũ ===== */
.rc{--rc-g:linear-gradient(105deg,#1a9bdc 0%,#1565d5 58%,#0b3d91 100%);--rc-b:#1560c8;--rc-pale:#f2f7fd;--rc-line:#d6e4f7;--rc-ink:#0a1e3f;--rc-ink2:#3a4a63;color:var(--rc-ink)}
.rc section[id]{scroll-margin-top:84px}
.rc-wrap{max-width:1184px;margin:0 auto;padding-inline:32px;position:relative}
.rc-sec{position:relative;overflow:clip;padding:112px 0}
.rc-wm{position:absolute;top:44px;right:-8px;font-family:var(--en);font-weight:300;font-size:clamp(64px,10.4vw,150px);line-height:1;color:rgba(21,96,200,.08);pointer-events:none;white-space:nowrap}
.rc-lbl{display:block;font-family:var(--en);font-size:13px;font-weight:700;letter-spacing:.22em;color:var(--rc-b)}
.rc-h2{font-size:clamp(28px,3.2vw,38px);line-height:1.5;font-weight:700;color:var(--rc-ink)}
.rc-head{display:flex;flex-direction:column;gap:12px;margin-bottom:56px;max-width:640px;position:relative}
.rc-head p{font-size:16px;line-height:2;color:var(--rc-ink2)}
.rc-btn{display:inline-flex;align-items:stretch;min-height:56px;border-radius:6px;overflow:hidden;font-size:15px;font-weight:700;line-height:1.4;background:var(--accent);color:#fff;transition:background .25s}
.rc-btn span{display:flex;align-items:center;padding:0 26px}
.rc-btn i{font-style:normal;display:flex;align-items:center;justify-content:center;width:56px;border-left:1px solid rgba(255,255,255,.4)}
.rc-btn:hover{background:#1560c8}
.rc-btn.w{background:#fff;color:var(--accent)}.rc-btn.w i{border-left-color:var(--rc-line)}.rc-btn.w:hover{background:#e6f0fd}
.rc-btn.o{background:none;color:#fff;box-shadow:inset 0 0 0 1px #fff}.rc-btn.o:hover{background:rgba(255,255,255,.16)}
.rc-btn.g{background:var(--gold);color:var(--accent-d)}.rc-btn.g i{border-left-color:rgba(7,42,102,.35)}.rc-btn.g:hover{background:#ffb93f}
.rc a:focus-visible,.rc button:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
/* đầu trang */
.rc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.rc-hero{background:var(--rc-g);color:#fff;position:relative;overflow:clip;isolation:isolate}
.rc-hero::before{content:"";position:absolute;z-index:-1;right:-14vw;top:-34%;width:72vw;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.17),rgba(255,255,255,0));animation:rc-drift 16s ease-in-out infinite alternate}
.rc-hero-in{position:relative;z-index:1;max-width:1560px;margin:0 auto;min-height:min(calc(100vh - 70px),800px);padding:clamp(28px,4.5vw,64px) clamp(20px,6.5vw,104px) clamp(92px,11.5vw,176px);display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);align-items:center;gap:clamp(20px,4vw,64px)}
.rc-hero-tx{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:clamp(12px,1.6vw,22px)}
.rc-kw{display:flex;flex-wrap:wrap;align-items:center;gap:8px clamp(8px,1vw,14px)}
.rc-kw b{font-size:clamp(15px,min(2.5vw,5.4vh),36px);line-height:1.3;font-weight:700;letter-spacing:.06em;border:1px solid #fff;padding:.08em .42em}
.rc-kw i{font-style:normal;font-size:clamp(14px,min(1.8vw,4.6vh),24px);line-height:1}
.rc-eq{--e:clamp(28px,min(3.6vw,8vh),52px);display:flex;gap:calc(var(--e)*.24);margin-left:clamp(48px,13vw,200px)}
.rc-eq i{width:max(3px,calc(var(--e)*.1));height:var(--e);background:#fff;display:block;transform-origin:50% 0}
.rc-catch{font-size:clamp(30px,min(5.3vw,11.5vh),80px);line-height:1.24;font-weight:700;letter-spacing:.02em;color:#fff}
.rc-catch .ln{display:block}
.rc-catch small{font-size:.4em;letter-spacing:.04em}
.rc-hero-ph{position:relative;justify-self:end;width:min(100%,66vh,640px);aspect-ratio:1;transform:translateY(5%)}
.rc-hero-ph .d{position:absolute;top:-2%;left:-5%;width:26%;aspect-ratio:1;border-radius:50%;background:var(--gold)}
.rc-hero-ph .o{position:absolute;inset:-5%;border-radius:50%;border:1px solid rgba(255,255,255,.55)}
.rc-hero-ph .o::before{content:"";position:absolute;top:50%;right:-6px;width:11px;height:11px;margin-top:-6px;border-radius:50%;background:#fff}
.rc-hero-ph .c{position:absolute;inset:0;border-radius:50%;overflow:hidden}
.rc-hero-ph img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:center 62%}
.rc-mq{position:absolute;left:0;right:0;bottom:0;z-index:0;overflow:hidden;white-space:nowrap;pointer-events:none}
.rc-mq div{display:inline-flex;gap:.5em;font-family:var(--en);font-weight:300;font-size:clamp(56px,min(9.2vw,22vh),132px);line-height:1.2;color:rgba(255,255,255,.42);padding-bottom:clamp(6px,1vw,16px);animation:rc-mq 38s linear infinite}
@keyframes rc-mq{to{transform:translateX(-50%)}}
.rc-kw b{animation:rc-wipe .7s cubic-bezier(.2,.7,.2,1) .1s both}
.rc-kw b:nth-of-type(2){animation-delay:.26s}.rc-kw b:nth-of-type(3){animation-delay:.42s}
.rc-kw i{animation:rc-x .5s cubic-bezier(.3,1.5,.5,1) .34s both}.rc-kw i:nth-of-type(2){animation-delay:.5s}
.rc-eq i{animation:rc-eqg .45s cubic-bezier(.2,.7,.2,1) .66s both}.rc-eq i+i{animation-delay:.76s}
.rc-catch .ln{animation:rc-line .9s cubic-bezier(.2,.7,.2,1) .8s both}.rc-catch .ln+.ln{animation-delay:.94s}.rc-catch .ln+.ln+.ln{animation-delay:1.08s}
.rc-hero-ph .c{animation:rc-open 1.2s cubic-bezier(.3,.7,.2,1) .2s both}
.rc-hero-ph img{animation:rc-zoom 2.2s cubic-bezier(.2,.7,.2,1) .2s both}
.rc-hero-ph .d{animation:rc-pop .8s cubic-bezier(.3,1.5,.5,1) .7s both,rc-float 6s ease-in-out 1.5s infinite alternate}
.rc-hero-ph .o{animation:rc-fade 1.2s ease 1s both,rc-spin 28s linear infinite}
@keyframes rc-wipe{from{opacity:0;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(-2px)}}
@keyframes rc-x{from{opacity:0;transform:scale(0) rotate(-90deg)}to{opacity:1;transform:none}}
@keyframes rc-eqg{from{transform:scaleY(0)}to{transform:none}}
@keyframes rc-line{from{opacity:0;transform:translateY(.5em);clip-path:inset(0 -1em 100% -1em)}to{opacity:1;transform:none;clip-path:inset(-.4em -1em)}}
@keyframes rc-open{from{clip-path:circle(0 at 50% 50%)}to{clip-path:circle(75% at 50% 50%)}}
@keyframes rc-zoom{from{transform:scale(1.16)}to{transform:none}}
@keyframes rc-pop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:none}}
@keyframes rc-float{to{translate:0 -10%}}
@keyframes rc-fade{from{opacity:0}to{opacity:1}}
@keyframes rc-drift{to{transform:translate(-6vw,8%) scale(1.1)}}
html:not([lang=ja]) .rc-kw b{font-size:clamp(12px,min(1.45vw,3.6vh),22px);letter-spacing:0}
html:not([lang=ja]) .rc-catch{font-size:clamp(24px,min(3.5vw,8.4vh),52px);line-height:1.3;letter-spacing:0}
html:is([lang=my],[lang=km],[lang=si],[lang=bn],[lang=ne]) .rc-catch{line-height:1.6}
@media (max-height:520px) and (orientation:landscape){
  .rc-hero-in{min-height:0;padding-top:20px;padding-bottom:max(56px,15vh)}
  .rc-hero-ph{width:min(100%,64vh)}
  .rc-mq div{font-size:max(44px,16vh)}
}
@media (max-width:900px) and (orientation:portrait){
  .rc-hero-in{grid-template-columns:minmax(0,1fr);min-height:0;padding-top:clamp(32px,7vw,64px);padding-bottom:clamp(72px,14vw,128px);gap:clamp(30px,7vw,56px)}
  .rc-kw b{font-size:clamp(15px,4.4vw,32px)}.rc-kw i{font-size:clamp(14px,3.6vw,24px)}
  .rc-eq{--e:clamp(28px,7vw,52px)}
  .rc-catch{font-size:clamp(30px,9.4vw,76px)}
  .rc-hero-ph{justify-self:center;width:min(84%,560px);transform:none}
  .rc-mq div{font-size:clamp(56px,15vw,120px)}
  html:not([lang=ja]) .rc-kw b{font-size:clamp(11px,3vw,22px)}
  html:not([lang=ja]) .rc-catch{font-size:clamp(24px,6.4vw,50px)}
}
/* lời mở */
.rc-msg{background:var(--accent);color:#fff;padding:88px 0}
.rc-msg .rc-wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:40px 64px}
.rc-msg-tx{flex:1 1 520px;min-width:0}
.rc-msg-tx p{font-size:clamp(16px,1.35vw,19px);line-height:2.2;font-weight:500}
.rc-nat{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:22px;font-size:15px;line-height:1.8;font-weight:500}
.rc-nat b{font-size:14px;color:var(--accent-d);background:var(--gold);padding:4px 14px;border-radius:6px;line-height:1.6}
.rc-msg-bt{display:flex;flex-direction:column;gap:14px}
.rc-msg-bt .rc-btn{min-width:280px;min-height:64px;justify-content:space-between;font-size:16px}
.rc-msg-bt .rc-btn i{width:64px}
/* 3つの文化（軌道） */
.rc-ob{background:linear-gradient(135deg,#0b3d91 0%,#072a66 55%,#051b45 100%);color:#fff;isolation:isolate}
.rc-ob::before{content:"";position:absolute;z-index:-1;left:-6%;top:8%;width:min(920px,120vw);aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,rgba(30,111,214,.55),rgba(30,111,214,0));animation:rc-obg 5s ease-in-out infinite alternate}
.rc-ob-wm{position:absolute;z-index:-1;right:-1.5vw;bottom:-.24em;font-family:var(--en);font-weight:300;font-size:clamp(84px,16vw,230px);line-height:1;letter-spacing:.02em;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.14);white-space:nowrap;pointer-events:none}
.rc-ob-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px 56px;margin-bottom:28px}
.rc-ob-head>div{display:flex;flex-direction:column;gap:12px}
.rc-ob .rc-lbl{color:#ffd27a}
.rc-ob .rc-h2{color:#fff;font-size:clamp(26px,3.3vw,42px);line-height:1.4;letter-spacing:.02em}
.rc-ob-head p{font-size:15px;line-height:1.9;color:#d5e2f7;margin-bottom:8px}
.rc-ob-g{display:grid;grid-template-columns:minmax(0,600px) minmax(0,1fr);align-items:center;gap:clamp(32px,6vw,88px)}
.rc-ob-o{position:relative;width:100%;max-width:600px;aspect-ratio:1;justify-self:center}
.rc-ob-rg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.rc-ob-rg .r1{transform-origin:300px 300px;animation:rc-spin 46s linear infinite}
.rc-ob-rg .r2{transform-origin:300px 300px;animation:rc-spin 70s linear infinite reverse}
.rc-ob-pt{position:absolute;inset:0;transform:rotate(-90deg);transition:transform .8s cubic-bezier(.3,.8,.2,1)}
.rc-ob-pt span{position:absolute;left:68.67%;top:50%;width:8.33%;height:2px;margin-top:-1px;background:var(--gold)}
.rc-ob-g[data-i="1"] .rc-ob-pt{transform:rotate(30deg)}.rc-ob-g[data-i="2"] .rc-ob-pt{transform:rotate(150deg)}
.rc-ob-c{position:absolute;left:32.67%;top:32.67%;width:34.67%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 0 clamp(7px,1.1vw,14px) rgba(255,255,255,.1),0 30px 60px rgba(2,14,40,.45)}
.rc-ob-il{position:absolute;left:21%;top:21%;width:58%;height:58%;overflow:visible;opacity:0;transform:scale(.6);transition:opacity .3s,transform .5s cubic-bezier(.3,1.4,.5,1)}
.rc-ob-il.on{opacity:1;transform:none}
.rc-ob-il.il0 rect{transform-box:fill-box;transform-origin:50% 100%;animation:rc-obb 3.2s ease-in-out infinite}
.rc-ob-il.il0 rect:nth-child(2){animation-delay:.12s}.rc-ob-il.il0 rect:nth-child(3){animation-delay:.24s}.rc-ob-il.il0 rect:nth-child(4){animation-delay:.36s}.rc-ob-il.il0 rect:nth-child(5){animation-delay:.48s}
.rc-ob-il.il1 g{transform-origin:60px 60px;animation:rc-spin 12s linear infinite}
.rc-ob-il.il2 circle:nth-child(-n+3){transform-origin:60px 60px;animation:rc-obr 2.7s ease-out infinite}
.rc-ob-il.il2 circle:nth-child(2){animation-delay:.9s}.rc-ob-il.il2 circle:nth-child(3){animation-delay:1.8s}
.rc-ob-halo{position:absolute;left:39.33%;top:1%;width:21.33%;aspect-ratio:1;border-radius:50%;background:var(--gold);pointer-events:none;animation:rc-obh 2.4s ease-out infinite}
.rc-ob-n{position:absolute;width:21.33%;aspect-ratio:1;padding:6px;border-radius:50%;border:1.5px solid rgba(255,255,255,.5);background:#123f8f;color:#fff;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(1px,.4vw,4px);text-align:center;transition:background-color .35s,color .35s,border-color .35s,transform .45s cubic-bezier(.3,1.4,.5,1),box-shadow .35s}
.rc-ob-n.n0,.rc-ob-g[data-i="0"] .rc-ob-halo{left:39.33%;top:1%}
.rc-ob-n.n1,.rc-ob-g[data-i="1"] .rc-ob-halo{left:72.5%;top:58.5%}
.rc-ob-n.n2,.rc-ob-g[data-i="2"] .rc-ob-halo{left:6.17%;top:58.5%}
.rc-ob-n span{font-family:var(--en);font-size:clamp(10px,1.1vw,13px);font-weight:700;letter-spacing:.14em;line-height:1.2}
.rc-ob-n b{font-size:clamp(11px,1.55vw,20px);line-height:1.25;font-weight:700;overflow-wrap:anywhere}
.rc-ob-n.n1 b{font-size:clamp(9.5px,1.2vw,15px)}
.rc-ob-n:hover{background:#1a53b4}
.rc-ob-n.on{background:var(--gold);border-color:var(--gold);color:var(--accent-d);transform:scale(1.14);box-shadow:0 16px 36px rgba(2,14,40,.45)}
.rc-ob-tx{min-width:0;display:flex;flex-direction:column;gap:36px}
.rc-ob-ps{display:grid}
.rc-ob-p{grid-area:1/1;display:flex;flex-direction:column;gap:16px;opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}
.rc-ob-p.on{opacity:1;visibility:visible;transition:opacity .3s}
.rc-ob-p.on>*{animation:rc-obi .6s cubic-bezier(.2,.7,.2,1) both}
.rc-ob-p.on>:nth-child(2){animation-delay:.06s}.rc-ob-p.on>:nth-child(3){animation-delay:.12s}.rc-ob-p.on>:nth-child(4){animation-delay:.18s}
.rc-ob-p .n{font-family:var(--en);font-weight:300;font-size:clamp(84px,9vw,128px);line-height:1;color:transparent;-webkit-text-stroke:1.5px #ffd27a}
.rc-ob-p em{font-style:normal;font-family:var(--en);font-size:14px;font-weight:700;letter-spacing:.24em;line-height:1.5;color:#ffd27a}
.rc-ob-p h3{font-size:clamp(34px,4.1vw,58px);line-height:1.3;font-weight:700;color:#fff}
.rc-ob-p p{font-size:clamp(15px,1.25vw,17px);line-height:2;max-width:500px;color:#fff}
.rc-ob-nav{display:flex;flex-wrap:wrap;align-items:center;gap:16px}
.rc-ob-nav button{width:56px;height:56px;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);background:none;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background-color .25s}
.rc-ob-nav button:hover{background:rgba(255,255,255,.16)}
.rc-ob-nav button+button{border-color:var(--gold);background:var(--gold);color:var(--accent-d)}
.rc-ob-nav button+button:hover{background:#ffb93f}
.rc-ob-nav .sg{display:flex;gap:8px;margin-left:16px}
.rc-ob-nav .sg i{display:block;width:48px;height:4px;border-radius:2px;background:rgba(255,255,255,.3);transition:background-color .4s}
.rc-ob-nav .sg i.on{background:var(--gold)}
.rc-ob-nav .ct{margin-left:8px;font-family:var(--en);font-size:15px;letter-spacing:.12em}
.rc-ob-nav .ct b{font-size:22px}
@keyframes rc-obg{from{opacity:.55}to{opacity:1}}
@keyframes rc-obb{0%,100%{transform:scaleY(.5)}40%,75%{transform:scaleY(1)}}
@keyframes rc-obr{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1);opacity:0}}
@keyframes rc-obh{0%{transform:scale(1);opacity:.5}100%{transform:scale(1.7);opacity:0}}
@keyframes rc-obi{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
html:not([lang=ja]) .rc-ob-n b,html:not([lang=ja]) .rc-ob-n.n1 b{font-size:clamp(9px,1.05vw,13px);line-height:1.2}
html:not([lang=ja]) .rc-ob-p h3{font-size:clamp(28px,3.2vw,44px)}
html:not(.js) .rc-ob-o,html:not(.js) .rc-ob-nav{display:none}
html:not(.js) .rc-ob-g{grid-template-columns:minmax(0,1fr)}
html:not(.js) .rc-ob-p{grid-area:auto;opacity:1;visibility:visible;margin-bottom:32px}
@media (max-width:1000px){
  .rc-ob-g{grid-template-columns:minmax(0,44%) minmax(0,1fr);gap:clamp(24px,4vw,40px)}
  .rc-ob-tx{gap:24px}
  .rc-ob-p{gap:10px}
  .rc-ob-p .n{font-size:64px}
  .rc-ob-p p{line-height:1.9}
  html:not([lang=ja]) .rc-ob-n b{display:none}
  html:not([lang=ja]) .rc-ob-n span{font-size:clamp(13px,2vw,17px)}
  .rc-ob-nav{gap:12px}
  .rc-ob-nav button{width:48px;height:48px}
  .rc-ob-nav .sg{margin-left:4px;gap:6px}.rc-ob-nav .sg i{width:24px}
  .rc-ob-nav .ct{margin-left:2px}
}
@media (max-width:700px){
  .rc-ob-g{grid-template-columns:minmax(0,1fr);gap:36px}
  .rc-ob-o{max-width:min(440px,100%)}
  .rc-ob-n,.rc-ob-halo{width:24%}
  .rc-ob-n.n0,.rc-ob-g[data-i="0"] .rc-ob-halo{left:38%;top:-.4%}
  .rc-ob-n.n1,.rc-ob-g[data-i="1"] .rc-ob-halo{left:71.2%;top:57.2%}
  .rc-ob-n.n2,.rc-ob-g[data-i="2"] .rc-ob-halo{left:4.8%;top:57.2%}
  .rc-ob-n span{font-size:clamp(10px,2.4vw,13px)}
  .rc-ob-n b{font-size:clamp(12px,3.6vw,19px)}
  .rc-ob-n.n1 b{font-size:clamp(9.5px,2.7vw,14px)}
  html:not([lang=ja]) .rc-ob-n span{font-size:17px}
  .rc-ob-p .n{font-size:72px}
}
@keyframes rc-spin{to{transform:rotate(360deg)}}
/* 先輩の声 */
.rc-iv{background:#1565d5;color:#fff}
.rc-iv .rc-wm{color:rgba(255,255,255,.1)}
.rc-iv .rc-lbl,.rc-iv .rc-h2,.rc-iv .rc-head p{color:#fff}
.rc-iv .rc-head p{font-weight:500}
.rc-sl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));gap:48px 72px;align-items:center;animation:rc-iv .55s cubic-bezier(.2,.7,.2,1) both}
.rc-sl[hidden]{display:none}
.rc-sl+.rc-sl{margin-top:64px}
html.js .rc-sl+.rc-sl{margin-top:0}
.rc-sl .ph{display:flex;justify-content:center;padding:24px 0}
.rc-sl .ph img{width:min(380px,84%);height:auto;aspect-ratio:4/5;object-fit:cover;object-position:center top;transform:rotate(-4deg);box-shadow:0 28px 56px rgba(5,27,69,.35)}
.rc-sl .tx{display:flex;flex-direction:column;gap:16px;align-items:flex-start}
.rc-sl h3{font-size:clamp(20px,2vw,26px);line-height:1.6;font-weight:700;color:#fff}
.rc-sl .mt{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.rc-sl .mt b{font-size:13px;line-height:1.7;border:1px dashed #fff;padding:2px 12px}
.rc-sl .mt span{font-family:var(--en);font-size:14px;font-weight:500;line-height:1.5}
.rc-sl .nm{font-size:28px;line-height:1.4;font-weight:700;letter-spacing:.06em}
.rc-sl p{font-size:15px;line-height:1.9;font-weight:500}
@keyframes rc-iv{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.rc-nav{display:flex;align-items:center;justify-content:center;gap:24px;margin-top:48px}
.rc-nav button{width:56px;height:56px;border-radius:50%;border:0;background:#fff;color:var(--accent);font:700 22px/1 var(--en);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .25s}
.rc-nav button:hover{transform:scale(1.08)}
.rc-nav span{font-family:var(--en);font-size:16px;font-weight:700;letter-spacing:.1em;min-width:64px;text-align:center}
html:not(.js) .rc-nav{display:none}
/* キャリアパス */
.rc-cp{background:var(--rc-pale)}
.rc-cp .rc-h2{color:var(--rc-b)}
.rc-cp .rc-head p{color:var(--rc-ink)}
.rc-cp-g{display:grid;grid-template-columns:repeat(3,1fr);gap:24px 36px;position:relative}
.rc-cp-g>div{position:relative;background:#fff;padding:36px 26px;display:flex;flex-direction:column;gap:14px}
.rc-cp-g>div:not(:last-child)::after{content:"";position:absolute;right:-27px;top:50%;margin-top:-11px;border-top:11px solid transparent;border-bottom:11px solid transparent;border-left:16px solid var(--blue)}
.rc-cp-y{display:flex;flex-direction:column;align-items:center;text-align:center;font-size:18px;font-weight:700;line-height:1.6}
.rc-cp-y b{font-size:26px;line-height:1.3;color:var(--rc-b)}
.rc-cp-g h3{margin-top:4px;font-size:17px;line-height:1.6;font-weight:700}
.rc-cp-g p{font-size:15px;line-height:1.9}
/* 数字 */
.rc-data{background:linear-gradient(115deg,#0b3d91 0%,#1565d5 100%);color:#fff;padding:88px 0}
.rc-data-h{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px;margin-bottom:36px}
.rc-data-h h2{font-size:clamp(26px,2.9vw,34px);line-height:1.5;font-weight:700}
.rc-data-h small{font-size:13px}
.rc-data-g{display:grid;grid-template-columns:repeat(3,1fr)}
.rc-data-g>div{padding:8px 32px;border-left:1px solid rgba(255,255,255,.4)}
.rc-data-g>div:first-child{padding-left:0;border-left:0}
.rc-data-g span{display:block;font-size:15px;font-weight:700;line-height:1.6}
.rc-data-g b{display:block;font-family:var(--en);font-weight:700;font-size:clamp(34px,5.3vw,76px);line-height:1.1}
.rc-data-g b i{font-style:normal;color:var(--gold)}
.rc-data-g b i.jp{font-family:var(--jp);font-size:.42em;margin-left:3px}
/* 募集要項 */
.rc-req{background:var(--rc-pale)}
.rc-panel{background:#fff;border-radius:24px;padding:8px 48px;position:relative}
.rc-panel .dl{border-top:0}
.rc-panel .dl>div:last-child{border-bottom:0}
.rc-panel .dl dt{color:var(--accent);font-weight:700}
.rc-panel .dl>div{border-bottom-color:var(--rc-line)}
/* 選考の流れ */
.rc-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;position:relative}
.rc-steps li{background:var(--rc-pale);border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:10px}
.rc-steps li>b{display:flex;align-items:center;gap:12px;font-family:var(--en);font-size:12px;letter-spacing:.2em;color:var(--rc-b)}
.rc-steps li>b i{font-style:normal;width:44px;height:44px;border-radius:50%;background:var(--rc-b);color:#fff;font-size:16px;letter-spacing:0;display:flex;align-items:center;justify-content:center}
.rc-steps h3{margin-top:6px;font-size:20px;line-height:1.4;font-weight:700}
.rc-steps p{font-size:14px;line-height:1.8;color:var(--rc-ink2)}
/* 応募 */
.rc-entry{background:linear-gradient(115deg,#0b3d91 0%,#1565d5 100%);color:#fff;padding:104px 0;text-align:center}
.rc-entry .rc-wrap{display:flex;flex-direction:column;align-items:center;gap:20px}
.rc-entry .rc-lbl,.rc-entry .rc-h2{color:#fff}
.rc-entry p{font-size:16px;font-weight:500}
.rc-entry-a{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px 32px;margin-top:8px}
.rc-entry-a .tel{font-family:var(--en);font-weight:700;font-size:clamp(30px,3.4vw,38px);line-height:1.2;color:#fff;min-height:48px;display:inline-flex;align-items:center}
.rc-entry-a .rc-btn{min-height:60px;font-size:16px}
.rc-entry-a .rc-btn i{width:60px}
/* 8 tiếng nước ngoài: chữ Latin / chữ ghép dài hơn chữ Nhật → cỡ nhỏ hơn, không giãn chữ */
html:not([lang=ja]) .rc-sl .nm{letter-spacing:0}
html:not([lang=ja]) .rc-cp-y b{font-size:22px}
html:not([lang=ja]) .rc-msg-tx p{line-height:2}
@media (max-width:860px){
  .rc-wrap{padding-inline:20px}
  .rc-sec{padding:72px 0}
  .rc-head{margin-bottom:36px}
  .rc-msg{padding:60px 0}
  .rc-msg-tx p br{display:none}
  .rc-msg-bt{width:100%}.rc-msg-bt .rc-btn{min-width:0}
  .rc-sl{gap:20px}
  .rc-sl .ph{padding:12px 0 20px}
  .rc-sl .nm{font-size:24px}
  .rc-nav{margin-top:32px}
  .rc-cp-g{grid-template-columns:1fr;gap:40px}
  .rc-cp-g>div:not(:last-child)::after{right:auto;left:50%;top:auto;bottom:-29px;margin:0 0 0 -11px;border-left:11px solid transparent;border-right:11px solid transparent;border-top:16px solid var(--blue);border-bottom:0}
  .rc-data{padding:60px 0}
  .rc-data-g>div{padding:6px 12px}
  .rc-data-g span{font-size:12px}
  .rc-panel{padding:4px 20px;border-radius:16px}
    .rc-steps{grid-template-columns:1fr 1fr;gap:14px}
  .rc-steps li{padding:22px 18px}
  .rc-entry{padding:72px 0}
}
@media (max-width:520px){.rc-steps{grid-template-columns:1fr}.rc-entry-a .rc-btn span{padding:0 18px}}
@media (prefers-reduced-motion:reduce){.rc-hero::before,.rc-hero *,.rc-ob::before,.rc-ob *,.rc-sl{animation:none!important}.rc-ob *,.rc-nav button{transition:none!important}}
/* 2026-12-12 RECRUIT: lời nhắn dưới hero (nền sáng, chữ gạch vàng) + 先輩の声 kiểu băng chuyền nền vân hạt + 数字 ô trắng + 募集要項 dạng thẻ + 選考 nối mũi tên + 応募 ảnh phủ */
.rc-msg{background:var(--rc-g);padding:124px 0 132px}
.rc-msg .rc-wrap{display:block}
.rc-msg-tx{margin-left:clamp(0px,10vw,150px);max-width:880px}
.rc-msg-tx p{font-size:19px;line-height:1.75;font-weight:700;letter-spacing:.14em;margin:0 0 30px;text-shadow:0 1px 2px rgba(7,42,102,.22)}
.rc-mk{border-bottom:4px solid #ffc83d;padding-bottom:2px}
.rc-msg .rc-nat{margin-top:6px}
.rc-msg-bt{flex-direction:row;flex-wrap:wrap;gap:14px 16px;margin:40px 0 0 clamp(0px,10vw,150px)}
.rc-msg-bt .rc-btn{min-width:264px}
html:not([lang=ja]) .rc-msg-tx p{font-size:18px;line-height:1.8;letter-spacing:.01em;font-weight:600;margin-bottom:24px}
html:is([lang=my],[lang=km],[lang=si],[lang=bn],[lang=ne]) .rc-msg-tx p{line-height:2.1}
.rc-iv{background:#1b74d9 linear-gradient(120deg,#2a93e2 0%,#1b74d9 45%,#1565d5 100%);border-radius:0 0 56px 56px;z-index:1}
.rc-iv::before{content:"";position:absolute;inset:0;background:url(../img/rc-grain.webp) 0 0/180px 180px;opacity:.5;pointer-events:none}
.rc-iv+.rc-cp{margin-top:-56px;padding-top:168px}
.rc-iv .rc-head p{line-height:2.1}
.rc-sls.on{position:relative;height:497px}
.rc-sls.on .rc-sl{position:absolute;left:50%;top:0;width:720px;height:497px;display:flex;align-items:center;gap:28px;margin:0;animation:none;transform:translateX(-50%) scale(.38);opacity:0;visibility:hidden;transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .45s,visibility 0s .8s}
.rc-sls.on .rc-sl .ph{flex:none;width:416px;height:497px;padding:0;display:block;border-radius:4px;overflow:hidden;box-shadow:0 18px 40px rgba(7,42,102,.28);transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.rc-sls.on .rc-sl .ph img{width:100%;height:100%;aspect-ratio:auto;object-fit:cover;object-position:center top;transform:none;box-shadow:none}
.rc-sls.on .rc-sl .tx{flex:1;min-width:0;gap:0}
.rc-sls.on .rc-sl h3{font-size:21px;line-height:1.75;letter-spacing:.04em}
.rc-sls.on .rc-sl .mt{margin-top:22px}
.rc-sls.on .rc-sl .mt b{font-size:12px;border-radius:3px;font-weight:500}
.rc-sls.on .rc-sl .nm{font-size:22px;margin-top:8px}
.rc-sls.on .rc-sl .tx>p{display:none}
.rc-sls.on .rc-sl.is-cur{transform:translateX(-50%);opacity:1;visibility:visible;z-index:2;transition-delay:0s}
.rc-sls.on .rc-sl.is-prev,.rc-sls.on .rc-sl.is-next{opacity:1;visibility:visible;cursor:pointer;z-index:1;transition-delay:0s}
.rc-sls.on .rc-sl.is-prev{transform:translateX(calc(-50% - min(712px,50vw - 8px))) scale(.38)}
.rc-sls.on .rc-sl.is-next{transform:translateX(calc(-50% + min(712px,50vw - 8px))) scale(.38)}
.rc-sls.on .rc-sl.is-prev .ph{transform:rotate(-8deg)}
.rc-sls.on .rc-sl.is-next .ph{transform:rotate(8deg)}
.rc button.rc-btn{border:0;font-family:inherit;cursor:pointer;padding:0}
.rc-iv-more{margin-top:32px;min-width:220px;justify-content:space-between;font-size:14px}
.rc-iv-nb{position:absolute;top:50%;margin-top:-22px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:var(--accent-d);font:700 20px/1 var(--en);cursor:pointer;z-index:3;display:flex;align-items:center;justify-content:center;transition:transform .25s}
.rc-iv-nb:hover{transform:scale(1.12)}
.rc-iv-nb.p{left:max(0px,calc(50% - 512px))}.rc-iv-nb.n{right:max(0px,calc(50% - 512px))}
.rc-iv-full{max-width:720px;margin:36px auto 0;padding:26px 32px;background:rgba(7,42,102,.3);border-radius:8px;animation:rc-fade .4s both}
.rc-iv-full[hidden]{display:none}
.rc-iv-full p{font-size:15px;line-height:2;font-weight:500;color:#fff}
.rc-iv .rc-nav{flex-direction:column;align-items:stretch;gap:10px;max-width:797px;margin:72px auto 0}
.rc-iv-bar{height:4px;border-radius:2px;background:rgba(255,255,255,.3);overflow:hidden}
.rc-iv-bar i{display:block;height:100%;width:0;background:#fff;transition:width .6s}
.rc-iv .rc-nav span{text-align:right;font-size:13px;font-weight:500;letter-spacing:.12em}
html:not([lang=ja]) .rc-sls.on .rc-sl h3{font-size:18px;line-height:1.6;letter-spacing:0}
.rc-data{background:#072a66;padding:96px 0}
.rc-data-g{gap:16px}
.rc-data-g>div,.rc-data-g>div:first-child{background:#fff;color:#072a66;padding:26px 24px 22px;border:0}
.rc-data-g>div::before{content:"";display:block;width:36px;height:36px;margin-bottom:10px;background:center/contain no-repeat}
.rc-data-g>div:nth-child(1)::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none' stroke='%231565d5' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM24 12h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1v3l-4-3h-4'/%3E%3C/svg%3E")}
.rc-data-g>div:nth-child(2)::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none' stroke='%231565d5' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='4'/%3E%3Ccircle cx='22' cy='12' r='3.2'/%3E%3Cpath d='M3 27c0-4.6 3.4-7.5 8-7.5s8 2.9 8 7.5M21 19.6c4.6-.6 8 2 8 6.4'/%3E%3C/svg%3E")}
.rc-data-g>div:nth-child(3)::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none' stroke='%231565d5' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 13l7-5 5 3 5-3 7 5-12 11z'/%3E%3Cpath d='M11 16l5 4 5-4'/%3E%3C/svg%3E")}
.rc-data-g span{font-size:13px}
.rc-data-g b{font-weight:500;font-size:clamp(32px,4.6vw,54px);line-height:1.15}
.rc-data-h small{color:#c9d8ee}
.rc-panel{background:none;padding:0;border-radius:0;display:flex;flex-direction:column;align-items:center}
.rc-panel .dl.req{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;width:100%}
.rc-panel .dl.req>div{display:block;background:#fff;padding:24px 28px;border:0;font-size:16px;line-height:1.8}
.rc-panel .dl.req dt{font-size:12px;letter-spacing:.08em;color:var(--rc-b);margin-bottom:4px}
.rc-panel .dl.req>div:nth-child(-n+8) dd{font-weight:700}
.rc-panel .dl.req>div:first-child{grid-column:1/-1;background:none;padding:0 0 14px;position:relative}
.rc-panel .dl.req>div:first-child dt{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.rc-panel .dl.req .pos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.rc-panel .dl.req .pos span{display:flex;flex-direction:column;gap:6px;background:#1565d5;color:#fff;padding:28px}
.rc-panel .dl.req .pos b{font-size:18px;line-height:1.6}
.rc-panel .dl.req .pos small{color:#fff;margin:0;font-size:13.5px;font-weight:500;line-height:1.7}
.rc-panel .dl.req>div:nth-child(8){grid-column:1/-1}
.rc-panel .dl.req>div:nth-child(8) dd{font-size:19px}
.rc-panel .dl.req>div:nth-child(n+9){grid-column:1/-1;display:grid;grid-template-columns:220px minmax(0,1fr);gap:24px}
.rc-panel .dl.req.cl>div:nth-child(n+9){display:none}
.rc-req-all{margin-top:28px;background:var(--accent-d);min-width:300px;justify-content:space-between}
.rc-req-all:hover{background:#0b3d91}
.rc-steps{gap:0}
.rc-steps li{background:none;border-radius:0;padding:0 24px 0 0;position:relative;gap:6px}
.rc-steps li>b{gap:14px}
.rc-steps li>b i{width:60px;height:60px;flex:none;background:var(--accent-d);font-size:20px;font-weight:500}
.rc-steps li:not(:last-child)>b::after{content:"";flex:1;min-width:10px;height:2px;background:var(--rc-b)}
.rc-steps li:not(:last-child)::after{content:"";position:absolute;right:15px;top:24px;border-left:9px solid var(--rc-b);border-top:6px solid transparent;border-bottom:6px solid transparent}
.rc-steps li:last-child>b i{background:var(--gold);color:var(--accent-d)}
.rc-steps h3{margin-top:14px}
.rc-mv{background:var(--rc-pale)}
.rc-mv video{display:block;width:100%;max-width:1040px;height:auto;aspect-ratio:16/9;margin:0 auto;background:#0b2a66;border-radius:12px;box-shadow:0 18px 40px rgba(7,42,102,.16)}
.rc-entry{background:linear-gradient(rgba(11,61,145,.8),rgba(11,61,145,.8)),url(../img/recruit-team.jpg) center 42%/cover no-repeat;padding:112px 0}
@media (max-width:860px){
  .rc-msg{padding:68px 0 76px}
  .rc-msg-tx,.rc-msg-bt{margin-left:0}
  .rc-msg-tx p{font-size:16px;letter-spacing:.06em;margin-bottom:20px}
  html:not([lang=ja]) .rc-msg-tx p{font-size:16px;margin-bottom:18px}
  .rc-msg-bt{margin-top:28px}
  .rc-iv{border-radius:0 0 32px 32px}
  .rc-iv+.rc-cp{margin-top:-32px;padding-top:104px}
  .rc-sls.on{height:auto}
  .rc-sls.on .rc-sl,.rc-sls.on .rc-sl.is-prev,.rc-sls.on .rc-sl.is-next{display:none}
  .rc-sls.on .rc-sl.is-cur{display:flex;position:relative;left:auto;width:auto;height:auto;transform:none;flex-direction:column;align-items:flex-start;gap:24px;animation:rc-iv .55s cubic-bezier(.2,.7,.2,1) both}
  .rc-sls.on .rc-sl .ph{width:min(340px,100%);height:auto;aspect-ratio:5/6;align-self:center}
  .rc-sls.on .rc-sl h3{font-size:19px}
  .rc-iv-nb{top:min(204px,calc((100vw - 40px)*.6));}
  .rc-iv-nb.p{left:-6px}.rc-iv-nb.n{right:-6px}
  .rc-iv-full{padding:20px}
  .rc-iv .rc-nav{margin-top:40px}
  .rc-data{padding:64px 0}
  .rc-data-g{gap:8px}
  .rc-data-g>div,.rc-data-g>div:first-child{padding:16px 12px 14px}
  .rc-data-g>div::before{width:28px;height:28px}
  .rc-panel .dl.req,.rc-panel .dl.req .pos{grid-template-columns:1fr}
  .rc-panel .dl.req>div{padding:18px 20px}
  .rc-panel .dl.req .pos{gap:8px}.rc-panel .dl.req .pos span{padding:20px}
  .rc-panel .dl.req>div:nth-child(n+9){grid-template-columns:1fr;gap:4px}
  .rc-steps{gap:32px 0}
  .rc-steps li{padding:0 16px 0 0}
  .rc-steps li:not(:last-child)::after{right:7px}
  .rc-steps li:nth-child(2)>b::after,.rc-steps li:nth-child(2)::after{display:none}
  .rc-entry{padding:76px 0}
}
@media (max-width:520px){.rc-steps li>b::after,.rc-steps li::after{display:none!important}.rc-req-all{min-width:0;width:100%}}
@media (prefers-reduced-motion:reduce){.rc-sls.on .rc-sl,.rc-sls.on .rc-sl .ph,.rc-iv-bar i,.rc-iv-nb{transition:none!important}.rc-sls.on .rc-sl.is-cur,.rc-iv-full{animation:none!important}}
`;
fs.writeFileSync(path.join(OUT,'css/site.css'), css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s*\n\s*/g,'').replace(/\s*([{};:,>])\s*/g,'$1').replace(/;}/g,'}'));

// ---------- JS ----------
const js = `
(function(){
  /* v8: đánh dấu trước khi quan sát */
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* RECRUIT: 3つの文化 (quỹ đạo, 2026-12-11) + 先輩の声 (lật từng người) */
  var ob=document.querySelector('.rc-ob-g');
  if(ob){(function(){
    var q=function(x){return [].slice.call(ob.querySelectorAll(x));},on=q('.rc-ob-n'),op=q('.rc-ob-p'),oi=q('.rc-ob-il'),og=q('.rc-ob-nav .sg i'),pt=ob.querySelector('.rc-ob-pt'),ct=ob.querySelector('.rc-ob-nav .ct b'),cur=0,turn=0,tm=0;
    function set(i){if(i===cur)return;if(i<cur)turn++;cur=i;ob.setAttribute('data-i',i);
      [on,op,oi,og].forEach(function(a){a.forEach(function(e,k){e.classList.toggle('on',k===i);});});
      on.forEach(function(e,k){e.setAttribute('aria-pressed',k===i?'true':'false');});
      if(pt)pt.style.transform='rotate('+(-90+i*120+turn*360)+'deg)';if(ct)ct.textContent='0'+(i+1);}
    function stop(){if(tm){clearInterval(tm);tm=0;}}
    on.forEach(function(e,k){e.addEventListener('click',function(){stop();set(k);});});
    q('.rc-ob-nav button').forEach(function(b){b.addEventListener('click',function(){stop();set((cur+(+b.getAttribute('data-d'))+3)%3);});});
    if(!RM)tm=setInterval(function(){if(!document.hidden)set((cur+1)%3);},4800);
  })();}
  /* 2026-12-12 先輩の声: băng chuyền (người đang xem ở giữa, hai người kề thu nhỏ nghiêng hai mép) + 続きを読む mở lời kể; 募集要項: 5 mục dài gập lại */
  var RL=document.documentElement.lang||'ja',RT={more:{ja:'続きを読む',en:'Read more',vi:'Đọc tiếp',id:'Baca selengkapnya',my:'ဆက်ဖတ်ရန်',bn:'আরও পড়ুন',si:'තවත් කියවන්න',ne:'थप पढ्नुहोस्',km:'អានបន្ត'},close:{ja:'閉じる',en:'Close',vi:'Thu gọn',id:'Tutup',my:'ပိတ်ရန်',bn:'বন্ধ করুন',si:'වසන්න',ne:'बन्द गर्नुहोस्',km:'បិទ'},all:{ja:'募集要項をすべて見る',en:'See all conditions',vi:'Xem toàn bộ điều kiện',id:'Lihat semua ketentuan',my:'အခြေအနေအားလုံးကို ကြည့်ရန်',bn:'সব শর্ত দেখুন',si:'සියලු කොන්දේසි බලන්න',ne:'सबै सर्तहरू हेर्नुहोस्',km:'មើលលក្ខខណ្ឌទាំងអស់'}};
  var rt=function(k){return RT[k][RL]||RT[k].en;};
  var sls=[].slice.call(document.querySelectorAll('.rc-sl')),rnav=document.querySelector('.rc-nav'),sbox=document.querySelector('.rc-sls');
  if(sls.length&&rnav&&sbox){(function(){
    var n=sls.length,si=0,sn=rnav.querySelector('b'),full=document.createElement('div'),bar=document.createElement('div'),fill=document.createElement('i'),mb=[];
    full.className='rc-iv-full';full.hidden=true;full.setAttribute('aria-live','polite');sbox.parentNode.insertBefore(full,rnav);
    bar.className='rc-iv-bar';bar.setAttribute('aria-hidden','true');bar.appendChild(fill);rnav.insertBefore(bar,rnav.firstChild);
    sbox.removeAttribute('aria-live');
    function shut(){full.hidden=true;full.innerHTML='';mb.forEach(function(x){x.setAttribute('aria-expanded','false');x.firstChild.textContent=rt('more');});}
    function sgo(k){si=(k+n)%n;shut();sls.forEach(function(e,i){var d=(i-si+n)%n;e.classList.toggle('is-cur',d===0);e.classList.toggle('is-next',n>1&&d===1);e.classList.toggle('is-prev',n>2&&d===n-1);
      if(d===0)e.removeAttribute('aria-hidden');else e.setAttribute('aria-hidden','true');var x=e.querySelector('.rc-iv-more');if(x)x.tabIndex=d===0?0:-1;});
      if(sn)sn.textContent=si+1;fill.style.width=((si+1)/n*100)+'%';}
    sls.forEach(function(e,i){var p=e.querySelector('.tx>p'),tx=e.querySelector('.tx');
      if(p&&tx){var x=document.createElement('button');x.type='button';x.className='rc-btn o rc-iv-more';x.innerHTML='<span></span><i aria-hidden="true">→</i>';
        x.addEventListener('click',function(ev){ev.stopPropagation();if(i!==si){sgo(i);return;}
          if(full.hidden){full.innerHTML='';full.appendChild(p.cloneNode(true));full.hidden=false;x.setAttribute('aria-expanded','true');x.firstChild.textContent=rt('close');}else shut();});
        tx.appendChild(x);mb.push(x);}
      e.addEventListener('click',function(){if(i!==si)sgo(i);});});
    [].forEach.call(rnav.querySelectorAll('button'),function(x){var d=+x.getAttribute('data-d');x.className='rc-iv-nb '+(d<0?'p':'n');sbox.appendChild(x);x.addEventListener('click',function(){sgo(si+d);});});
    sbox.classList.add('on');sgo(0);
  })();}
  var rq=document.querySelector('.rc-panel .dl.req');
  if(rq&&rq.children.length>8&&location.hash!=='#req-all'){rq.classList.add('cl');var rqb=document.createElement('button');rqb.type='button';rqb.className='rc-btn rc-req-all';rqb.innerHTML='<span></span><i aria-hidden="true">＋</i>';rqb.firstChild.textContent=rt('all');
    rqb.addEventListener('click',function(){rq.classList.remove('cl');rqb.parentNode.removeChild(rqb);});rq.parentNode.appendChild(rqb);}
  [].forEach.call(document.querySelectorAll('.sec-head .en, .side>.en, .ph .phh .en, .cbox .en'),function(e){e.classList.add('chars');});
  /* ảnh hé mở: phần tử bị clip-path che kín thì IntersectionObserver không thấy → quan sát phần tử cha */
  var wipes=[].slice.call(document.querySelectorAll('.cul .ph-col, .msg-ph, .svc img.photo, .voice .vph, .teamph .tp'));
  wipes.forEach(function(e){e.classList.add('wipe');});
  if('IntersectionObserver' in window){var wio=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target._wipe.classList.add('in');wio.unobserve(x.target);}});},{rootMargin:'0px 0px -10% 0px'});
    wipes.forEach(function(e){e.parentNode._wipe=e;wio.observe(e.parentNode);});} else wipes.forEach(function(e){e.classList.add('in');});
  /* fade-in khi cuộn */
  var sel='.crow, .art>*, .reasons .rs, .sysck li, .vcat>div, .ctable-wrap, .kstats>div, .ccard, .ckpi>div, .chead>*, .cvoice, .illu, .sec-head>*, .fstats>div, .froutes>div, .fwork>div, .frules>div, .fcareer>div, .fnotice, .fnew, .froad .ln, .fnote,.row, .prow, .nitem, .blk .lbl, .two>*, .vals>div, .flow>div, .sdg>div, .svc .num, .svc .g>*, .dl>div, .cbox, .ph .en, .ph .ja-lb, .ph .dots, .tabs, .lead28, .lead16, .message>.wrap>*, .band, .msg-body, .form>*, .filters, .pager, .more-r, .vs, .vlbl, .chars, .slant, .ftile, .sup10>div, .jobs4>div, .faq, .fnav, .pic, .cul>*, .voice>*, .steps>div, .strip img, .req>div, .rc-in';
  var SP=matchMedia('(max-width:860px)').matches;
  var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !(SP&&e.matches('.hero .sl.on img'));});
  els.forEach(function(e){e.classList.add('fx');});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var e=x.target;var sib=[].slice.call(e.parentNode.children).filter(function(c){return c.classList.contains('fx')&&!c.classList.contains('in');});var i=sib.indexOf(e);e.style.transitionDelay=(Math.max(0,i)*90)+'ms';e.classList.add('in');io.unobserve(e);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.05});
    els.forEach(function(e){io.observe(e);});
  } else { els.forEach(function(e){e.classList.add('in');}); }
  /* tách chữ: hero + tiêu đề mission */
  /* 2026-12-06 chữ Myanmar/Bengali/Sinhala/Nepal/Khmer: tách từng ký tự làm vỡ chữ ghép → giữ nguyên cả từ */
  var CX=/^(my|bn|si|ne|km)$/.test(document.documentElement.lang);
  function split(el,base,step){var i=0;function chars(t,f){(CX?[t]:t.split('')).forEach(function(ch){var sp=document.createElement('span');sp.className='ch';sp.textContent=ch===' '?'\u00a0':ch;sp.style.animationDelay=(base+i*step)+'ms';i++;f.appendChild(sp);});}
  function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/( +)/).forEach(function(part){if(!part)return;if(/^ +$/.test(part)){chars(part,f);return;}var w=document.createElement('span');w.className='w';chars(part,w);f.appendChild(w);});n.replaceChild(f,c);}else if(c.nodeType===1&&c.tagName!=='BR'){walk(c);}});}walk(el);}
  var h=document.querySelector('.hero h1'); if(h) split(h,1000,45);
  document.querySelectorAll('.chars').forEach(function(e){split(e,0,40);});
  /* nút: nhân đôi chữ cho hiệu ứng trượt */
  document.querySelectorAll('.pill').forEach(function(p){var c=p.querySelector('.circ');var txt='';[].slice.call(p.childNodes).forEach(function(n){if(n.nodeType===3){txt+=n.textContent;p.removeChild(n);}});txt=txt.trim();if(!txt)return;var t=document.createElement('span');t.className='tx';t.innerHTML='<span>'+txt+'</span><span aria-hidden="true">'+txt+'</span>';p.insertBefore(t,c);});
  /* VALUE: ghim màn hình, cuộn để đổi (kiểu Guidable) */
  var vsc=document.querySelector('.vscroll');
  if(vsc){var vsl=vsc.querySelectorAll('.vslide'),vds=vsc.querySelectorAll('.vdots button'),vmk=vsc.querySelectorAll('.vmarks i'),vlb=vsc.querySelector('.vlbl .n'),vcur=-1;
    function vgo(n){if(n===vcur)return;vsl.forEach(function(e,i){e.classList.toggle('on',i===n);e.classList.toggle('past',i<n);});vds.forEach(function(e,i){e.classList.toggle('on',i===n);});vmk.forEach(function(e,i){e.classList.toggle('on',i<=n);});if(vlb)vlb.textContent=(n+1)+'/'+vsl.length;vcur=n;}
    function vupd(){var r=vsc.getBoundingClientRect(),span=vsc.offsetHeight-innerHeight;var p=span>0?Math.min(Math.max(-r.top/span,0),.999):0;vgo(Math.floor(p*vsl.length));}
    window.addEventListener('scroll',vupd,{passive:true});window.addEventListener('resize',vupd);vupd();
    vds.forEach(function(d,i){d.addEventListener('click',function(){var span=vsc.offsetHeight-innerHeight;window.scrollTo({top:vsc.getBoundingClientRect().top+scrollY+span*(i+.5)/vsl.length,behavior:RM?'auto':'smooth'});});});}
  /* ảnh nổi bám theo con trỏ */
  if(matchMedia('(hover:hover)').matches){
    var hv=document.createElement('div');hv.className='hv';document.body.appendChild(hv);
    var tx=0,ty=0,cx=0,cy=0,raf=null,on=false,cur=null;
    function place(el){var r=el.getBoundingClientRect(),w=hv.offsetWidth||420,h=hv.offsetHeight||280;tx=Math.min(innerWidth-24,innerWidth/2+620)-w/2;ty=Math.min(Math.max(r.top+r.height/2,69+h/2+12),innerHeight-h/2-12);}
    function build(el){var t=el.getAttribute('data-type')||'img',cap=el.getAttribute('data-cap')||'';var h='';
      if(t==='dev'){h='<div class="dev"><div class="lap"><div class="scr"><img src="'+el.getAttribute('data-lap')+'" alt="'+(el.getAttribute('data-cap')||'')+'"></div><div class="base"></div></div><div class="iph"><img src="'+el.getAttribute('data-ph')+'" alt="'+(el.getAttribute('data-cap')||'')+'"></div></div>';hv.className='hv land';}
      else if(t==='ph'){h='<div class="iph solo"><img src="'+el.getAttribute('data-ph')+'" alt="'+(el.getAttribute('data-cap')||'')+'"></div>';hv.className='hv port';}
      else {h='<img src="'+el.getAttribute('data-hv')+'" alt="'+(el.getAttribute('data-cap')||'')+'">';hv.className='hv land';}
      hv.innerHTML=h+'<div class="cap">'+cap+'</div>';}
    function tick(){cx+=(tx-cx)*0.18;cy+=(ty-cy)*0.18;hv.style.left=cx+'px';hv.style.top=cy+'px';if(on||Math.abs(tx-cx)>0.5)raf=requestAnimationFrame(tick);else raf=null;}
    window.addEventListener('scroll',function(){if(cur){place(cur);if(!raf)tick();}},{passive:true});
    document.querySelectorAll('[data-hv]').forEach(function(el){
      el.addEventListener('mouseenter',function(){var was=on;build(el);cur=el;place(el);if(!was){cx=tx;cy=ty;}requestAnimationFrame(function(){place(el);hv.classList.add('on');});on=true;if(!raf)tick();});
      el.addEventListener('mouseleave',function(){hv.classList.remove('on');on=false;cur=null;});
      var href=el.getAttribute('data-href');
      if(href){el.addEventListener('click',function(e){if(e.target.closest('a'))return;location.href=href;});}
    });
  }
  /* trang CONTACT: お問い合わせ / 資料請求 */
  var ct=document.querySelector('.ctype');
  if(ct){var tabs=ct.querySelectorAll('[role=tab]');var sel=function(id,push){[].forEach.call(tabs,function(t){var on=t.id===id;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});if(push)history.replaceState(null,'',id==='t-dl'?'#request':location.pathname);};
    [].forEach.call(tabs,function(t){t.addEventListener('click',function(){sel(t.id,true);});});
    var fromHash=function(){if(location.hash==='#request')sel('t-dl');};fromHash();addEventListener('hashchange',fromHash);}
  /* hero slider */
  var hs=document.querySelectorAll('.hero .sl');
  if(hs.length){var hc=0,ht;function hgo(n){var old=hs[hc];old.classList.remove('on');old.classList.add('out');hc=(n+hs.length)%hs.length;var nw=hs[hc];setTimeout(function(){old.classList.remove('out');nw.classList.add('on');},1450);}
    /* lần đầu: ảnh vào lúc 3.4s như Guidable */
    /* 2027-01-01 điện thoại: không giữ ảnh 2,7 giây nữa — ảnh có sẵn dưới màn mở đầu, màn mở là thấy (LCP). Máy tính giữ nguyên hiệu ứng */
    if(!SP){hs[0].classList.remove('on');setTimeout(function(){hs[0].classList.add('on');},matchMedia('(prefers-reduced-motion: reduce)').matches?0:2700);}
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(function(){ht=setInterval(function(){hgo(hc+1);},4200);},2700);}
  /* v8: parallax ảnh khi cuộn */
  var pars=[].slice.call(document.querySelectorAll('.cul .ph-col img, .pic .main img, .slant .s img, .msg-photo'));
  pars.forEach(function(e){e.classList.add('par');});
  var hdr=document.querySelector('.hd'),tt=document.createElement('button');
  tt.className='totop';tt.setAttribute('aria-label',window.BLL?window.BLL.totop:'ページの先頭へ');tt.innerHTML='<svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="26"/></svg>↑';
  document.body.appendChild(tt);tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:RM?'auto':'smooth'});});
  var tk=false;function onScroll(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var y=window.scrollY,vh=window.innerHeight,H=document.documentElement.scrollHeight-vh;
    if(hdr)hdr.classList.toggle('scrolled',y>10);tt.classList.toggle('on',y>600);tt.style.setProperty('--pg',H>0?(y/H).toFixed(3):0);
    if(RM)return;pars.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;var k=parseFloat(e.getAttribute('data-par')||'0.1');var p=((r.top+r.height/2)-vh/2)/vh;e.style.setProperty('--py',(-p*k*r.height).toFixed(1)+'px');});});}
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);onScroll();
  /* lọc tin theo loại */
  var nf=document.getElementById('nf');
  if(nf){var fl=function(c){[].forEach.call(document.querySelectorAll('.nlist .nitem'),function(e){e.style.display=(!c||e.getAttribute('data-cat')===c)?'':'none';});[].forEach.call(nf.querySelectorAll('a'),function(a){a.classList.toggle('on',a.getAttribute('data-f')===c);});};
    nf.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();fl(a.getAttribute('data-f'));history.replaceState(null,'',a.getAttribute('href')==='#'?location.pathname:a.getAttribute('href'));});
    var hh={'#oshirase':'お知らせ','#magazine':'HR Magazine'}[location.hash];if(hh)fl(hh);}
  /* nút chọn tiếng (header): bấm để mở/đóng — iPad Safari không giữ focus cho button nên không dựa vào :focus-within */
  var lsw=document.querySelector('.hd .lsw');if(lsw){var lb=lsw.querySelector('.lsw-b');lb.addEventListener('click',function(e){e.stopPropagation();var o=lsw.classList.toggle('open');lb.setAttribute('aria-expanded',o);});document.addEventListener('click',function(e){if(!lsw.contains(e.target)){lsw.classList.remove('open');lb.setAttribute('aria-expanded',false);}});document.addEventListener('keydown',function(e){if(e.key==='Escape'){lsw.classList.remove('open');lb.setAttribute('aria-expanded',false);}});}
  [].forEach.call(document.querySelectorAll('.ft .fsite .tg'),function(t){t.addEventListener('click',function(){var o=t.parentNode.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',window.BLL?(o?window.BLL.close:window.BLL.open):(o?'閉じる':'開く'));});});
  var b=document.querySelector('.burger'); if(b){var lockY=0,hd0=document.querySelector('.hd'),setM=function(o){var de=document.documentElement,bd=document.body;if(o&&!de.classList.contains('menu-lock')){lockY=window.scrollY||0;bd.style.top=(-lockY)+'px';de.classList.add('menu-lock');}else if(!o&&de.classList.contains('menu-lock')){de.classList.remove('menu-lock');bd.style.top='';window.scrollTo({top:lockY,left:0,behavior:'instant'});}bd.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',window.BLL?(o?window.BLL.menuClose:window.BLL.menuOpen):(o?'MENU（メニューを閉じる）':'MENU（メニューを開く）'));};b.addEventListener('click',function(){setM(!document.body.classList.contains('menu-open'));});[].forEach.call(document.querySelectorAll('.mnav a'),function(a){a.addEventListener('click',function(){setM(false);});});document.addEventListener('keydown',function(e){if(e.key==='Escape')setM(false);});if(hd0)hd0.addEventListener('touchmove',function(e){if(document.body.classList.contains('menu-open'))e.preventDefault();},{passive:false});}
  /* sóng kẻ mảnh (band) */
  /* dải ruy-băng xoắn: hai đường biên A,B cắt nhau, N đường nội suy ở giữa */
  document.querySelectorAll('svg.wave').forEach(function(svg){
    var N=56,S=90,out='';
    function A(t){return 330+110*Math.sin(t*Math.PI*1.9+0.2)-210*t;}
    function B(t){return 330+110*Math.sin(t*Math.PI*1.9+2.9)-210*t+70*Math.sin(t*Math.PI);}
    function mix(a,b,k){return a.map(function(v,i){return Math.round(v+(b[i]-v)*k);});}
    var navy=[11,61,145],blue=[30,111,214],gold=[245,166,35];
    for(var i=0;i<N;i++){var k=i/(N-1);var c=k<0.55?mix(navy,blue,k/0.55):mix(blue,gold,(k-0.55)/0.45);var d='';
      for(var j=0;j<=S;j++){var t=j/S,x=-40+t*1080,y=A(t)+(B(t)-A(t))*k;d+=(j?' L':'M')+x.toFixed(1)+' '+y.toFixed(1);}
      out+='<path d="'+d+'" fill="none" stroke="rgb('+c.join(',')+')" stroke-width="1" opacity="0.75"/>';}
    svg.setAttribute('viewBox','0 0 1040 520');svg.innerHTML='<defs><linearGradient id="rfade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="0.78" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="rmask"><rect x="0" y="0" width="1040" height="520" fill="url(#rfade)"/></mask></defs><g mask="url(#rmask)">'+out+'</g>';
  });
  /* QR giữ chỗ: khi xuất thật sẽ thay bằng QR sinh từ URL */
  document.querySelectorAll('canvas[data-qr]').forEach(function(cv){
    var ctx=cv.getContext('2d'),n=29,s=cv.width/n,seed=0,key=cv.dataset.qr;
    for(var k=0;k<key.length;k++)seed=(seed*31+key.charCodeAt(k))>>>0;
    function rnd(){seed=(seed*1103515245+12345)>>>0;return (seed>>>16)/65536;}
    ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle='#202020';
    for(var y=0;y<n;y++)for(var x=0;x<n;x++){var f=(x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9);if(f)continue;if(rnd()<0.47)ctx.fillRect(x*s,y*s,s,s);}
    function fd(x,y){ctx.fillStyle='#202020';ctx.fillRect(x*s,y*s,7*s,7*s);ctx.fillStyle='#fff';ctx.fillRect((x+1)*s,(y+1)*s,5*s,5*s);ctx.fillStyle='#202020';ctx.fillRect((x+2)*s,(y+2)*s,3*s,3*s);}
    fd(0,0);fd(n-7,0);fd(0,n-7);
  });
})();
`;
/* bản công khai: bỏ mọi chú thích (ghi chú nội bộ không được lộ ra ngoài) */
const stripJs = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/[^\n]*$/gm, '').replace(/\n\s*\n+/g, '\n');
fs.writeFileSync(path.join(OUT,'js/site.js'), stripJs(fs.readFileSync(path.join(__dirname,'src/js/consent.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'src/js/bl-track.js'),'utf8')+'\n'+js));

// ---------- helpers ----------
const SDG_COLORS=['#E5243B','#DDA63A','#4C9F38','#C5192D','#FF3A21','#26BDE2','#FCC30B','#A21942','#FD6925','#DD1367','#FD9D24','#BF8B2E','#3F7E44','#0A97D9','#56C02B','#00689D','#19486A'];
const sdgWheel = (() => { const R=50,r=31,gap=1.1,seg=360/17; const pt=(a,rad)=>{const t=(a-90)*Math.PI/180;return [(50+rad*Math.cos(t)).toFixed(2),(50+rad*Math.sin(t)).toFixed(2)];};
  return '<svg class="wheel" viewBox="0 0 100 100" aria-hidden="true">'+SDG_COLORS.map((c,i)=>{const a0=i*seg+gap/2,a1=(i+1)*seg-gap/2;const [x0,y0]=pt(a0,R),[x1,y1]=pt(a1,R),[x2,y2]=pt(a1,r),[x3,y3]=pt(a0,r);
    return '<path fill="'+c+'" d="M'+x0+' '+y0+'A'+R+' '+R+' 0 0 1 '+x1+' '+y1+'L'+x2+' '+y2+'A'+r+' '+r+' 0 0 0 '+x3+' '+y3+'Z"/>';}).join('')+'</svg>'; })();
const sdgMark = (r) => `<a class="sdgs-mark" href="${r}about/sdgs/index.html" aria-label="SDGsへの取り組み">${sdgWheel}<span>SUSTAINABLE<br>DEVELOPMENT<br>GOALS</span></a>`;
const circ = (cls='circ40') => `<span class="${cls}"><i></i><i></i><i></i>→</span>`;
const pill = (txt, href='#') => `<a class="pill" href="${href}">${txt}<span class="circ">→</span></a>`;
const dots = `<div class="dots"><i></i><i></i><i></i><i></i></div>`;
// alt ảnh (2026-11-30, Bing báo thiếu alt): tên app suy từ tên file
const appName = (f) => /job/.test(f) ? 'BIGLIGHT JOB' : /academy/.test(f) ? 'BIGLIGHT アカデミー' : /portal/.test(f) ? 'BIGLIGHT ポータル' : 'BIGLIGHT アプリ';
const PEOPLE_ALT = ['田植えをする人','厨房で調理する料理人','生コン車で作業する建設スタッフ','コンバインで稲刈りをする人','工場で部品を仕分けるスタッフ','通勤する会社員','夕日の田んぼで作業する人','レストランの厨房で働く料理人','夜間の道路工事','牛舎の乳牛','店先で荷物を運ぶ配送スタッフ','厨房で調理するスタッフ','果樹を収穫する人','金属部品を扱う工場スタッフ','ビルの外壁で作業する作業員','弁当を手に持つ料理人','田んぼで作業する人たち','漁港と漁船','炎を上げて調理する料理人たち','倉庫で資材を扱う作業員','夜間の道路工事現場','田植えをする女性','飲食店の厨房スタッフ','荷物を届ける配達員','田んぼで作業する農家','牛舎のジャージー牛','厨房で笑顔で働く料理人','倉庫でフォークリフトのそばに立つ作業員','建設中の鉄骨','茶畑で働く人たち','煙の中で調理する料理人','台車で荷物を運ぶ配送スタッフ','トラックで配送するスタッフ','調理場で働く女性'];
const heroDev = (r,lap,ph,alt) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="${appName(ph)} のスマートフォン画面"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="${alt}"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;
const dev = (r,lap,ph) => `<div class="dev"><div class="lap"><div class="scr"><img src="${r}img/${lap}" alt="${appName(lap)} のパソコン画面"></div><div class="base"></div></div><div class="iph"><img src="${r}img/${ph}" alt="${appName(ph)} のスマートフォン画面"></div></div>`;
const heroSlide = (inner,on,cls) => `<div class="sl${on?' on':''}">${[0,1,2].map(()=>`<div class="strip"><div class="inner${cls==='devs'?' devs':''}">${inner}</div></div>`).join('')}</div>`;
const phone = (r,ph) => `<div class="iph solo"><img src="${r}img/${ph}" alt="${appName(ph)} のスマートフォン画面"></div>`;

const CONSENT_HEAD = (home) => `<script>document.documentElement.classList.add('js'${home?",'home'":''});(function(){var s=null;try{s=JSON.parse(localStorage.getItem('bl_consent')||'null')}catch(e){}if(s&&(s.v!==1||!(Date.now()-s.t<31536e6)))s=null;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};var g=function(c){return c?'granted':'denied'};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});if(s)gtag('consent','update',{analytics_storage:g(s.a),ad_storage:g(s.m),ad_user_data:g(s.m),ad_personalization:g(s.m)});window.BLC={s:s,has:function(k){return!!(this.s&&this.s[k])}}})();</script>`;
function page(o) { if (o.lang && o.lang !== 'ja') return CHROME.page(o);
  const {root, title, desc, body, active, home} = o;
  const r = root;
  const nav = `
  <header class="hd">
    <div class="brand"><a class="logo" href="${r}index.html"><img src="${r}img/logo-s.webp" alt="BIGLIGHT ロゴマーク" width="44" height="44"><img class="wm" src="${r}img/wordmark-s.webp" width="320" height="55" alt="BIGLIGHT株式会社"></a>${sdgMark(r)}</div>
    <nav aria-label="メインメニュー">
      <div class="dd"><a href="${r}about/index.html"><span class="nt">ABOUT<small>私たちについて</small></span> <span class="chev"></span></a>
        <div class="menu"><div>
          <a href="${r}about/index.html#mission">Mission<small class="ja">ミッション・ビジョン</small></a>
          <a href="${r}about/message/index.html">Message<small class="ja">代表メッセージ</small></a>
          <a href="${r}about/strength/index.html">Strength<small class="ja">選ばれる理由・実績</small></a>
          <a href="${r}about/company/index.html">Company<small class="ja">会社概要</small></a>
        </div></div>
      </div>
      <div class="dd"><a href="${r}service/index.html"><span class="nt">SERVICE<small>事業内容</small></span> <span class="chev"></span></a>
        <div class="menu"><div>
          <a href="${r}service/index.html">Overview<small class="ja">事業内容 一覧</small></a>
          <a href="${r}service/tokutei-ginou/index.html">Specified Skilled Worker<small class="ja">特定技能</small></a>
          <a href="${r}service/engineer/index.html">Engineer<small class="ja">技術・人文知識・国際業務</small></a>
          <a href="${r}case/index.html">Case<small class="ja">導入事例</small></a>
          <a class="tkn-m" href="${TK_SITE}/" lang="ja">特定技能ノート<i aria-hidden="true">↗</i><small>特定技能の詳しい解説</small></a>
        </div></div>
      </div>
      <a href="${r}product/index.html"><span class="nt">PRODUCT<small>自社アプリ</small></span></a>
      <a href="${r}news/index.html"><span class="nt">NEWS<small>お知らせ</small></span></a>
      <a href="${r}recruit/index.html"><span class="nt">RECRUIT<small>採用情報</small></span></a>
      <!--LSW--><a class="cta" href="${r}contact/index.html">お問い合わせ</a>
    </nav>
    <button class="burger" type="button" aria-label="MENU（メニューを開く）" aria-expanded="false" aria-controls="mnav"><span class="sq"><i></i><i></i><i></i><i></i></span><span class="mt">MENU</span></button>
  </header>
  <div class="mnav" id="mnav">
    <details><summary><b>ABOUT</b><small>私たちについて</small><i></i></summary><div class="sub"><a href="${r}about/index.html">Mission<small class="ja">ミッション・ビジョン</small></a><a href="${r}about/message/index.html">Message<small class="ja">代表メッセージ</small></a><a href="${r}about/strength/index.html">Strength<small class="ja">選ばれる理由・実績</small></a><a href="${r}about/company/index.html">Company<small class="ja">会社概要</small></a></div></details>
    <details><summary><b>SERVICE</b><small>事業内容</small><i></i></summary><div class="sub"><a href="${r}service/index.html">Overview<small class="ja">事業内容 一覧</small></a><a href="${r}service/tokutei-ginou/index.html">Specified Skilled Worker<small class="ja">特定技能</small></a><a href="${r}service/engineer/index.html">Engineer<small class="ja">技術・人文知識・国際業務</small></a><a href="${r}case/index.html">Case<small class="ja">導入事例</small></a><a href="${TK_SITE}/">特定技能ノート ↗</a></div></details>
    <a class="mi" href="${r}product/index.html"><b>PRODUCT</b><small>自社アプリ</small></a>
    <a class="mi" href="${r}news/index.html"><b>NEWS</b><small>お知らせ</small></a>
    <a class="mi" href="${r}recruit/index.html"><b>RECRUIT</b><small>採用情報</small></a>
    <div class="mbtn"><a class="cta" href="${r}contact/index.html">お問い合わせ</a></div><!--LSWM-->
    <p class="mtel">お電話でのご相談　<a class="telk" href="tel:0529087944"><b>052-908-7944</b></a><br>平日 9:00–18:00　FAX 052-908-7267</p>
  </div>`;
  const footer = `
  <footer class="ft"><div class="wrap">
    <div class="top">
      <div class="fb"><a class="logo" href="${r}index.html"><img src="${r}img/logo-s.webp" alt="BIGLIGHT ロゴマーク" width="44" height="44"><img class="wm" src="${r}img/wordmark-s.webp" width="320" height="55" alt="BIGLIGHT"></a>
        <p class="addr">〒462-0007 愛知県名古屋市北区如意一丁目112番地 A<span class="tel">　TEL <a class="telk" href="tel:0529087944">052-908-7944</a>　FAX 052-908-7267</span></p>
        ${snsHtml()}${glbHtml()}<!--LSWF-->${AICHI_SDGS.on?`<a class="sdgp" href="${AICHI_SDGS.url}"><img src="${r}img/aichi-sdgs-partners.jpg" alt="${AICHI_SDGS.alt}" width="1195" height="219" loading="lazy"></a>`:''}</div>
      <nav class="fsite" aria-label="サイトマップ"><div><a class="h" href="${r}about/index.html">ABOUT</a><button class="tg" type="button" aria-label="開く" aria-expanded="false"></button><a href="${r}about/index.html#mission">Mission</a><a href="${r}about/message/index.html">Message</a><a href="${r}about/strength/index.html">Strength</a><a href="${r}about/company/index.html">Company</a><a href="${r}about/sdgs/index.html">SDGs</a></div><div><a class="h" href="${r}service/index.html">SERVICE</a><button class="tg" type="button" aria-label="開く" aria-expanded="false"></button><a href="${r}service/tokutei-ginou/index.html">Specified Skilled Worker</a><a href="${r}service/engineer/index.html">Engineer</a><a href="${r}service/field/kogyo/index.html">Manufacturing</a><a href="${r}service/field/kensetsu/index.html">Construction</a><a href="${r}service/field/inshoku/index.html">Food Manufacturing</a><a href="${r}service/field/gaishoku/index.html">Food Service</a><a href="${r}service/field/unso/index.html">Transportation</a><a href="${r}service/field/soko/index.html">Logistics Warehouse</a><a href="${r}logistics/index.html">Logistics</a><a href="${r}case/index.html">Case</a></div><div><a class="h" href="${r}product/index.html">PRODUCT</a><button class="tg" type="button" aria-label="開く" aria-expanded="false"></button><a href="${r}product/index.html#portal">Portal</a><a href="${r}product/index.html#academy">Academy</a><a href="${r}product/index.html#job">JOB</a></div><div><a class="h" href="${r}news/index.html">NEWS</a></div><div><a class="h" href="${r}recruit/index.html">RECRUIT</a><button class="tg" type="button" aria-label="開く" aria-expanded="false"></button><a href="${r}recruit/index.html#culture">Culture</a><a href="${r}recruit/index.html#voice">Interview</a><a href="${r}recruit/index.html#req">Requirements</a></div><div><a class="h" href="${r}contact/index.html">CONTACT</a><button class="tg" type="button" aria-label="開く" aria-expanded="false"></button><a href="${r}contact/index.html">Contact</a><a href="${r}contact/index.html#request">Request</a></div></nav>
      <div class="fmap"><div class="fmap-ph"><p>地図を表示すると、Google社のCookieが使用される場合があります。</p><button type="button" class="fmap-load">地図を表示</button></div><iframe data-src="https://www.google.com/maps?q=BIGLIGHT%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%E5%8C%97%E5%8C%BA&hl=ja&z=16&output=embed" title="BIGLIGHT株式会社の地図（愛知県名古屋市北区如意一丁目112番地 A）" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a href="https://www.google.com/maps/search/?api=1&query=BIGLIGHT%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%E5%8C%97%E5%8C%BA">Google マップで開く →</a></div>
    </div>
    <div class="bot">
      <div class="links"><a href="${r}privacy/index.html">プライバシーポリシー</a><a href="${r}antisocial/index.html">反社会的勢力に対する基本方針</a><a href="${r}terms/index.html">サイトご利用にあたって</a><button type="button" class="ck-link" data-cookie-settings>Cookie設定</button></div>
      <p class="copy">Copyright © BIGLIGHT Co., Ltd. All Rights Reserved.</p>
    </div>
  </div></footer>
  <div class="mbar"><a class="mb-tel telk" href="tel:0120300832"><b>0120-300-832</b><span>通話無料　平日 9:00–18:00</span></a><a class="mb-form" href="${r}contact/index.html"><b>お問い合わせ</b><span>フォーム・資料請求</span></a></div>
  <script src="${r}js/site.js?v=__JSV__" defer></script>`;
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<!--SEO-->
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png"><link rel="icon" type="image/png" sizes="96x96" href="/icon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="theme-color" content="#0b3d91">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..700&family=Roboto:wght@300;500;700&display=swap" onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..700&family=Roboto:wght@300;500;700&display=swap"></noscript>
<link rel="stylesheet" href="${r}css/site.css?v=__CSSV__">
${CONSENT_HEAD(home)}
</head><body>
${nav}
<a class="skip" href="#main">本文へスキップ</a>
<main id="main">
${body}
</main>
${footer}
</body></html>`;
}

const CHROME = require('./i18n/chrome.cjs')({ CONSENT_HEAD, SNS, SNS_ICON, snsHtml, sdgWheel, AICHI_SDGS: () => AICHI_SDGS });
const numBand = () => `
<section class="nums"><div class="wrap"><div class="nb">
  <div class="nums-h"><div class="en">BIGLIGHT <span>in numbers</span></div><p>採用から定着まで、数字でみるBIGLIGHTの約束。</p></div>
  <div class="nums-g">
    <div><b>16<small>分野</small></b><span>特定技能の全分野に対応</span></div>
    <div><b>0<small>円</small></b><span>採用が決まるまで費用ゼロ<br>（完全成功報酬）</span></div>
    <div><b>4<small>言語</small></b><span>母国語でサポート<br>ベトナム・インドネシア・ミャンマー・ネパール</span></div>
  </div>
</div></div></section>`;
const contactBox = (r) => `
<section class="cbox-wrap"><div class="wrap">
  <div class="cbox2">
    <a class="cbox" href="${r}contact/index.html">
      <div><div class="en">Contact</div><div class="ja-lb">お問い合わせ</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${r}contact/index.html#request">
      <div><div class="en">Request</div><div class="ja-lb">資料請求</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
/* 2026-11-01 lối vào 資料請求 từ trang dịch vụ: ?doc=<id> chọn sẵn tài liệu (bl-track.js) */
const docCta = (r, doc, img, name, desc) => `
<section class="dcta-wrap"><div class="wrap"><a class="dcta" href="${r}contact/?doc=${doc}#request">
  <img src="${r}img/${img}" alt="${name}（表紙）" width="300" height="212" loading="lazy">
  <div><div class="dcta-k">無料で受け取る</div><b>${name}</b><p>${desc}</p></div>
  <span class="circ">→</span>
</a></div></section>`;
// sub: tên riêng của trang con (H1 khác nhau cho máy tìm kiếm / trình đọc màn hình, giao diện không đổi)
const pageHead = (en, ja, tabs='', sub='') => `
<section class="ph"><div class="wrap">
  <div class="phh"><span class="en" aria-hidden="true">${en}</span><h1 class="ja-lb">${ja}${sub?`<span class="vh">｜${sub}</span>`:''}</h1></div>${dots}${tabs}
</div></section>`;

const aboutTabs = (r, on) => `<div class="tabs">
  <a href="${r}about/index.html" class="${on==='mission'?'on':''}">MISSION <span class="ch">›</span></a>
  <a href="${r}about/message/index.html" class="${on==='message'?'on':''}">MESSAGE <span class="ch">›</span></a>
  <a href="${r}about/strength/index.html" class="${on==='strength'?'on':''}">STRENGTH <span class="ch">›</span></a>
  <a href="${r}about/company/index.html" class="${on==='company'?'on':''}">COMPANY <span class="ch">›</span></a>
  <a href="${r}about/sdgs/index.html" class="${on==='sdgs'?'on':''}">SDGS <span class="ch">›</span></a>
</div>`;

// news.json = bài admin.biglight.jp sinh (fetch-news.cjs ghi đè mỗi lần deploy); news-local.json = bài viết tay trong repo (pin:true → ghim lên đầu).
const NEWS_LOCAL = JSON.parse(fs.readFileSync(path.join(__dirname,'news-local.json'),'utf8'));
const NEWS = [...NEWS_LOCAL, ...JSON.parse(fs.readFileSync(path.join(__dirname,'news.json'),'utf8')).filter(n=>!NEWS_LOCAL.some(l=>l.slug===n.slug))]
  .sort((x,y)=>(y.pin?1:0)-(x.pin?1:0) || (y.date>x.date?1:y.date<x.date?-1:0));
/* 2026-12-12 CEO: bài HR Magazine CHUYỂN sang 特定技能ノート (tokutei.biglight.jp/articles/<bài>/).
   biglight.jp không dựng trang các bài đó nữa: danh sách vẫn hiện nhưng link sang tokutei, sitemap bỏ,
   nginx 301 /news/<bài>/ → tokutei (file deploy/biglight-web-new/nginx/news-moved.inc, build này ghi lại mỗi lần).
   お知らせ ở lại biglight.jp. Quay lại như cũ: HR_MOVED=0 (và TOKUTEI_MOVED=0 ở deploy-tokutei.yml). */
const HR_MOVED = process.env.HR_MOVED !== '0';
const TK_SITE = 'https://tokutei.biglight.jp';
const isMoved = (cat) => HR_MOVED && cat === 'HR Magazine';
/* 2026-12-12 (2): các bài đó nay thuộc 特定技能ノート ngay trong admin (掲載先) → không còn trong news.json.
   news-moved.json = danh sách slug đã từng ở biglight.jp/news/ (giữ 301 mãi). Bài mới của 特定技能ノート chưa từng ở đây nên không cần thêm. */
const MOVED_KEPT = JSON.parse(fs.readFileSync(path.join(__dirname,'news-moved.json'),'utf8'));
const MOVED_SLUGS = [...new Set(MOVED_KEPT.concat(NEWS.filter(n => isMoved(n.cat)).map(n => n.slug)))].filter(s => /^[a-z0-9-]+$/.test(s) && !NEWS.some(n => n.slug === s && !isMoved(n.cat)));
const HAS_MAG = NEWS.some(n => n.cat === 'HR Magazine');
const NEWS_H = HAS_MAG ? 'お知らせ・HR Magazine' : 'お知らせ';
const TK_LINK = `<a href="${TK_SITE}/articles/" target="_blank" rel="noopener">特定技能ノート</a>`;
const nimg = (img,r) => /^https?:\/\//.test(img) ? img : r+'img/'+img;
const news = NEWS.map(n=>[n.date,n.cat,n.title,n.slug,n.img,!!n.pin]);
const PIN = '<span class="pin"><svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M16 3l5 5-3.2 1.1-3.3 3.3.6 4.6-1.4 1.4-3.6-3.6L5 20l-1-1 5.2-5.1-3.6-3.6L7 8.9l4.6.6 3.3-3.3z"/></svg>固定</span>';
const nitem = ([d,c,t,slug,img,pin],r='',th=false,eager=false) => `<a class="nitem${th&&img?' has-th':''}" data-cat="${c}" href="${slug?(isMoved(c)?TK_SITE+'/articles/'+slug+'/':r+'news/'+slug+'/index.html'):'https://biglight.jp/news/'}">${th&&img?`<span class="th"><img src="${nimg(img,r)}" alt="${String(t).replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')}" loading="${eager?'eager':'lazy'}" decoding="async" sizes="(max-width:860px) 104px, 160px" width="160" height="84"></span>`:''}<div><div class="tt">${t}</div><div class="mt">${pin?PIN:''}${d}<b>${c}</b></div></div>${circ()}</a>`;

const products = (r) => `
<div class="rows" style="margin-top:60px">
  <div class="prow" data-hv="${r}img/shot-portal.jpg" data-type="dev" data-lap="${r}img/desk-portal.jpg" data-ph="${r}img/shot-portal.jpg" data-cap="BIGLIGHT Portal · Web / iPhone" data-href="${r}product/index.html#portal">
    <div class="head"><img src="${r}img/icon-portal.png" alt="BIGLIGHT ポータル アプリアイコン"><div class="nm">BIGLIGHT ポータル<small>Portal · for companies &amp; workers</small></div></div>
    <div class="ds"><span class="for">企業様・外国人材向け</span>在留資格・提出書類・連絡・定期面談を、企業と本人がひとつの画面で。</div>
    <div class="store"><div class="badges"><a href="https://apps.apple.com/jp/app/biglight/id6804992207"><img src="${r}img/badge-appstore.svg" alt="App Storeからダウンロード"></a><a href="https://play.google.com/store/apps/details?id=jp.biglight.app"><img class="gp" src="${r}img/badge-googleplay.webp" alt="Google Play で手に入れよう"></a></div></div>
  </div>
  <div class="prow" data-hv="${r}img/shot-academy.jpg" data-type="dev" data-lap="${r}img/desk-academy.jpg" data-ph="${r}img/shot-academy.jpg" data-cap="BIGLIGHT Academy · Web / iPhone" data-href="${r}product/index.html#academy">
    <div class="head"><img src="${r}img/icon-academy.png" alt="BIGLIGHT アカデミー アプリアイコン"><div class="nm">BIGLIGHT アカデミー<small>Academy · for workers</small></div></div>
    <div class="ds"><span class="for">外国人材向け</span>特定技能試験の対策を、ベトナム語・インドネシア語・ミャンマー語・ネパール語で。</div>
    <div class="store"><div class="badges"><a href="https://apps.apple.com/jp/app/id6816712170"><img src="${r}img/badge-appstore.svg" alt="App Storeからダウンロード"></a><a href="https://play.google.com/store/apps/details?id=jp.biglight.academy"><img class="gp" src="${r}img/badge-googleplay.webp" alt="Google Play で手に入れよう"></a></div></div>
  </div>
  <div class="prow" data-hv="${r}img/shot-job2.jpg" data-type="dev" data-lap="${r}img/desk-job2.jpg" data-ph="${r}img/shot-job2.jpg" data-cap="BIGLIGHT JOB · Web / iPhone" data-href="${r}product/index.html#job">
    <div class="head"><img src="${r}img/icon-job.png" alt="BIGLIGHT JOB アプリアイコン"><div class="nm">BIGLIGHT JOB<small>Job · for job seekers</small></div></div>
    <div class="ds"><span class="for">求職者・採用企業向け</span>特定技能専門の求人サイト。履歴書作成から面接、入社後フォローまで。</div>
    <div class="store"><div class="badges"><a href="https://apps.apple.com/jp/app/biglight-job/id6814082285"><img src="${r}img/badge-appstore.svg" alt="App Store からダウンロード"></a><a href="https://play.google.com/store/apps/details?id=jp.biglight.job"><img class="gp" src="${r}img/badge-googleplay.webp" alt="Google Play で手に入れよう"></a></div></div>
  </div>
</div>`;

const HERO_FIT = `  <script>(function(){var d=document.documentElement;function f(){var w=d.clientWidth;d.style.setProperty('--hs',Math.min(1,w/1120));
  /* PC: như Guidable — cỡ thật từ 1440px, hẹp hơn thì thu theo w/1440 */
  var g=w>860?Math.min(1,w/1440):1;d.style.setProperty('--gs',g.toFixed(4));
  /* 10-17: đo từng chữ, 、。 chỉ tính nửa trái (phần có nét) */
  /* 10-12: khung nới sang trái tới sát chữ (mép chéo cách chữ 28px) để thấy nhiều người hơn; thiết bị dời +174 nên vẫn đúng chỗ Guidable */
  if(w>860){var hero=document.querySelector('.hero'),top=hero.getBoundingClientRect().top,L=w-1374*g;var tw=document.createTreeWalker(document.querySelector('.hero h1'),NodeFilter.SHOW_TEXT),r=document.createRange(),n,k,q,y;function e(q,x){y=q.top+q.height/2-top;L=Math.max(L,x+28-263*g+.3433*y);}while(n=tw.nextNode())for(k=0;k<n.length;k++){r.setStart(n,k);r.setEnd(n,k+1);q=r.getBoundingClientRect();if(q.width)e(q,/[、。]/.test(n.data[k])?q.left+q.width*.5:q.right);}r.selectNodeContents(document.querySelector('.hero .sub'));[].forEach.call(r.getClientRects(),function(q){e(q,q.right);});d.style.setProperty('--hx',L.toFixed(0)+'px');d.style.setProperty('--dx',Math.min(400,(w-816*g-L)/g).toFixed(0)+'px');}}
  f();addEventListener('resize',f);if(document.fonts)document.fonts.ready.then(f);})();</script>`;
// ---------- HOME ----------
function home(){ const r='./'; return page({root:r,home:true,title:'BIGLIGHT株式会社｜特定技能・技人国の外国人材紹介・定着支援【名古屋】',desc:'BIGLIGHT株式会社は、特定技能・技人国の外国人材を採用から定着までワンストップでご支援する名古屋の登録支援機関です。',body:`
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>日本の成長を、<br>もっと<br>グローバルに。</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" fetchpriority="high" src="'+r+'img/hero-meeting5.jpg" width="1600" height="892" alt="経営計画を共有するBIGLIGHTの社内会議">', true)}
    ${heroSlide(heroDev(r,'desk-job2.jpg','shot-job2.jpg','BIGLIGHT JOB の画面'), false, 'devs')}
    ${heroSlide(heroDev(r,'desk-academy.jpg','shot-academy.jpg','BIGLIGHT Academy の画面'), false, 'devs')}
  </div>
  <div class="scrl"></div>
${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">特定技能採用専門<span>｜</span>登録支援機関</div>
  <p>人材を紹介して、終わりにしない。<br><span class="mph">特定技能の採用から定着まで、</span><span class="mph">企業と外国人材のそばで</span><br><span class="mph">伴走しつづける</span><span class="mph">登録支援機関です。</span></p>
  <div class="more">${pill('私たちについて', r+'about/index.html')}</div>
</div></section>
${PARTNERS.html(r,'ja')}

<section class="sec bgw bgw-r"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">事業内容</div></div></div>
  <div class="rows">
    <a class="row" href="${r}service/tokutei-ginou/index.html"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>特定技能 採用支援</small></div><div class="ds">人手不足の現場に、即戦力の特定技能人材を。募集・面接から入社後の定着支援まで、登録支援機関として一貫対応。</div>${circ()}</a>
    <a class="row" href="${r}service/engineer/index.html"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>技人国 人材紹介</small></div><div class="ds">エンジニア・通訳・貿易事務など、専門スキルを持つ高度人材のご紹介。</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${r}service/index.html">事業内容を見る <span class="ar">→</span></a></div>
</div></section>

${homeStats(r)}
<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Product</h2><div class="ja-lb">アプリ</div></div></div>
  ${products(r)}
  <div class="more-r"><a href="${r}product/index.html">アプリの詳細を見る <span class="ar">→</span></a></div>
</div></section>

<div class="deco a"><i></i><i></i><i></i><i></i></div>
<section class="sec bgw bgw-r news-home"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">News</h2><div class="ja-lb">お知らせ</div></div>
    <div><div class="nlist">${news.slice(0,3).map(n=>nitem(n,r,true)).join('')}</div>
    <div class="more-r"><a href="${r}news/index.html">ニュース一覧を見る <span class="ar">→</span></a></div></div></div>
</div></section>

<div class="deco b"><i></i><i></i></div>
<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">採用情報</div></div>
    <div class="lead"><b>日本と世界をつなぐ仕事を、一緒に。</b>BIGLIGHTは「日本の成長を、もっとグローバルに。」というミッションのもと、ベトナム・インドネシア・ミャンマー・ネパールなど、さまざまな国の人材と企業の未来を本気で支える仲間を求めています。<div style="margin-top:40px">${pill('採用情報を見る', r+'recruit/index.html')}</div></div></div>
</div></section>
<div class="people" aria-label="日本の現場で働く人たち">
  <div class="prow-s"><div class="ptrack">${Array.from({length:34},(_,k)=>'p'+String(k+1).padStart(2,'0')).concat(Array.from({length:34},(_,k)=>'p'+String(k+1).padStart(2,'0'))).map((p,j)=>`<img src="${r}img/people/${p}.webp" alt="${PEOPLE_ALT[j%34]}" width="360" height="240">`).join('')}</div></div>
</div>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">日本の成長を、<br>もっとグローバルに。</div></div>
</section>
${contactBox(r)}
`});}

// ---------- ABOUT ----------
function about(){ const r='../'; return page({root:r,title:'私たちについて｜BIGLIGHT株式会社',desc:'BIGLIGHTのミッション・ビジョン・行動指針 F.I.R.S.T.',body:`
${pageHead('We are','私たちについて',aboutTabs(r,'mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">日本の成長を、<br>もっとグローバルに。</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="的の中心に矢を当てるイラスト"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>人手不足に向き合う日本の企業と、<br>「日本で働きたい」と願う外国人材。<br>そのあいだにある言葉・制度・生活の壁を、<br>私たちは一つずつ取り除いていきます。</p>
    <p>人材を紹介して終わりではなく、<br>在留資格の手続きから住まい、入社後の定着まで。<br>人と企業が国籍を越えて信頼でつながる社会を、<br>名古屋から、東海から、全国へ。</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>東海地域で最も信頼される<br>外国人材の架け橋になる。</h2>
      <div class="txt" style="margin-top:40px"><p>東海から全国へ、そして世界へ。<br>私たちは、信頼と成長をつむぐ架け橋であり続けます。</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="世界の目的地を見つめる二人のイラスト"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>迷わず、<br>すぐに動く。</h2><p>私たちは、迷っている時間を成果に変えます。<br>問い合わせへの返答も、手続きも、まず動く。<br>スピードが企業と人材の信頼をつくります。</p><div class="k"><b>F</b>FAST ／ 迅速</div></div><div class="vslide"><h2>本質を見抜き、<br>集中する。</h2><p>余計なことはしない。<br>企業が本当に困っていること、人材が本当に望んでいることを見抜き、<br>そこに力を注ぎます。</p><div class="k"><b>I</b>INSIGHT ／ 本質</div></div><div class="vslide"><h2>最後まで、<br>やり抜く。</h2><p>紹介して終わりにしない。<br>入社後の生活も、定着も、任されたことは最後まで責任を持つ。<br>それが登録支援機関としての約束です。</p><div class="k"><b>R</b>RESPONSIBILITY ／ 責任</div></div><div class="vslide"><h2>失敗を恐れず、<br>挑む。</h2><p>新しい仕組みを導入する。新しい分野に踏み出す。<br>若い会社だからこそ、変化を恐れず、新しい道を切り開きます。</p><div class="k"><b>S</b>SPIRIT ／ 挑戦</div></div><div class="vslide"><h2>感謝を、<br>行動で示す。</h2><p>当たり前と思わない。<br>企業様、人材、パートナーへの感謝を、言葉ではなく行動で返します。</p><div class="k"><b>T</b>THANKFUL ／ 感謝</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
`});}

function message(){ const r='../../'; return page({root:r,title:'代表メッセージ｜BIGLIGHT株式会社',desc:'代表取締役 グエン・タン・トゥンからのメッセージ',body:`
${pageHead('We are','私たちについて',aboutTabs(r,'message'),'代表メッセージ')}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" width="1092" height="1200" loading="eager" fetchpriority="high" alt="代表取締役 グエン・タン・トゥン"></div>
    <div class="msg-body">
      <p>この度はBIGLIGHT株式会社のホームページをご覧いただき、誠にありがとうございます。</p>
      <p>私はベトナム出身で、日本で生活し、仕事をする中で、多くの外国人材と企業様の課題を見てきました。</p>
      <p>外国人材は「日本で働きたい」という強い気持ちを持っていても、言葉や生活、仕事の面で不安を抱えています。一方で、多くの日本企業は人材不足という課題を抱えながらも、「どこに相談すればよいかわからない」「採用後のサポートが心配」と感じているのが現状です。</p>
      <p>BIGLIGHTは、そんな双方をつなぐ架け橋になりたいという思いから設立しました。</p>
      <p>私たちは人材を紹介して終わりではありません。採用前のご相談から、入社後の生活支援、職場定着まで、一人ひとり、一社一社と真剣に向き合うことを大切にしています。</p>
      <p>まだ若い会社ではありますが、お客様への感謝を忘れず、迅速・誠実・責任を持って行動し、信頼されるパートナーであり続けたいと考えています。</p>
      <p>これからも企業様と外国人材の未来に少しでも貢献できるよう努力してまいります。</p>
      <p>今後ともBIGLIGHT株式会社をよろしくお願い申し上げます。</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">代表取締役　グエン・タン・トゥン<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
`});}

function company(){ const r='../../'; return page({root:r,title:'会社概要｜BIGLIGHT株式会社',desc:'BIGLIGHT株式会社の会社概要・沿革',body:`
${pageHead('We are','私たちについて',aboutTabs(r,'company'),'会社概要・沿革')}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>会社名</dt><dd>BIGLIGHT株式会社</dd></div>
    <div><dt>代表取締役</dt><dd>グエン・タン・トゥン</dd></div>
    <div><dt>所在地</dt><dd>〒462-0007<br>愛知県名古屋市北区如意一丁目112番地 A</dd></div>
    <div><dt>電話番号</dt><dd><a class="telk" href="tel:0529087944">052-908-7944</a>（FAX 052-908-7267）</dd></div>
    <div><dt>メール</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${r}contact/index.html">お問い合わせフォーム</a><small class="bmail-n">営業・勧誘を目的としたご連絡はご遠慮ください</small></dd></div>
    <div><dt>設立年月日</dt><dd>2021年8月12日</dd></div>
    <div><dt>資本金</dt><dd>5,000,000円</dd></div>
    <div><dt>法人番号</dt><dd>1180001147458</dd></div>
    <div><dt>事業内容</dt><dd>特定技能外国人支援事業<br>外国人高度人材紹介事業<br>支援アプリの導入・提供（BIGLIGHT ポータル／アカデミー／JOB）</dd></div>
    <div><dt>許可番号</dt><dd>有料職業紹介事業許可番号 / 23-ユ-302414<br>登録支援機関登録番号 / 21登-006596</dd></div>
    ${AICHI_SDGS.on?`<div><dt>認定・登録</dt><dd>愛知県SDGs登録制度「あいちSDGsパートナーズ」登録（${AICHI_SDGS.since}）</dd></div>`:''}
    <div><dt>取引銀行</dt><dd>三井住友銀行<br>あいち銀行<br>中日信用金庫</dd></div>
    <div><dt>関連会社</dt><dd>BIGLIGHT HR JOINT STOCK COMPANY<br>2nd Floor, THINH PHAT Building, 88 Bach Dang Street, Tan Son Hoa Ward, Ho Chi Minh City, Vietnam</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>法人設立（名古屋市西区）</dd></div>
    <div><dt>2021.12</dt><dd>有料職業紹介・登録支援機関の許可を取得、営業開始</dd></div>
    <div><dt>2023.12</dt><dd>事務所移転（名古屋市北区）</dd></div>
    <div><dt>2024.8</dt><dd>ベトナム・ホーチミン市に子会社を設立、HR専門部署を立ち上げ</dd></div>
    <div><dt>2026.3</dt><dd>関東方面に出張所を開設</dd></div>
    <div><dt>2026.9</dt><dd>BIGLIGHT ポータル／アカデミー／JOB のアプリ提供を開始（App Store・Google Play）</dd></div>
    ${AICHI_SDGS.on?`<div><dt>2026.10</dt><dd>愛知県SDGs登録制度「あいちSDGsパートナーズ」に登録</dd></div>`:''}
  </dl>
</div></section>
`});}

// SDGs — nội dung theo 取組方針・分野別取組 (CEO gửi 2026-10-10). Icon: 国連広報センター (src/img/sdg/SOURCE.txt)
const SDG_AREAS = [
  {en:'Economy',ja:'経済',goals:['08','09'],
   act:['多言語で雇用条件・生活情報を提供する。','相談窓口を整備し、問題や人権侵害の早期把握に努める。','日本語学習・技能向上を支援する。','受入企業の労務管理・職場環境改善を支援する。'],
   kpi:[['100','%','重要事項の多言語提供率','2030年まで毎年'],['年1','回以上','支援品質向上のための社内研修','2030年まで毎年']]},
  {en:'Society',ja:'社会',goals:['04','10','16'],
   act:['外国人材に適切な就職機会を提供する。','定着確認と早期離職防止を支援する。'],
   kpi:[['100','%','労働条件・支援内容の説明率','2030年まで毎年'],['100','%','定期フォロー率','2030年まで毎年'],['90','%以上','紹介後12か月の定着率','2030年まで']]},
  {en:'Environment',ja:'環境',goals:['12','13'],
   act:['契約書・支援記録・申請書類を電子化する。','電子署名とオンライン提出を活用する。','面談・会議のオンライン化を推進する。'],
   kpi:[['30','%削減','紙使用量（2026年度比・毎年度確認）','2030年度まで'],['90','%','対象書類の電子化率','2030年度まで'],['70','%以上','オンライン活用率','2030年度まで']]},
];
// あいちSDGsパートナーズ（愛知県SDGs登録制度）2026-10-15 登録。ロゴ・バナーは使用基準により改変禁止（縦横比・色・切り抜き不可、カラーのみ）、バナーは公式サイトへのリンク専用
const GATES = require('./gates.cjs');
const COMMUNITY = require('./community.cjs');  // 2026-12-21 運営コミュニティ 50万人: trang chủ + 選ばれる理由 + /vi/
const PARTNERS = require('./partners.cjs');  // 2026-12-11 dải logo お取引企業 ở trang chủ
const AICHI_SDGS = { on:GATES.on('aichi-sdgs'), url:'https://aichi-sdgs-partners.jp/', since:'2026年10月16日', alt:'愛知県SDGs登録制度 あいちSDGsパートナーズ（AICHI SDGs PARTNERS）' };
const SDG_NAME={ '04':'質の高い教育をみんなに','08':'働きがいも経済成長も','09':'産業と技術革新の基盤をつくろう','10':'人や国の不平等をなくそう','12':'つくる責任 つかう責任','13':'気候変動に具体的な対策を','16':'平和と公正をすべての人に' };
function sdgs(){ const r='../../'; return page({root:r,title:'SDGsへの取り組み｜BIGLIGHT株式会社',desc:'BIGLIGHTのSDGsへの取り組み',body:`
${pageHead('We are','私たちについて',aboutTabs(r,'sdgs'),'SDGsへの取り組み')}
<section class="blk"><div class="wrap">
  <div class="lbl">SDGs</div>
  <div class="two"><h2 style="font-size:40px">事業を通じて、<br>持続可能な社会へ。</h2><div class="txt"><h3 class="sg-h">取組方針</h3><p>BIGLIGHT株式会社は、外国人材と受入企業をつなぐ人材紹介及び登録支援機関として、国籍や文化の違いを越えて、誰もが安心して働き、能力を発揮できる社会の実現を目指します。</p></div></div>
  <ul class="sg-all">${['04','08','09','10','12','13','16'].map(g=>`<li><img src="${r}img/sdg/sdg-${g}.png" alt="SDGs目標${+g} ${SDG_NAME[g]}" width="290" height="290"></li>`).join('')}</ul>
  ${AICHI_SDGS.on?`<div class="sg-pt" id="aichi-sdgs-partners">
    <a class="bn" href="${AICHI_SDGS.url}"><img src="${r}img/aichi-sdgs-partners.jpg" alt="${AICHI_SDGS.alt}" width="1195" height="219" loading="lazy"></a>
    <div class="tx"><small>Certified</small><h3>あいちSDGsパートナーズに登録されました</h3><p>${AICHI_SDGS.since}、BIGLIGHT株式会社は愛知県SDGs登録制度「あいちSDGsパートナーズ」に登録されました。上記の取組方針と数値目標に基づき、外国人材と受入企業の双方が安心して働ける環境づくりを進めます。</p><a class="lk" href="${AICHI_SDGS.url}">あいちSDGsパートナーズ公式サイト<i>↗</i></a></div>
  </div>`:''}
</div></section>
${SDG_AREAS.map((A,i)=>`<section class="sg-area"><div class="wrap">
  <div class="sg-head"><span class="no">0${i+1}</span><h2><span class="en">${A.en}</span>${A.ja}</h2>
    <div class="sg-goals"><small>目指すゴール</small><div>${A.goals.map(g=>`<img src="${r}img/sdg/sdg-${g}.png" alt="SDGs目標${+g} ${SDG_NAME[g]}" width="290" height="290">`).join('')}</div></div></div>
  <div class="sg-body">
    <div class="sg-act"><h3>取組内容</h3><ol>${A.act.map(t=>`<li>${t}</li>`).join('')}</ol></div>
    <div class="sg-kpi"><h3>目標年次及び数値目標</h3><div class="kp">${A.kpi.map(k=>`<div><b>${k[0]}<small>${k[1]}</small></b><p>${k[2]}</p><span>${k[3]}</span></div>`).join('')}</div></div>
  </div>
</div></section>`).join('')}
`});}

// ---------- SERVICE ----------
function service(){ const r='../'; return page({root:r,title:'事業内容｜BIGLIGHT株式会社',desc:'特定技能 採用支援・技人国 人材紹介',body:`
${pageHead('Service','事業内容')}
<section><div class="wrap lead-end">
  <p class="lead28">採用から定着まで、ワンストップで。<br>完全成功報酬でご支援します。</p>
  <p class="lead16">BIGLIGHTは、名古屋を拠点に、特定技能・技人国の外国人材の紹介と、登録支援機関としての定着支援を自社で一貫して行っています。</p>
</div></section>

<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>特定技能 採用支援</small></h2>
      <p class="ds">製造・建設・介護・外食など、人手不足の現場に即戦力人材を。人材募集・スクリーニング、面接調整・通訳、在留資格・ビザ手続きの代行から、登録支援機関として住居・行政手続き・定期面談・母国語相談まで、入社後の定着を一貫して支えます。</p>
      <div class="acts"><div>外国人採用をすぐ始めたい${pill('事業者様はこちら', r+'contact/index.html')}</div><div>働きたい外国人の方${pill('BIGLIGHT JOB へ','https://job.biglight.jp/')}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="特定技能人材が働く建設現場">
  </div>
</div></section>

<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>技人国 人材紹介</small></h2>
      <p class="ds">技術・人文知識・国際業務の在留資格を持つ高度人材をご紹介。エンジニア、機械設計、生産技術、品質管理、貿易事務、海外営業、通訳・翻訳など。経験・日本語力・専門性を考慮した最適なご提案。</p>
      <div class="acts"><div>専門人材を採用したい${pill('事業者様はこちら', r+'contact/index.html')}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="CADで設計図を作成するエンジニア">
  </div>
</div></section>



<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ご相談から定着まで、<br>5つのステップ。</h2><div class="txt"><p>ご相談は無料です。採用人数・職種・時期が未定でも構いません。</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>ご相談</h3><p>無料でヒアリングし、課題やご要望を伺います。</p></div>
    <div><b>STEP 02</b><h3>ご提案</h3><p>最適な人材プラン・スケジュールをご提示します。</p></div>
    <div><b>STEP 03</b><h3>マッチング</h3><p>条件に合う人材をご紹介し、面接を実施します。</p></div>
    <div><b>STEP 04</b><h3>入社</h3><p>在留資格・ビザ手続きをワンストップで対応します。</p></div>
    <div><b>STEP 05</b><h3>定着支援</h3><p>入社後も生活・就労をフォローし、長期定着を支えます。</p></div>
  </div>
</div></section>
${contactBox(r)}
`});}

// ---------- PRODUCT ----------
function product(){ const r='../'; return page({root:r,title:'アプリ｜BIGLIGHT株式会社',desc:'BIGLIGHT ポータル・アカデミー・JOB',body:`
${pageHead('Product','アプリ')}
<section><div class="wrap lead-end">
  <p class="lead28">採用・学習・定着の現場に、<br>3つのアプリを導入しています。</p>
  <p class="lead16">企業様の支援業務、外国人材の試験対策、求職者の就職活動。それぞれの現場でご利用いただけるアプリを、App Store と Google Play からご案内しています。</p>
</div></section>

<section class="svc" id="portal"><div class="wrap">
  <div class="num">PRODUCT-01</div>
  <div class="g">
    <div><div class="ic"><img src="${r}img/icon-portal.png" alt="BIGLIGHT ポータル アプリアイコン"><h2>BIGLIGHT ポータル<small>Portal</small></h2></div>
      <p class="ds">在留資格・提出書類・連絡・定期面談・年末調整などの支援業務を、企業と本人がひとつの画面で。書類の期限管理、担当者とのメッセージ、在留カードのスキャン読み取りに対応。</p>
      <div class="acts"><div>企業様・外国人材向け${pill('ポータルを開く','https://portal.biglight.jp/')}</div></div><div class="badges pb"><a href="https://apps.apple.com/jp/app/biglight/id6804992207"><img src="${r}img/badge-appstore.svg" alt="App Store"></a><a href="https://play.google.com/store/apps/details?id=jp.biglight.app"><img class="gp" src="${r}img/badge-googleplay.webp" alt="Google Play"></a></div></div>
    <div class="store" style="justify-content:flex-start;gap:40px;flex-wrap:wrap"><div class="devwrap">${dev(r,'desk-portal.jpg','shot-portal.jpg')}</div></div>
  </div>
</div></section>

<section class="svc" id="academy"><div class="wrap">
  <div class="num">PRODUCT-02</div>
  <div class="g">
    <div><div class="ic"><img src="${r}img/icon-academy.png" alt="BIGLIGHT アカデミー アプリアイコン"><h2>BIGLIGHT アカデミー<small>Academy</small></h2></div>
      <p class="ds">特定技能試験の対策アプリ。分野別の問題・単語・文法・模擬試験を、ベトナム語・インドネシア語・ミャンマー語・ネパール語で学べます。ふりがな付きで、スキマ時間に。</p>
      <div class="acts"><div>外国人材向け${pill('アカデミーを開く','https://academy.biglight.jp/')}</div></div><div class="badges pb"><a href="https://apps.apple.com/jp/app/id6816712170"><img src="${r}img/badge-appstore.svg" alt="App Store"></a><a href="https://play.google.com/store/apps/details?id=jp.biglight.academy"><img class="gp" src="${r}img/badge-googleplay.webp" alt="Google Play"></a></div></div>
    <div class="store" style="justify-content:flex-start;gap:40px;flex-wrap:wrap"><div class="devwrap">${dev(r,'desk-academy.jpg','shot-academy.jpg')}</div></div>
  </div>
</div></section>

<section class="svc" id="job"><div class="wrap">
  <div class="num">PRODUCT-03</div>
  <div class="g">
    <div><div class="ic"><img src="${r}img/icon-job.png" alt="BIGLIGHT JOB アプリアイコン"><h2>BIGLIGHT JOB<small>Job</small></h2></div>
      <p class="ds">特定技能専門の求人サイト。製造・建設・外食など全国の求人検索から、多言語の履歴書作成、面接練習、ビザ申請、入社後フォローまで。企業様は求人掲載・応募管理に。</p>
      <div class="acts"><div>求職者・採用企業向け${pill('JOB を開く','https://job.biglight.jp/')}</div></div><div class="badges pb"><a href="https://apps.apple.com/jp/app/biglight-job/id6814082285"><img src="${r}img/badge-appstore.svg" alt="App Store からダウンロード"></a><a href="https://play.google.com/store/apps/details?id=jp.biglight.job"><img class="gp" src="${r}img/badge-googleplay.webp" alt="Google Play"></a></div></div>
    <div class="store" style="justify-content:flex-start;gap:40px;flex-wrap:wrap"><div class="devwrap">${dev(r,'desk-job2.jpg','shot-job2.jpg')}</div></div>
  </div>
</div></section>
${contactBox(r)}
`});}

// ---------- NEWS ----------
function newsPage(){ const r='../'; return page({root:r,title:NEWS_H+'｜BIGLIGHT株式会社',desc:HAS_MAG?'BIGLIGHTからのお知らせと採用お役立ち情報':'BIGLIGHT株式会社からのお知らせです。',body:`
<section class="ph"><div class="wrap news-side">
  <div><div class="phh"><span class="en" aria-hidden="true">News</span><h1 class="ja-lb">${NEWS_H}</h1></div>${dots}
    ${HAS_MAG?`<div class="filters" id="nf"><a class="on" href="#" data-f="">すべて</a><a href="#oshirase" data-f="お知らせ">お知らせ</a><a href="#magazine" data-f="HR Magazine">HR Magazine</a></div>`:`<div class="filters"><a class="on" href="${r}news/index.html">お知らせ</a>${TK_LINK}</div>`}</div>
  <div><div class="nlist">${news.map((n,i)=>nitem(n,r,true,i<3)).join('')}</div></div>
</div></section>
`});}

// ---------- RECRUIT ----------
function recruit(){ const r='../'; return page({root:r,title:'採用情報｜BIGLIGHT株式会社',desc:'BIGLIGHTで一緒に働く仲間を募集しています。会社文化・先輩の声・募集要項。',body:`
${require('./opening.cjs').html(["挑戦", "チームワーク", "革新"],"日本と世界をつなぐ仕事、はじまる。")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>挑戦</b><i aria-hidden="true">×</i><b>チームワーク</b><i aria-hidden="true">×</i><b>革新</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">採用情報｜</span><span class="ln">日本と世界を</span><span class="ln">つなぐ仕事<small>を、一緒に。</small></span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="BIGLIGHTのメンバー集合写真" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">日本で働きたい人と、人を必要とする企業を<span class="rc-mk">信頼でつなぐ</span>。</p>
    <p class="rc-in">それが、BIGLIGHTの仕事です。</p>
    <p class="rc-in">ベトナム、インドネシア、ミャンマー、ネパール。</p>
    <p class="rc-in">国が違っても、<span class="rc-mk">働く人の不安</span>は同じ。</p>
    <p class="rc-in">言葉、制度、生活。一つずつ、一緒に乗り越えていく。</p>
    <p class="rc-in">若い会社だから、<span class="rc-mk">一人ひとりの提案がすぐにかたちになる</span>。</p>
    <p class="rc-in">困ったときは助け合い、努力と成果はきちんと評価する。</p>
    <p class="rc-in">国籍も、これまでの経験も問いません。</p>
    <p class="rc-in">挑戦したい人と、<span class="rc-mk">日本と世界をつなぐ仕事</span>を、一緒に。</p>
    <div class="rc-nat"><b>国籍不問</b><span>日本・ベトナムに加え、インドネシア・ネパールなど、さまざまな国籍の方を歓迎します。</span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>募集要項を見る</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>先輩の声を見る</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">3つの文化が、同じ軌道を回る。</h2></div>
      <p>名古屋本社と関東出張所が、毎日つながって働いています。</p>
    </div>
    <div class="rc-ob-g rc-in" data-i="0">
      <div class="rc-ob-o">
        <svg class="rc-ob-rg" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="286" fill="none" stroke="rgba(255,255,255,.1)"/><g class="r2"><circle cx="300" cy="300" r="168" fill="none" stroke="rgba(255,255,255,.28)" stroke-dasharray="1 10" stroke-linecap="round"/><circle cx="132" cy="300" r="4" fill="#ffd27a"/></g><g class="r1"><circle cx="300" cy="300" r="230" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.5" stroke-dasharray="2 14" stroke-linecap="round"/><circle cx="462.6" cy="137.4" r="5" fill="#fff"/><circle cx="137.4" cy="137.4" r="3.5" fill="#ffd27a"/><circle cx="300" cy="530" r="5" fill="#fff"/></g></svg>
        <div class="rc-ob-pt" aria-hidden="true"><span></span></div>
        <div class="rc-ob-c">
          <svg class="rc-ob-il il0 on" viewBox="0 0 120 120" aria-hidden="true"><rect x="12" y="78" width="14" height="30" rx="4" fill="#b9cded"/><rect x="33" y="60" width="14" height="48" rx="4" fill="#7fa6e3"/><rect x="54" y="42" width="14" height="66" rx="4" fill="#1e6fd6"/><rect x="75" y="24" width="14" height="84" rx="4" fill="#0b3d91"/><rect x="96" y="8" width="14" height="100" rx="4" fill="#f5a623"/></svg>
          <svg class="rc-ob-il il1" viewBox="0 0 120 120" aria-hidden="true"><g><circle cx="60" cy="60" r="48" fill="none" stroke="#1e6fd6" stroke-width="1.5" stroke-dasharray="3 5"/><circle cx="60" cy="12" r="9" fill="#f5a623"/><circle cx="18.4" cy="84" r="9" fill="#0b3d91"/><circle cx="101.6" cy="84" r="9" fill="#1e6fd6"/></g><circle cx="60" cy="60" r="16" fill="#072a66"/></svg>
          <svg class="rc-ob-il il2" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="none" stroke="#1e6fd6" stroke-width="2"/><circle cx="60" cy="60" r="56" fill="none" stroke="#1e6fd6" stroke-width="2"/><circle cx="60" cy="60" r="56" fill="none" stroke="#1e6fd6" stroke-width="2"/><circle cx="60" cy="60" r="14" fill="#f5a623"/></svg>
        </div>
        <span class="rc-ob-halo" aria-hidden="true"></span>
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>挑戦</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>チームワーク</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>革新</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>挑戦</h3><p>変化を恐れず、新しい挑戦を続ける。失敗を学びに変え、一歩先へ進み続けます。若い会社だからこそ、一人ひとりの提案がすぐにかたちになります。</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>チームワーク</h3><p>仲間と協力し、より大きな成果を創る。一人ではなく、チームで勝つ組織です。困ったときはお互いに助け合い、努力と成果をきちんと評価します。</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>革新</h3><p>現状に満足せず、常に改善を追求する。昨日より良い仕組みを、今日つくります。</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="前の文化を見る"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="次の文化を見る"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">先輩の声</h2><p>BIGLIGHTで働くメンバーが、仕事への想いをお話しします。</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="ノン タン フン" loading="lazy"></div>
        <div class="tx"><h3>幅広い業務に挑戦でき、自分の成長を実感できることがこの仕事の魅力です。</h3>
          <div class="mt"><b>入社4年目</b><span>Manager</span></div><div class="nm">ノン タン フン</div>
          <p>BIGLIGHTでは、企業様への提案や人材紹介、入社後のフォローを担当しています。社内は若く活気があり、困ったときにはお互いに助け合える環境があります。努力や成果をきちんと評価してもらえるため、やりがいを持って働けます。新しいことに挑戦したい方、責任を持って仕事に取り組める方にぴったりの会社です。私たちと一緒に成長し、BIGLIGHTの未来をつくっていきましょう。</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="マイ ラン リン" loading="lazy"></div>
        <div class="tx"><h3>企業様と求職者の双方から感謝の言葉をいただけることが、大きなやりがいです。</h3>
          <div class="mt"><b>入社6年目</b><span>Sales</span></div><div class="nm">マイ ラン リン</div>
          <p>企業様への人材提案や採用支援、入社後のフォローなどを担当しています。BIGLIGHTでは、自分の経験を活かしながら新しい仕事にも挑戦できます。分からないことがあっても相談しやすく、仲間と協力しながら成長できる環境です。人と接することが好きで、相手のために行動できる方に向いている仕事だと思います。一緒に経験を積み、多くの方の新しい一歩を支えていきましょう。</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="レ テ クアン" loading="lazy"></div>
        <div class="tx"><h3>外国人の方が日本で安心して働く姿を見ると、この仕事の意義を実感します。</h3>
          <div class="mt"><b>新卒入社2年目</b><span>Sales</span></div><div class="nm">レ テ クアン</div>
          <p>特定技能人材やエンジニアの生活支援、企業様との連絡・調整を担当しています。入社後は先輩から丁寧に教えてもらえるため、安心して仕事を覚えられました。若い社員が多く、意見や相談を伝えやすい明るい職場です。人を支えることが好きな方や、日本語を活かして成長したい方におすすめです。私たちと一緒に学びながら、新しいことへ積極的に挑戦していきましょう。</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="前の先輩を見る">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="次の先輩を見る">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">キャリアパス</h2><p>入社後は、1年ごとに役割を広げながら成長していきます。採用の基礎から始め、お客様のメイン担当、新規開拓・マーケティングへと進みます。</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y">入社<b>1年目</b></div><h3>採用の基礎を学ぶ</h3><p>人材の採用業務を担当しながら、申請や入社に必要な書類を一から学びます。</p></div>
      <div class="rc-in"><div class="rc-cp-y">入社<b>2年目</b></div><h3>お客様のメイン担当へ</h3><p>ビジネスマネジメントを学び、企業様のメイン担当としてお客様を任されます。</p></div>
      <div class="rc-in"><div class="rc-cp-y">入社<b>3年目</b></div><h3>新規開拓・マーケティング</h3><p>新しいお客様の開拓や、マーケティングに挑戦します。</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>数字で見るBIGLIGHT</h2><small>${STATS_NOTE}</small></div>
  <div class="rc-data-g">${STATS.map(([n,u,l])=>`<div class="rc-in"><span>${l}</span><b>${n}${statI(u)}</b></div>`).join('')}</div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">募集要項</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>募集職種</dt><dd class="pos"><span><b>① 法人営業（BtoBセールス）</b><small>日本企業への人材サービス提案営業</small></span><span><b>② ルート営業（既存顧客フォロー）</b><small>既存取引先へのフォロー・関係構築</small></span><span><b>③ 外国人管理・支援スタッフ</b><small>外国人スタッフの生活・就労サポート</small></span></dd></div>
    <div><dt>雇用形態</dt><dd>正社員（フルタイム）<br>契約期間：期間の定めなし</dd></div>
    <div><dt>試用期間</dt><dd>3か月（期間中の労働条件の変更なし）</dd></div>
    <div><dt>勤務地</dt><dd>愛知県名古屋市北区如意一丁目112番地 A（本社）<br>（変更の範囲）会社の定める事業所<br>（屋内禁煙）</dd></div>
    <div><dt>業務内容の変更の範囲</dt><dd>会社の定める業務</dd></div>
    <div><dt>勤務時間</dt><dd>9:00〜18:00（休憩1時間）</dd></div>
    <div><dt>休日・休暇</dt><dd>土日祝休み（週休2日制）</dd></div>
    <div><dt>給与</dt><dd>月給 210,000〜350,000円（経験・能力により決定）<br>年2回の賞与あり</dd></div>
    <div><dt>各種手当</dt><dd><ul><li>住宅手当：月20,000円</li><li>営業手当：月0〜60,000円</li><li>営業職：社用車を支給、または私有車借上げ制度（社用車手当）</li><li>交通費全額支給（実費）</li><li>会社支給：ノートパソコン、携帯電話</li></ul></dd></div>
    <div><dt>募集対象</dt><dd>国籍不問<br>日本・ベトナム・インドネシア・ネパール・ミャンマーなど、さまざまな国籍の方を歓迎します。母国語（インドネシア語・ネパール語など）を活かして働きたい方も大歓迎です。</dd></div>
    <div><dt>応募条件</dt><dd><ul><li>Google Workspace（Docs, Sheets, Forms など）が使用できる方</li><li>責任感があり、チームワークを大切にできる方</li><li>外国籍の方：日本語N2以上、日本の専門学校または大学卒業（同等レベル可）</li></ul></dd></div>
    <div><dt>福利厚生</dt><dd><ul><li>社会保険・雇用保険・労災保険完備</li><li>昇進・キャリアアップのチャンス</li></ul></dd></div>
    <div><dt>応募方法</dt><dd>お電話またはお問い合わせフォームよりご連絡ください。担当者が対応いたします。<br><a class="telk" href="tel:0529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">052-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">ご応募にあたりご提供いただいた個人情報は、<a href="${r}privacy/index.html" style="color:var(--accent);text-decoration:underline">プライバシーポリシー</a>に基づき、採用選考の目的にのみ利用します。</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">選考の流れ</h2><p>ご応募から入社まで、約2〜4週間が目安です。</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>ご応募</h3><p>電話またはフォームからご連絡ください。</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>面接</h3><p>名古屋本社またはオンラインで1〜2回。</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>内定</h3><p>条件のご案内と入社日のご相談。</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>入社</h3><p>先輩がマンツーマンで業務をお教えします。</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">採用資料動画</h2><p>BIGLIGHTの仕事と、ルート営業の1日を、3分半の動画でご紹介します。</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="BIGLIGHTの仕事とルート営業の1日を紹介する動画"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">応募・お問い合わせ</h2>
  <p>お電話またはお問い合わせフォームよりご連絡ください。担当者が対応いたします。</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:0529087944">052-908-7944</a><a class="rc-btn g" href="${r}contact/index.html"><span>応募・お問い合わせフォーム</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
`});}

// ---------- CONTACT ----------
function contact(){ const r='../'; return page({root:r,title:'お問い合わせ｜BIGLIGHT株式会社',desc:'外国人材の採用に関する無料相談・お問い合わせと、会社資料のご請求はこちら',body:`
${pageHead('Contact','お問い合わせ・資料請求')}
<section><div class="wrap">
  <div class="ctype" role="tablist" aria-label="ご用件を選択">
    <button type="button" role="tab" id="t-cf" aria-controls="p-cf" aria-selected="true" class="on"><b>お問い合わせ・無料相談</b><small>採用のご相談・ご質問はこちら</small></button>
    <button type="button" role="tab" id="t-dl" aria-controls="p-dl" aria-selected="false"><b>資料請求</b><small>資料を選んで、すぐにご覧いただけます</small></button>
  </div>
</div></section>
<section id="p-cf" role="tabpanel" aria-labelledby="t-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">採用のご相談・お問い合わせ</span><a class="telk" href="tel:0120300832"><b>0120-300-832</b></a><span class="hr"><em>通話無料</em>平日 9:00–18:00</span></div>
    採用人数・職種・時期が未定でも構いません。<br>登録支援機関として、制度の説明からお手伝いします。
    <p class="tel-sub">既にお取引のある企業様・その他のご連絡<br>TEL <a class="telk" href="tel:0529087944"><b>052-908-7944</b></a>　FAX <b>052-908-7267</b></p>
    〒462-0007<br>愛知県名古屋市北区如意一丁目112番地 A</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">お問い合わせ種別<small>必須</small></label><select id="cf-type" name="type"><option>無料相談（採用について）</option><option>アプリについて</option><option>採用について（求職者の方）</option><option>その他</option></select>
    <label for="cf-co">会社名<small>必須</small></label><div class="fld" data-err="入力してください"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="株式会社〇〇" required></div>
    <label for="cf-nm">お名前<small>必須</small></label><div class="fld" data-err="入力してください"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="山田 太郎" required></div>
    <label for="cf-em">メールアドレス<small>必須</small></label><div class="fld" data-err="正しいメールアドレスを入力してください"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.co.jp" required></div>
    <label for="cf-tel">電話番号<small>必須</small></label><div class="fld" data-err="入力してください"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="052-000-0000" required></div>
    <label for="cf-msg">お問い合わせ内容<small>必須</small></label><div class="fld" data-err="入力してください"><textarea id="cf-msg" name="message" placeholder="採用したい職種・人数・時期など" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">送信する<span class="circ">→</span></button></div>
    <p class="note">送信いただいた個人情報は<a href="${r}privacy/index.html">プライバシーポリシー</a>に基づき取り扱います。</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>送信ありがとうございました。</b><p>担当者より3営業日以内にご連絡いたします。お急ぎの場合はお電話（0120-300-832、通話無料）でご連絡ください。</p></div>
</div></section>
<section id="p-dl" role="tabpanel" aria-labelledby="t-dl" hidden><div class="wrap form mtr">
  <form id="dlf" class="in" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <h2 class="mtr-h">ご希望の資料を選んでください</h2>
    <div class="mtr-list">${MATERIALS.filter(m=>m.live).map(m=>`<label class="mtc"><input type="checkbox" name="${m.group?'grp':'item'}" value="${m.id}" data-name="${m.name}"${m.group?' data-sub="dlf-fields"':''}>
      <span class="mtc-im">${m.img?`<img src="${r}img/${m.img}?v=${m.ver().split('?v=')[1]}" alt="${m.name}（表紙）" width="300" height="212">`:'<i>¥</i>'}</span>
      <span class="mtc-tx"><b>${m.name}</b><span>${m.desc}</span>${m.tag?`<em>${m.tag}</em>`:`<small>${m.meta}</small>`}</span>
      <span class="mtc-ck" aria-hidden="true"></span></label>${m.id==='price'?'<div class="mtf" id="dlf-prices" hidden><p>業種を選んでください（複数可）</p></div>':''}${m.group?`<div class="mtf" id="dlf-fields" hidden><p>分野を選んでください（複数可）</p>${SHIRYO.FIELDS.map(f=>`<label><input type="checkbox" name="item" value="field-${f.slug}" data-name="${f.name}ガイド"><span>${f.name.replace('分野','')}</span></label>`).join('')}</div>`:''}`).join('')}</div>
    <div class="mtr-form" id="dlf-more" hidden>
      <h2 class="mtr-h">お送り先</h2><p class="mtr-sel" id="dlf-sel"></p>
      <div class="mtr-g">
        <div><label for="dl-co">会社名<small>必須</small></label><div class="fld" data-err="入力してください"><input id="dl-co" name="company" type="text" autocomplete="organization" placeholder="株式会社〇〇" required></div></div>
        <div><label for="dl-nm">お名前<small>必須</small></label><div class="fld" data-err="入力してください"><input id="dl-nm" name="name" type="text" autocomplete="name" placeholder="山田 太郎" required></div></div>
        <div><label for="dl-em">メールアドレス<small>必須</small></label><div class="fld" data-err="正しいメールアドレスを入力してください"><input id="dl-em" name="email" type="email" autocomplete="email" placeholder="example@company.co.jp" required></div></div>
        <div><label for="dl-tel">電話番号<small class="opt">任意</small></label><div class="fld"><input id="dl-tel" name="tel" type="tel" autocomplete="tel" placeholder="052-000-0000"></div></div>
      </div>
      <div class="send"><button class="pill" type="submit" style="cursor:pointer">資料を受け取る<span class="circ">→</span></button></div>
      <p class="note">送信いただいた個人情報は<a href="${r}privacy/index.html">プライバシーポリシー</a>に基づき取り扱います。</p>
    </div>
  </form>
  <div class="dldone mtr-done" id="dl-done" hidden><b>資料のご請求ありがとうございました。</b><p id="dl-msg"></p></div>
</div></section>
`});}

// ---------- SERVICE DETAIL (v7) ----------
const fieldImg = (r,f) => f.photo ? (f.photo.startsWith('../') ? `${r}img/${f.photo.slice(3)}` : `${r}img/field/${f.photo}`) : `${r}img/field/${f.slug}.svg`;
const serviceTabs = (r,on) => `<div class="tabs">
  <a href="${r}service/index.html" class="${on==='overview'?'on':''}">OVERVIEW <span class="ch">›</span></a>
  <a href="${r}service/tokutei-ginou/index.html" class="${on==='tg'?'on':''}">SPECIFIED SKILLED WORKER <span class="ch">›</span></a>
  <a href="${r}service/engineer/index.html" class="${on==='en'?'on':''}">ENGINEER <span class="ch">›</span></a>
  <a href="${r}service/index.html#fields" class="${on==='field'?'on':''}">FIELDS <span class="ch">›</span></a>
  <a href="${r}case/index.html" class="${on==='case'?'on':''}">CASE <span class="ch">›</span></a>
</div>`;
// 2026-12-26 ảnh lớn đầu trang (LCP): tải ngay (không lazy), mảnh đầu fetchpriority="high"; sizes → seo.cjs gắn srcset bản -w800 cho điện thoại
const slant = (src,alt) => `<div class="slant">${[0,1,2].map(i=>`<div class="s"><img loading="eager"${i?'':' fetchpriority="high"'} sizes="(max-width:1120px) 100vw, 1040px" src="${src}" alt="${alt||''}"></div>`).join('')}</div>`;
// 主力4分野 = lưới ô ảnh; ngành mới (isNew) = 1 hàng kẻ ngang riêng bên dưới
const fieldTiles = (r,all) => { const list = all.filter(f=>!f.isNew), nw = all.filter(f=>f.isNew);
  return `<div class="ftiles">${list.map(f=>`<a class="ftile" href="${r}service/field/${f.slug}/index.html"><div class="im"><img src="${fieldImg(r,f)}" alt="${f.ja}"></div><div class="nm"><span>${f.ja}</span><small>${f.en}</small></div>${circ()}</a>`).join('')}</div>`
  + (nw.length ? `<div class="fnews">${nw.map(f=>`<a class="fnew" href="${r}service/field/${f.slug}/index.html"><div class="im"><img src="${fieldImg(r,f)}" alt="${f.ja}"></div><div class="tx"><span class="lb">NEW FIELD<small>${f.newLabel}</small></span><b>${f.ja}<small>${f.en}</small></b><p>${f.newText}</p></div>${circ()}</a>`).join('')}</div>` : ''); };
// よくある質問 — 特定技能は biglight.jp/faq/ の文面そのまま、技人国は biglight.jp/service/jinzai-shoukai/ の記載から
/* 2026-12-24 料金の目安（CEO）: 登録支援 月額 25,000円〜／1名（基本の金額。これより 高い 見積りも ある）。人材紹介は 分野で 変わる → 金額は 書かない。
   在留資格の 申請書類に かかる 費用は 載せない（CEO 指示）。金額を 変えるときは ここと seo.cjs の FEE だけ。 */
const FEE_SHIEN = 25000, FEE_TAX = '税別', FEE_ASOF = '2026年12月';
const FAQ_TG = [
  ['登録支援の費用はいくらですか？',`登録支援（支援委託）は、特定技能外国人1名あたり月額${FEE_SHIEN.toLocaleString('ja-JP')}円（${FEE_TAX}）からです。義務的支援10項目をすべて含みます。分野・就業場所・ご支援の内容に応じてお見積りします。人材紹介は完全成功報酬で、金額は分野・職種により異なるためお見積りいたします。`],
  ['技能実習と特定技能の違いは何ですか？','<p>技能実習は、外国人が日本で技能や知識を学ぶことを目的とした制度です。一方、特定技能は人手不足分野において即戦力となる外国人材を受け入れるための制度です。</p><p>また、現在は技能実習制度に代わる新制度として「育成就労制度」が創設され、育成就労から特定技能へとステップアップできる仕組みへ移行しています。</p><div class="fpath"><span>育成就労（最大3年）</span><i>→</i><span>特定技能1号（最大5年）</span><i>→</i><span class="hl">特定技能2号（更新制限なし）</span></div><p>特定技能2号へ移行した場合は、長期的な就労が可能となり、配偶者や子どもの帯同も認められます。</p><p>企業様にとっては、長期的な人材育成と安定した人材確保につながる制度です。</p>'],
  ['特定技能外国人を採用するにはどのくらい時間がかかりますか？','国内在住者の場合は約1～3ヶ月、海外からの採用の場合は約3～6ヶ月が一般的です。職種や在留資格の状況によって異なります。'],
  ['日本語能力はどの程度ありますか？','特定技能外国人は、日本語試験および技能試験に合格した人材です。日常業務に必要なコミュニケーション能力を有しています。'],
  ['どのような業種で採用できますか？','製造業、建設業、食品製造業、外食業、自動車運送業、物流倉庫など、特定技能制度で認められている19分野で採用が可能です。'],
  ['トラックなどのドライバーも特定技能で採用できますか？','はい。2024年に「自動車運送業」が特定技能の対象に加わり、トラック・タクシー・バスのドライバーを採用できるようになりました。日本の運転免許の取得や受入れ企業の認証など、他の分野にはない要件があります。BIGLIGHTはトラックドライバーの採用を中心にご支援しています。<a href="../field/unso/index.html">自動車運送業の詳細はこちら</a>'],
  ['倉庫スタッフも特定技能で採用できますか？','2026年1月に「物流倉庫」が特定技能の対象に加わりました。上乗せ基準や試験の実施要領まで公表され、受入れは2027年度の見込みです。倉庫業者のほか、貨物自動車運送事業者も自社の倉庫で受け入れられます。<a href="../field/soko/index.html">物流倉庫の詳細はこちら</a>　<a href="../../logistics/index.html">運送・倉庫のまとめ</a>'],
  ['特定技能外国人は何年間働くことができますか？','特定技能1号は最長5年間就労可能です。さらに要件を満たした場合は特定技能2号へ移行することができます。'],
  ['特定技能2号になるとどうなりますか？','在留期間の更新回数に制限がなくなり、長期的な就労が可能となります。また、配偶者や子どもの帯同も認められています。'],
  ['採用後の生活サポートは必要ですか？','はい。特定技能外国人を受け入れる企業には支援義務があります。BIGLIGHTでは生活支援や各種手続きもサポートしております。'],
  ['転職は可能ですか？','同じ特定技能分野内であれば転職は可能です。そのため、働きやすい環境づくりや定着支援が重要になります。'],
  ['海外から直接採用することはできますか？','はい。海外在住の人材を採用することも可能です。面接から入国手続きまでサポートいたします。'],
  ['受入れに必要な手続きは難しいですか？','在留資格申請や支援計画など一定の手続きが必要ですが、BIGLIGHTがサポートいたしますのでご安心ください。'],
  ['まずは相談だけでも可能ですか？','もちろん可能です。人材不足や採用計画に関するご相談だけでもお気軽にお問い合わせください。'],
];
const FAQ_EN = [
  ['技人国と特定技能の違いは何ですか？','「技術・人文知識・国際業務」は、大学卒業者や専門知識を有する外国人材が日本で働くための在留資格です。単純作業ではなく、専門知識や語学力を活かした業務に従事します。特定技能が現場業務中心であるのに対し、技人国は家族帯同が可能で、将来の管理職候補として採用できます。'],
  ['どのような職種で採用できますか？','IT・システム（システムエンジニア・プログラマーなど）、製造・技術（機械設計・生産技術・品質管理など）、事務・営業（貿易事務・海外営業など）、語学・国際業務（通訳・翻訳など）の専門職です。'],
  ['日本語力はどの程度ありますか？','N2以上の人材が中心です。ビジネス会話や社内コミュニケーションに対応できる人材をご紹介します。'],
  ['学歴の条件はありますか？','原則として大学卒業が必要です。専門学校卒業の人材もご紹介しています。学んだ分野と業務内容の関連性も審査されるため、採用前に業務内容を一緒に整理します。'],
  ['在留資格の手続きもお願いできますか？','はい。在留資格の申請・変更手続きを専門スタッフが代行します。'],
  ['費用はいつ発生しますか？','完全成功報酬のため、採用が決まるまで費用は一切かかりません。'],
];
const faq = (list) => `<div class="faq">${list.map(([q,a])=>`<details><summary><b>Q</b><span>${q}</span><i></i></summary><div class="ans"><b>A</b><div>${a.startsWith('<p>')?a:'<p>'+a+'</p>'}</div></div></details>`).join('')}</div>`;
const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">よくある質問</small></h2>
  ${faq(list)}
</div></section>`;

function serviceTop(){ const r='../'; return page({root:r,title:'事業内容｜BIGLIGHT株式会社',desc:'特定技能 採用支援・技人国 人材紹介。製造・建設・食品・外食の4分野を中心に、自動車運送業（トラック）・物流倉庫にも対応。',body:`
${pageHead('Service','事業内容',serviceTabs(r,'overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">採用から定着まで、ワンストップで。<br>完全成功報酬でご支援します。</p>
  <p class="lead16">BIGLIGHTは名古屋の登録支援機関として、特定技能・技人国の外国人材の紹介と、入社後の定着支援を自社で一貫して行っています。</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>特定技能 採用支援</small></h2>
      <p class="ds">人手不足の19分野に、即戦力の外国人材を。募集・面接から在留資格の手続き、登録支援機関としての義務的支援まで一貫して対応します。</p>
      <div class="acts"><div>詳しく知りたい${pill('特定技能 採用支援', r+'service/tokutei-ginou/index.html')}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="特定技能人材が働く建設現場">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>技人国 人材紹介</small></h2>
      <p class="ds">エンジニア・通訳・貿易事務など、専門知識を持つ高度人材をご紹介します。経験・日本語力・専門性から最適な人材をご提案します。</p>
      <div class="acts"><div>詳しく知りたい${pill('技人国 人材紹介', r+'service/engineer/index.html')}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="CADで設計図を作成するエンジニア">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">BIGLIGHTが強い、<br>4つの主力分野</h2><div class="txt"><p>分野ごとに、現場の課題・対象業務・取得要件・支援内容をまとめています。新たに自動車運送業（トラックドライバー）と物流倉庫（倉庫スタッフ）の採用支援も始めました。その他の分野もお気軽にご相談ください。</p></div></div>
  ${fieldTiles(r,FIELDS)}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ご相談から定着まで、<br>5つのステップ。</h2><div class="txt"><p>ご相談は無料です。採用人数・職種・時期が未定でも構いません。</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>ご相談</h3><p>無料でヒアリングし、課題やご要望を伺います。</p></div>
    <div><b>STEP 02</b><h3>ご提案</h3><p>最適な人材プラン・スケジュールをご提示します。</p></div>
    <div><b>STEP 03</b><h3>マッチング</h3><p>条件に合う人材をご紹介し、面接を実施します。</p></div>
    <div><b>STEP 04</b><h3>入社</h3><p>在留資格・ビザ手続きをワンストップで対応します。</p></div>
    <div><b>STEP 05</b><h3>定着支援</h3><p>入社後も生活・就労をフォローし、長期定着を支えます。</p></div>
  </div>
</div></section>
${contactBox(r)}
`});}

function tokutei(){ const r='../../'; return page({root:r,title:'特定技能 採用支援｜BIGLIGHT株式会社',desc:'特定技能外国人の採用から登録支援機関としての支援まで。',body:`
${pageHead('Specified Skilled Worker','特定技能 採用支援',serviceTabs(r,'tg'))}
<section><div class="wrap">${slant(r+'img/svc-ssw2.jpg','特定技能の現場')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">人手不足の現場に、<br>即戦力の外国人材を。</p>
  <p class="lead16">特定技能は、人手不足が深刻な19分野で、一定の技能と日本語力を持つ外国人材が働くための在留資格です。BIGLIGHTは人材の紹介から在留資格の手続き、入社後の支援までを一貫してお任せいただけます。</p></div>
</div></section>
<section class="tkn-s"><div class="wrap"><div class="tkn">
  <div class="tx"><span class="en">MORE DETAIL</span><h2>特定技能を、もっと詳しく。</h2>
    <p>制度のしくみ、全19分野の要件、受入れの流れ、制度改正の最新情報。受入れ企業のための解説サイト「特定技能ノート」にまとめています。</p></div>
  <div class="ac"><a class="mainb" href="${TK_SITE}/"><span>特定技能ノートを見る</span><i aria-hidden="true">↗</i></a>
    <div class="sub"><a href="${TK_SITE}/field/">全19分野</a><a href="${TK_SITE}/support/">人材サポート</a><a href="${TK_SITE}/research/">BIGLIGHT リサーチ</a><a href="${TK_SITE}/articles/">記事一覧</a></div></div>
</div></div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">特定技能とは</h2><div class="txt"><p>2019年4月に始まった、人手不足の現場で即戦力として働く外国人材のための在留資格です。</p></div></div>
  <ul class="sysck">
    <li>人手不足が深刻な<b>19分野</b>（介護・建設・工業製品製造業・飲食料品製造業・外食業・自動車運送業など）で就労できる在留資格</li>
    <li><b>特定技能1号</b>：技能試験と日本語試験に合格した即戦力。通算で最長5年就労可能</li>
    <li><b>特定技能2号</b>：熟練した技能を持つ人材。在留期間の更新に上限がなく、要件を満たせば家族の帯同も可能</li>
    <li>技能実習2号を良好に修了した方は試験免除で移行でき、帰国した元技能実習生の呼び戻しも可能</li>
    <li>2027年4月から技能実習に代わり「育成就労制度」が開始。育成就労の修了者も特定技能へ移行可能</li>
    <li>受入れ企業には10項目の支援義務があり、登録支援機関（BIGLIGHT）へ全部委託できます</li>
  </ul>
  <h3 class="ctitle">制度比較</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>技能実習</th><th>育成就労</th><th class="hl">特定技能1号</th><th class="hl2">特定技能2号</th></tr></thead>
    <tbody>
      <tr><th>目的</th><td>技能移転による国際貢献</td><td>特定技能1号水準の人材の育成・確保</td><td class="hl">人手不足分野の即戦力の確保</td><td class="hl2">熟練した技能を持つ人材の長期確保</td></tr>
      <tr><th>制度開始</th><td>1993年<br><small>2027年から育成就労へ段階的に移行</small></td><td>2027年4月</td><td class="hl">2019年4月</td><td class="hl2">2019年4月<br><small>2023年に対象分野を拡大</small></td></tr>
      <tr><th>在留期間</th><td>最長5年<br><small>1号1年・2号2年・3号2年</small></td><td>原則3年</td><td class="hl">通算5年<br><small>2号は更新上限なし</small></td><td class="hl2">更新上限なし</td></tr>
      <tr><th>入国時の試験</th><td>なし<br><small>介護のみ日本語要件あり</small></td><td>なし<br><small>介護など一部分野は日本語要件あり</small></td><td class="hl">技能試験・日本語試験<br><small>技能実習2号修了者は免除</small></td><td class="hl2">分野ごとの2号試験＋実務経験<br><small>一部分野は日本語要件あり</small></td></tr>
      <tr><th>転職・転籍</th><td>原則不可</td><td>一定の条件を満たせば本人意向で可能</td><td class="hl">同一の業務区分内などで可能</td><td class="hl2">同一の業務区分内などで可能</td></tr>
      <tr><th>受入れ人数枠</th><td>あり</td><td>あり</td><td class="hl">なし<br><small>介護・建設分野を除く</small></td><td class="hl2">なし<br><small>建設分野を除く</small></td></tr>
      <tr><th>家族の帯同</th><td>不可</td><td>不可</td><td class="hl">原則不可</td><td class="hl2">可能<br><small>配偶者・子</small></td></tr>
      <tr><th>支援を行う機関</th><td>監理団体</td><td>監理支援機関</td><td class="hl">登録支援機関</td><td class="hl2">支援義務なし</td></tr>
    </tbody>
  </table></div>
  <p class="src">出典：出入国在留管理庁「外国人労働者に関する制度概要」をもとに作成。制度は改正されることがあるため、最新の情報は同庁の公表資料をご確認ください。</p>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">Type</h2>
  <dl class="dl">
    <div><dt>特定技能1号</dt><dd>相当程度の知識・経験を要する業務に従事。在留は通算5年まで、家族の帯同は原則不可。</dd></div>
    <div><dt>特定技能2号</dt><dd>熟練した技能を要する業務に従事。在留期間の更新に上限がなく、要件を満たせば家族の帯同も可能。</dd></div>
    <div><dt>必要な試験</dt><dd>分野ごとの技能評価試験と日本語試験（JFT-Basic または JLPT N4以上）。技能実習2号を良好に修了した方は、関連分野で試験が免除されます。</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">登録支援機関として、<br>義務的支援をすべて代行。</h2><div class="txt"><p>法律で定められた10項目の支援を、母国語で行います。</p></div></div>
  <div class="sup10">
    ${['事前ガイダンス','出入国時の送迎','住居確保・生活に必要な契約の支援','生活オリエンテーション','公的手続き等への同行','日本語学習の機会の提供','相談・苦情への対応','日本人との交流促進','転職支援（人員整理等の場合）','定期的な面談・行政機関への通報'].map((t,i)=>`<div><b>${String(i+1).padStart(2,'0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk" id="fee"><div class="wrap">
  <div class="lbl">Fee</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">料金の目安</h2><div class="txt"><p>登録支援は月額の定額、人材紹介は採用が決まってからの成功報酬です。</p></div></div>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">料金</th><th>内容</th></tr></thead>
    <tbody>
      <tr><th>登録支援<br><small>（支援委託）</small></th><td class="hl">月額 ${FEE_SHIEN.toLocaleString('ja-JP')}円〜<small>（${FEE_TAX}）・特定技能外国人1名あたり</small></td><td>法律で定められた義務的支援10項目をすべて代行します。母国語での相談対応、定期面談を含みます。分野・就業場所・ご支援の内容に応じてお見積りします。</td></tr>
      <tr><th>人材紹介</th><td class="hl">完全成功報酬<br><small>金額は分野・職種により異なります</small></td><td>採用が決まるまで費用はかかりません。初期費用・着手金はありません。お見積りは無料です。</td></tr>
    </tbody>
  </table></div>
  <p class="src">${FEE_ASOF}時点の目安です。登録支援の料金は基本の金額で、分野・就業場所・受入れ人数・ご支援の内容によって変わります。詳しくはお見積りいたします。</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">独自の採用チャネル</h2><div class="txt"><p>ベトナム・インドネシア出身の方に向けて、母国語のサイトと無料セミナーを運営しています。特定技能2号を目指す人材と直接つながり、企業様にご紹介しています。</p></div></div>
  <div class="chn">${GLB.map(g=>`<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://','').replace(/\/$/,'')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">主力分野</h2><div class="txt"><p>BIGLIGHTが強い4つの分野と、新たに対応を始めた自動車運送業・物流倉庫です。分野を選ぶと、課題・対象業務・取得要件をご覧いただけます。その他の分野もご相談ください。</p></div></div>
  ${fieldTiles(r,FIELDS)}
</div></section>
${faqSec(FAQ_TG)}
${docCta(r,'guide','material-guide.jpg?v='+GUIDE_PDF_URL.split('?v=')[1],'特定技能ガイド','制度・採用の流れ・支援を、図でわかりやすくまとめました。')}
${contactBox(r)}
`});}

function engineer(){ const r='../../'; return page({root:r,title:'技人国 人材紹介｜BIGLIGHT株式会社',desc:'技術・人文知識・国際業務の在留資格を持つ高度人材のご紹介。',body:`
${pageHead('Engineer','技人国 人材紹介',serviceTabs(r,'en'))}
<section><div class="wrap">${slant(r+'img/engineer-cad.jpg','CADで設計図を作成するエンジニア')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">専門知識と国際感覚を持つ、<br>高度人材をご紹介。</p>
  <p class="lead16">「技術・人文知識・国際業務（技人国）」は、大学・専門学校で学んだ知識や語学力を活かして働くための在留資格です。単純作業ではなく、専門性を活かした業務に従事できます。</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">技術・人文知識・<br>国際業務とは</h2><div class="txt"><p>通称「技人国（ぎじんこく）」。大学や専門学校で身につけた専門知識・語学力を活かし、専門職として働くための就労ビザです。外国人の就労ビザの中で最も多く利用されています。</p></div></div>
  <div class="vcat">
    <div><b>技術</b><small>Engineer</small><p>理学・工学など自然科学分野の知識を要する業務</p><span>例：システムエンジニア、機械設計、CAD、生産技術</span></div>
    <div><b>人文知識</b><small>Specialist in Humanities</small><p>法律・経済・社会学など人文科学分野の知識を要する業務</p><span>例：経理、営業企画、マーケティング、総務</span></div>
    <div><b>国際業務</b><small>International Services</small><p>外国の文化に基盤を持つ思考・感受性を要する業務</p><span>例：通訳・翻訳、海外取引、語学指導、デザイン</span></div>
  </div>
  <ul class="sysck">
    <li><b>学歴・経験</b>：業務に関連する分野で大学（短大含む）または日本の専門学校を卒業。学歴がない場合は実務経験10年以上（国際業務は3年以上）</li>
    <li><b>在留期間</b>：5年・3年・1年・3か月のいずれか。更新回数に上限がなく、長く働き続けられます</li>
    <li><b>家族</b>：配偶者・子どもは「家族滞在」ビザで一緒に暮らせます</li>
    <li><b>報酬</b>：日本人が同じ仕事をする場合と同等以上が必要です</li>
    <li><b>注意</b>：工場のライン作業など、専門知識を必要としない単純作業だけの業務には従事できません</li>
  </ul>
  <h3 class="ctitle">特定技能との違い</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">技術・人文知識・国際業務</th><th>特定技能（1号）</th></tr></thead>
    <tbody>
      <tr><th>学歴</th><td class="hl">原則として大学・専門学校卒業</td><td>不要（技能・日本語試験に合格）</td></tr>
      <tr><th>業務内容</th><td class="hl">専門職（ホワイトカラー）</td><td>現場業務が中心</td></tr>
      <tr><th>在留期間</th><td class="hl">更新上限なし</td><td>通算5年（2号は上限なし）</td></tr>
      <tr><th>家族帯同</th><td class="hl">可能</td><td>原則不可</td></tr>
      <tr><th>支援義務</th><td class="hl">なし</td><td>あり（10項目）</td></tr>
      <tr><th>キャリア</th><td class="hl">管理職・幹部候補として育成可能</td><td>現場の中核人材として活躍</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">主な職種</h2><div class="txt"><p>経験・日本語力・専門性を見極めて、最適な人材をご提案します。</p></div></div>
  <div class="jobs4">
    <div><h3>IT・システム<small>IT</small></h3><p>システムエンジニア／プログラマー／インフラエンジニア／Webエンジニア</p></div>
    <div><h3>製造・技術<small>Engineering</small></h3><p>機械設計／CADオペレーター／生産技術／品質管理／設備保全</p></div>
    <div><h3>事務・営業<small>Business</small></h3><p>貿易事務／海外営業／営業企画／経理・総務</p></div>
    <div><h3>通訳・翻訳<small>Language</small></h3><p>通訳／翻訳／外国人スタッフのコーディネーター</p></div>
  </div>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">Point</h2>
  <dl class="dl">
    <div><dt>学歴・経験</dt><dd>原則として、業務に関連する大学・専門学校の卒業、または一定の実務経験が必要です。</dd></div>
    <div><dt>業務内容</dt><dd>学んだ専門分野と業務内容の関連性が審査されます。採用前に業務内容を一緒に整理します。</dd></div>
    <div><dt>費用</dt><dd>完全成功報酬。採用が決まるまで費用はかかりません。</dd></div>
  </dl>
</div></section>
${faqSec(FAQ_EN)}
${contactBox(r)}
`});}

// ---------- 4 ngành có trang thật trên biglight.jp/service/tokutei-ginou/<slug>/ — nội dung lấy nguyên văn ----------
const SUP10 = ['事前ガイダンス','出入国時の送迎','住居の確保','生活オリエンテーション','公的手続の同行','日本語学習の機会提供','相談・苦情対応','日本人との交流促進','転職支援（非自発的離職時）','定期面談（四半期ごと）'];
const CAREER = (a,b,c) => [['最長3年','育成就労','2027年4月〜',a],['最長5年','特定技能1号','即戦力として活躍',b],['上限なし','特定技能2号','長期就労・家族帯同可能',c]];
const FIELDS = [
 {slug:'kogyo',en:'Manufacturing',ja:'工業製品製造業',photo:'../field-kogyo.jpg',
  lead:'製造現場の即戦力を、<br>特定技能で確保する。',
  desc:'機械金属加工・電気電子機器組立て・金属表面処理をはじめ、幅広い製造現場へ。募集から在留資格手続き、入社後の定着まで、名古屋の登録支援機関BIGLIGHTが一貫支援します。',
  stats:[['56,736','人','工業製品製造業の特定技能'],['173,300','人','5年間の受入れ上限（最多）'],['26.0','%','外国人労働者は製造業が最多']],
  src1:'出典：厚生労働省「外国人雇用状況の届出状況」（令和6年10月末）／出入国在留管理庁「特定技能在留外国人数」（令和7年12月末）・「特定技能の受入れ見込数」（令和6年3月29日閣議決定）',
  issuesH:'製造現場が直面する課題',issuesP:'慢性的な人手不足は、いまや事業の存続にも関わる経営課題です。',
  issues:[['人手不足の慢性化','中小製造業の従業員過不足DIは −18.2（2024年）','コロナ前の不足水準へ逆戻り'],['採用が難しい','正社員が不足する企業は約51%','若年層の減少と現場の高齢化'],['倒産リスクの上昇','人手不足倒産は年441件で過去最多','うち約77%が従業員10人未満'],['技能継承の停滞','熟練技能を引き継ぐ若手が不足','現場ノウハウの断絶リスク']],
  src2:'出典：2025年版ものづくり白書（中小企業景況調査）／帝国データバンク「人手不足に対する企業の動向調査」「人手不足倒産の動向調査」',
  whyP:'工業製品製造業は、特定技能制度の中核を担う分野です。',
  why:[['即戦力で入社','技能試験＋日本語試験に合格済み','入社後すぐ現場で活躍'],['長期就労が可能','1号は通算5年まで就労','2号は更新上限なし・家族帯同可'],['実習生から移行','特定技能の約6割が技能実習ルート','同分野の移行は試験免除'],['制度が後押し','育成就労が2027年4月施行','特定技能へつながる流れが明確に']],
  workH:'対象となる業務と要件',workP:'2024年の制度改正により、旧「素形材産業」「産業機械製造業」「電気・電子情報関連産業」の3分野が統合され、「工業製品製造業分野」となりました。',
  work:[{h:'主な業務区分（全17区分）',items:['機械金属加工','電気電子機器組立て','金属表面処理','紙器・段ボール箱製造','コンクリート製品製造','陶磁器製品製造','印刷・製本','紡織製品製造','縫製','家具製造','ゴム製品製造','かばん製造 ほか']}],
  req:[['特定技能1号','製造分野特定技能1号評価試験に合格し、日本語はJFT-Basic（A2相当）またはJLPT N4以上が必要です。技能実習2号を良好に修了した方は、これらの試験が免除されます。'],['特定技能2号','機械金属加工・電気電子機器組立て・金属表面処理の3区分は特定技能2号の対象。更新上限なし・家族帯同可で、熟練人材の長期定着を実現します。']],
  career:CAREER('現場で技能・日本語を習得','一定の技能と日本語能力を有する人材','在留期間の更新回数に制限なし・配偶者や子どもの帯同が可能'),
  flow:[['お問い合わせ','まずはお気軽にご相談ください。採用のお悩みを伺います。'],['ヒアリング','必要な人材像・業務区分・条件を丁寧にヒアリングします。'],['候補者のご紹介','経験・日本語力・専門性を考慮した最適な人材をご提案します。'],['面接','企業様と候補者の面接を実施。通訳・日程調整もサポートします。'],['内定','双方合意のうえ内定。雇用条件・入社時期を確定します。'],['在留資格手続き','在留資格の申請・変更手続きを専門スタッフが代行します。'],['入社・定着支援','入社後も定期訪問・面談でフォローし、長期定着を支えます。']],
  faq:[['最短でどのくらいで入社できますか？','候補者の状況により異なりますが、選考から在留資格手続きを経て入社まで、目安として数か月程度です。'],['技能実習生からの切替はできますか？','可能です。同分野であれば技能試験・日本語試験が免除され、特定技能へスムーズに移行できます。'],['費用はどのくらいかかりますか？','人材紹介・支援委託の費用は、受入れ人数やご要望により異なります。お見積り・ご相談は無料です。'],['対応エリアはどこまでですか？','名古屋を拠点に、全国の製造現場に対応しています。']]},
 {slug:'kensetsu',en:'Construction',ja:'建設業',photo:'../field-kensetsu.jpg',
  lead:'建設現場の担い手不足を、<br>特定技能で着実に補う。',
  desc:'土木・建築・ライフライン設備。試験に合格した即戦力人材を、JAC加入・受入計画認定・入管手続き・定着支援までワンストップで。名古屋の登録支援機関BIGLIGHTが、採用のリスクと手間をまとめて引き受けます。',
  stats:[['約3.8','万人','建設分野で働く特定技能外国人（全分野中4位）'],['8.0','万人','建設分野の5年間受入れ見込数（2024〜2028年度）'],['69.6','%','建設業就業者はピーク（1997年）比約7割まで減少']],
  src1:'出典：国土交通省「建設業就業者数」／出入国在留管理庁「特定技能在留外国人数」（令和7年12月末）・「特定技能の受入れ見込数」（令和6年3月29日閣議決定）',
  issuesH:'建設現場が直面する4つの課題',issuesP:'人手不足は「一時的」ではなく「構造的」です。担い手の減少と高齢化が同時に進み、2024年問題が拍車をかけています。',
  issues:[['就業者数の長期減少','2024年は477万人（ピーク比69.6%）','1997年ピーク685万人から減少が継続'],['深刻な高齢化','55歳以上が約37%、29歳以下は約12%','ベテランの大量離職期が迫る'],['2024年問題','時間外労働の上限規制が建設業にも適用','一人あたり労働時間が減り必要人員増'],['技能承継の断絶','30〜49歳の中核層が238万→177万人へ','ノウハウを継ぐ次世代が不足']],
  src2:'出典：国土交通省「建設業就業者数の推移」／総務省「労働力調査」',
  whyP:'技能実習と違い、特定技能は「即戦力採用」の制度です。建設分野は特定技能2号まで用意され、長く働いてもらえます。',
  why:[['入社初日から即戦力','技能試験・日本語試験に合格済み','基礎技能と現場コミュニケーションを保有'],['長期雇用・2号で無期限','1号で最長5年','建設は2号あり、上限なし・家族帯同可'],['技能実習からの移行','建設職種の技能実習2号を良好修了で','技能・日本語試験が免除に'],['育成就労で入口も拡大','2027年4月に育成就労が開始','未経験を育て特定技能へつなぐ']],
  workH:'建設分野の対象業務（3区分）',workP:'2022年の再編で、建設分野は「土木」「建築」「ライフライン・設備」の3つの業務区分に統合されました。区分内であれば幅広い作業に従事できます。',
  work:[{h:'土木',p:'道路・トンネル・河川・造成など、インフラの基礎をつくる区分。',items:['とび','土工','コンクリート圧送','鉄筋施工','型枠施工','建設機械施工','トンネル推進工']},{h:'建築',p:'住宅・ビル・工場など、建物の躯体から仕上げまでを担う区分。',items:['建築大工','左官','内装仕上げ','屋根ふき','塗装','鉄筋施工','とび','建築板金']},{h:'ライフライン・設備',p:'電気・通信・配管など、暮らしと建物を支える設備の区分。',items:['配管','電気工事','電気通信','保温保冷','消防設備工事']}],
  req:[['特定技能1号','「建設分野特定技能1号評価試験」または該当職種の技能検定3級 ＋ 日本語試験（JFT-Basic A2 または JLPT N4以上）に合格。建設職種の技能実習2号を良好に修了した方は、両試験が免除されます。在留期間は通算最長5年。'],['特定技能2号','「建設分野特定技能2号評価試験」または技能検定1級 ＋ 班長・職長として複数作業員を指導した実務経験が要件。在留期間の上限なし、要件を満たせば家族帯同も可能です。']],
  rulesH:'建設分野だけの「特別ルール」',rulesP:'建設分野は他分野より要件が厳格です。ここを外すと採用できません。BIGLIGHTがすべて代行・伴走します。',
  rules:[['① 受入計画の認定','必須','入管への在留資格申請の「前に」、国土交通大臣の受入計画認定が必要です。審査は標準で約2ヶ月（地域により3〜4ヶ月）。逆算したスケジュール設計が欠かせません。'],['② JAC（建設技能人材機構）への加入','必須','正会員団体経由、または賛助会員として直接加入（賛助会員の年会費24万円）。加えて受入負担金が月額・1人あたりで発生します（例：海外試験合格者25,000円、国内試験合格者13,500円、技能実習2号修了者12,500円）。'],['③ 月給制・日本人と同等以上の報酬','必須','日給・時給制は不可、必ず月給制です。同等技能の日本人と同等以上の報酬とし、技能習熟に応じた昇給を雇用契約書に明記する必要があります。'],['④ CCUS（建設キャリアアップシステム）登録','必須','受入企業・技能者ともにCCUSへの登録が必要です。就業履歴と保有資格を蓄積し、キャリアと処遇を「見える化」します。'],['⑤ 受入人数の上限','','特定技能外国人と外国人建設就労者の合計が、受入企業の常勤職員数を超えてはなりません（技能実習生はこの人数に含みません）。'],['⑥ 建設特定技能受入計画の遵守','','安全衛生教育、報酬・待遇、キャリア形成など、認定を受けた計画どおりの受入れ・雇用管理が求められ、巡回指導の対象となります。']],
  career:CAREER('現場で技能・日本語を習得。特定技能1号への移行を前提に育成','試験合格済みの即戦力。区分内の実作業を一人で担う中核戦力','班長・職長として現場を指揮。在留期間の更新に上限なし・家族帯同も可能'),
  flow:[['お問い合わせ','採用したい職種・人数・時期をヒアリングします。'],['ニーズ整理・ご提案','現場要件と予算を整理し、最適な採用プランをご提案します。'],['候補者のご紹介・面接','要件に合う候補者を紹介し、オンライン等で面接を実施します。'],['内定・雇用契約','月給制・昇給明記など、建設分野の基準に沿った契約を締結します。'],['JAC加入・CCUS登録','建設技能人材機構への加入、キャリアアップシステム登録を代行します。'],['受入計画の認定申請','国土交通省へ受入計画を申請。認定取得まで伴走します（標準約2ヶ月）。'],['在留資格の申請','認定後、入管へ在留資格を申請。書類作成を一括で代行します。'],['受入れ・定着支援','入国・配属後も、10項目支援と定期面談で長期定着をサポートします。']],
  faq:[['採用決定から就労開始まで、最短でどのくらい？','建設分野は「受入計画認定（標準約2ヶ月）」が必要なため、選考から就労開始まで概ね4〜6ヶ月を見込みます。技能実習からの移行で短縮できる場合もあります。逆算スケジュールはBIGLIGHTが設計します。'],['JACには必ず加入が必要ですか？費用は？','建設分野では加入が必須です。賛助会員として直接加入する場合の年会費は24万円。加えて受入負担金が月額・1人あたりで発生します（海外試験合格者25,000円、国内試験合格者13,500円、技能実習2号修了者12,500円など）。手続きはBIGLIGHTが代行します。'],['技能実習生を特定技能に切り替えられますか？','はい。建設職種の技能実習2号を良好に修了していれば、技能試験・日本語試験が免除され、スムーズに特定技能へ移行できます。雇用中の実習生の継続雇用にも有効です。'],['給与は日給でもよいですか？','建設分野は月給制が必須で、日給・時給制は認められません。同等技能の日本人と同等以上の報酬とし、技能習熟に応じた昇給を雇用契約に明記する必要があります。'],['何人まで受け入れられますか？','特定技能外国人と外国人建設就労者の合計が、御社の常勤職員数を超えない範囲となります（技能実習生は含みません）。人数計画のご相談も承ります。'],['対応エリアは？費用の目安は？','名古屋を拠点に全国の建設現場に対応します。費用は職種・人数・支援範囲により異なり、無料でお見積りします。まずは無料相談をご利用ください。']]},
 {slug:'inshoku',en:'Food Manufacturing',ja:'飲食料品製造業',photo:'../field-inshoku.jpg',
  lead:'食品工場の人手不足を、<br>特定技能で安定させる。',
  desc:'全分野で受入れ「最多」、そして最も需要が旺盛な分野。コンビニ弁当・惣菜・パン・飲料まで、24時間稼働する現場の即戦力を、採用から入管手続き・生活支援・定着まで、名古屋の登録支援機関BIGLIGHTがワンストップでお届けします。',
  stats:[['約6.8','万人','飲食料品製造業で働く特定技能外国人（全分野で第1位）'],['13.9','万人','5年間の受入れ見込数（2024〜2028年度）＝全分野で最大枠'],['2.19','倍','飲食料品製造業の有効求人倍率（全産業平均1.16倍の約2倍）']],
  src1:'出典：出入国在留管理庁「特定技能在留外国人数」（令和7年12月末）・「特定技能の受入れ見込数」（令和6年3月29日閣議決定）／厚生労働省「一般職業紹介状況」',
  issuesH:'食品製造現場が直面する4つの課題',issuesP:'需要は最大、でも人が採れない。食品工場の人手不足は、他業種より一段深刻です。',
  issues:[['慢性的な採用難','有効求人倍率 2.19倍（全産業平均1.16倍）','募集しても応募が集まらない'],['夜勤・交替制の担い手不足','弁当・惣菜工場は24時間フル稼働','交替制を安定して回す人員が不足'],['若手の減少と高齢化','製造業の34歳以下は20年で約121万人減','65歳以上は33万人増、構造が限界に'],['需要に供給が追いつかない','受入れ見込13.9万人に対し充足率は約49%','制度枠の半分しか埋まっていない']],
  src2:'出典：厚生労働省「一般職業紹介状況」／出入国在留管理庁「特定技能在留外国人数」／総務省「労働力調査」',
  whyP:'技能実習と違い、特定技能は「即戦力採用」の制度。飲食料品製造業は2号まで用意され、長く戦力になってもらえます。',
  why:[['入社初日から即戦力','技能測定試験・日本語試験に合格済み','衛生管理や現場作業の基礎を保有'],['長期雇用・2号で無期限','1号で最長5年','2023年に2号対象化、上限なし・家族帯同可'],['技能実習からの移行','食品加工の技能実習2号を良好修了で','技能・日本語試験が免除に'],['育成就労で入口も拡大','2027年4月に育成就労が開始','未経験を育て特定技能へつなぐ']],
  workH:'飲食料品製造業の対象業務',workP:'「飲食料品（酒類を除く）の製造・加工・安全衛生」に関わる一連の現場業務が対象です。区分は分かれておらず、幅広い工程に従事できます。',
  work:[{h:'従事できる主な作業',p:'原材料の受入れから出荷・品質管理まで、食品づくりの現場工程を一通り担えます。',items:['受入検査','前処理・洗浄','計量・切断・混合','加熱・冷却・調理加工','充填・シール・ラベル貼付','検品・抜取検査','金属検出・異物混入防止','包装・仕分け・出荷','品質・衛生管理（HACCP）','機械・器具の洗浄清掃']},{h:'対象となる主な業種',items:['食料品製造業（惣菜・弁当・水産／畜産加工など）','パン・菓子製造業','清涼飲料・茶・氷製造業','スーパー等のバックヤードでの惣菜製造（製造が主）']},{h:'対象外の業務',items:['店舗での接客・調理・配膳（＝外食業分野）','酒類の製造','営業・経理などの管理業務のみ'],off:true}],
  req:[['特定技能1号','「飲食料品製造業特定技能1号技能測定試験」（学科＋実技／約80分）＋ 日本語試験（JFT-Basic A2 または JLPT N4以上）に合格。飲食料品製造分野の技能実習2号を良好に修了した方は、両試験が免除されます。在留期間は通算最長5年。'],['特定技能2号（2023年〜対象）','「飲食料品製造業特定技能2号技能測定試験」＋ 複数の作業員を指導しつつ工程を管理した実務経験が要件。在留期間の上限なし、要件を満たせば家族帯同も可能です。長期定着・幹部候補の受け皿になります。']],
  career:CAREER('現場で技能・日本語を習得。特定技能1号への移行を前提に育成','試験合格済みの即戦力。製造ラインの各工程を一人で担う','工程管理・後輩指導を担う現場リーダー。在留期間の更新に上限なし・家族帯同も可能'),
  flow:[['お問い合わせ','採用したい工程・人数・時期をヒアリングします。'],['ニーズ整理・ご提案','現場要件と予算を整理し、最適な採用プランをご提案します。'],['候補者のご紹介・面接','要件に合う候補者を紹介し、オンライン等で面接を実施します。'],['内定・雇用契約','日本人と同等以上の待遇を満たす雇用条件で契約を締結します。'],['在留資格の申請','入管へ在留資格を申請。必要書類の作成を一括で代行します。'],['入国・受入れ準備','住居・生活インフラの手配、事前ガイダンスを実施します。'],['受入れ・定着支援','配属後も10項目支援と定期面談で長期定着をサポートします。']],
  faq:[['採用決定から就労開始まで、最短でどのくらい？','候補者の状況によりますが、選考から在留資格手続きを経て、概ね数ヶ月で就労開始が目安です。すでに国内在住・技能実習からの移行の場合は、さらに短縮できるケースもあります。逆算スケジュールはBIGLIGHTが設計します。'],['スーパーのバックヤードや惣菜製造も対象になりますか？','製造・加工が主たる業務であれば対象になり得ます。一方で、店舗での接客・調理・配膳（＝外食業分野）は対象外です。御社の業態が対象になるか、無料で判定いたします。'],['技能実習生を特定技能に切り替えられますか？','はい。飲食料品製造・食品加工の技能実習2号を良好に修了していれば、技能試験・日本語試験が免除され、スムーズに特定技能へ移行できます。現に雇用中の実習生の継続雇用にも有効です。'],['5年で必ず帰国してしまいますか？','いいえ。飲食料品製造業は2023年に特定技能2号の対象となりました。2号の試験・実務要件を満たせば在留期間の上限がなくなり、家族帯同も可能です。長く働いてもらえる制度設計です。'],['夜勤や交替制でも働いてもらえますか？','日本人と同様のルール（労働時間・割増賃金・安全衛生）を守れば、夜勤・交替制も可能です。待遇は日本人と同等以上とする必要があります。シフト設計のご相談も承ります。'],['対応エリアは？費用の目安は？','名古屋を拠点に全国の食品工場に対応します。費用は工程・人数・支援範囲により異なり、無料でお見積りします。まずは無料相談をご利用ください。']]},
 {slug:'gaishoku',en:'Food Service',ja:'外食業',photo:'../field-gaishoku.jpg',
  lead:'外食業は「上限到達」。<br>それでも採れる道を、設計する。',
  desc:'2026年4月13日、外食業の特定技能1号は上限到達により新規受入が原則停止。海外からの呼び寄せや他分野からの切替はほぼ不可に。しかし「転職組の受入れ」「技能実習からの移行」「特定技能2号への移行」の3つは今も有効です。名古屋の登録支援機関BIGLIGHTが、御社が採れる最短ルートを設計します。',
  stats:[['5.0','万人','外食業の受入れ上限（2026年1月に下方修正）'],['約88','%','充足率（在留者 約4.4万人／2025年12月末）'],['4/13','〜停止','2026年4月13日受理分から新規受入が原則停止']],
  src1:'出典：出入国在留管理庁「特定技能在留外国人数」（令和7年12月末）・特定技能制度の運用に関する公表資料／制度は変動するため最新の運用は同庁公表資料をご確認ください。',
  notice:{h:'2026年4月13日〜 外食業 特定技能1号の新規受入が原則停止',p:'上限（5万人）到達が見込まれたため、<b>海外からの呼び寄せ（在留資格認定証明書交付申請）</b>と<b>他分野・留学などからの変更</b>は原則不許可となりました。一方で、<b>①外食業内での転職受入れ ②技能実習（給食製造）からの移行 ③在留期間の更新 ④特定技能2号（上限なし）</b>は引き続き可能です。制度は変動するため、最新の運用は出入国在留管理庁の公表資料でご確認ください。BIGLIGHTが個別に可否を判定します。'},
  issuesH:'外食業が直面する課題',issuesP:'人手不足は依然深刻。だからこそ「今いる人材をどう確保・定着させるか」が勝負になります。',
  issues:[['制度枠がほぼ満杯','上限5万人に対し在留者は約4.4万人（充足率88%）','新規の海外採用ルートが事実上閉鎖'],['採っても定着しない','シフト・深夜勤務・繁忙で離職が起きやすい','「辞めさせない仕組み」の重要度が上昇'],['需要は増、人は不足','訪日客の回復で店舗需要は拡大','多言語対応できる人材ニーズも上昇'],['育成就労で入口再拡大','2027年開始の育成就労が新ルートに','未経験を育て特定技能へつなぐ見込み']],
  src2:'出典：出入国在留管理庁「特定技能在留外国人数」（令和7年12月末）ほか公表資料',
  routesH:'新規停止後も、外食業で採れる3つのルート',routesP:'「もう採れない」ではありません。ルールを正しく使えば、まだ採用できます。BIGLIGHTが御社の状況で使える道を見極めます。',
  routes:[['① 転職組の受入れ','在留資格変更（外食業内）','受入れ可','他社で働く外食業の特定技能1号人材を、転職としてスカウト・受入れ。上限の影響を受けず通常審査で進められます。即戦力を最短で確保できる本命ルートです。'],['② 技能実習からの移行','給食製造など','条件付で可','「医療・福祉施設給食製造作業」等の技能実習修了者を、特定技能1号（外食業）へ移行。要件確認は必要ですが、国内人材を活かせる有効な道です。'],['③ 特定技能2号への移行','2023年〜対象・上限なし','受入れ可','2号は上限がなく申請可能。今いる1号人材を2号へ引き上げれば、在留期間の上限なし・家族帯同可で、長期戦力として囲い込めます。']],
  whyH:'いま外食業がやるべきこと',whyP:'入口が狭まった今こそ、「確保・引き上げ・定着」に軸足を移すべきタイミングです。',
  why:[['今いる1号を2号へ','2号は上限なし','管理経験を積んだ人材を長期確保'],['転職市場から即戦力','外食業内の転職受入れは通常審査','試験合格済みの人材を最短で採用'],['定着率を上げて流出を防ぐ','離職1人の重みが増している','生活支援・定期面談で辞めさせない'],['2027年の育成就労に備える','次の入口となる育成就労を見据える','受入れ・支援体制を今から整備']],
  workH:'外食業の対象業務',workP:'「飲食物調理」「接客」「店舗管理」に関わる一連の業務が対象。ホールも厨房も、店舗運営全般を任せられます。',
  work:[{h:'従事できる主な業務',p:'調理から接客、店舗マネジメントまで、飲食店の現場業務を幅広くカバーします。',items:['仕込み・下ごしらえ','調理・盛り付け','デザート・製菓','来店客の案内・オーダー','配膳・下げ膳','レジ・会計','予約管理','食材の発注・在庫管理','厨房清掃・器具の衛生管理','店舗運営・シフト補助']},{h:'対象となる主な業態',items:['レストラン・食堂・ラーメン店','居酒屋・カフェ・ファストフード','持ち帰り・宅配・給食提供施設 など']},{h:'注意点',items:['デリバリー・清掃「のみ」の従事は不可','風俗営業等に該当する店舗は対象外','受入れ後4ヶ月以内に協議会加入が必須'],off:true}],
  req:[['特定技能1号','「外食業特定技能1号技能測定試験」＋ 日本語試験（JFT-Basic A2 または JLPT N4以上）に合格。在留期間は通算最長5年。※2026年4月13日以降、海外からの新規呼び寄せ・他分野からの変更は原則停止中（転職・移行ルートは可）。'],['特定技能2号（2023年〜対象・上限なし）','「外食業特定技能2号技能測定試験」＋ 複数の従業員を指導・監督する店舗管理の実務経験（おおむね2年以上）が要件。在留期間の上限なし、家族帯同も可能です。']],
  career:CAREER('現場で調理・接客・日本語を習得。特定技能への移行を前提に育成','試験合格済みの即戦力。調理・接客・店舗運営を一人で担う','店長候補。店舗管理・スタッフ指導を担い、上限規制の外で長期確保できる。家族帯同も可能'),
  flow:[['お問い合わせ・ルート判定','採用したい人数・時期を伺い、転職／移行／2号のどれで採れるかを判定します。'],['ニーズ整理・ご提案','現場要件と予算を整理し、最適な採用・確保プランをご提案します。'],['候補者のご紹介・面接','転職希望者や移行対象者を紹介し、オンライン等で面接を実施します。'],['内定・雇用契約','日本人と同等以上の待遇を満たす雇用条件で契約を締結します。'],['在留資格の申請・協議会加入','在留資格の変更等を申請し、受入れ後4ヶ月以内の協議会加入まで代行します。'],['受入れ準備','住居・生活インフラの手配、事前ガイダンスを実施します。'],['受入れ・定着支援','配属後も10項目支援と定期面談で長期定着・2号化をサポートします。']],
  faq:[['外食業はもう特定技能で採用できないのですか？','「海外からの新規呼び寄せ」と「他分野・留学からの切替」は2026年4月13日以降、原則停止です。ただし①外食業内での転職受入れ、②技能実習（給食製造など）からの移行、③特定技能2号への移行は引き続き可能です。御社の状況で使えるルートを無料で判定します。'],['今いる特定技能1号の在留期間の更新はできますか？','はい。更新申請は上限規制の対象外で、通常どおり審査されます。既存人材の継続雇用に影響はありません。'],['2号にすると何が変わりますか？','特定技能2号は在留期間の上限がなく（更新を続ければ実質的に長期就労が可能）、家族帯同も認められます。上限規制の影響も受けません。店舗管理の実務経験と2号試験が要件です。'],['協議会への加入は必要ですか？','必要です。外食業では受入れ開始後4ヶ月以内の「食品産業特定技能協議会」加入が義務で、未加入だと在留更新が不許可になるリスクがあります。加入手続きはBIGLIGHTが代行します。'],['対応エリアは？費用の目安は？','名古屋を拠点に全国の飲食店・給食施設に対応します。費用は人数・支援範囲により異なり、無料でお見積りします。まずは無料相談をご利用ください。']]},
 // 2026-10-16 ngành mới — trục chính トラック. Nguồn: 国交省「特定技能制度における自動車運送業分野の制度概要」(2026-01), 運用方針 令和8年1月23日閣議決定, 日本海事協会.
 {slug:'unso',en:'Transportation',ja:'自動車運送業',photo:'../field-unso.jpg',isNew:true,
  newLabel:'2024年に特定技能の対象に追加',
  newText:'トラックドライバーの採用を中心にご支援します。評価試験の合格者のご紹介から、外免切替の伴走、特定技能1号への変更、乗務開始後の定着まで。',
  lead:'ドライバー不足を、<br>特定技能で補う。',
  desc:'2024年に特定技能の対象となった自動車運送業。BIGLIGHTはトラックドライバーを中心に、評価試験合格者のご紹介から、在留資格「特定活動」での入国、外免切替の伴走、特定技能1号への変更、乗務開始後の定着まで、名古屋の登録支援機関としてワンストップでご支援します。',
  stats:[['2.21','万人','自動車運送業分野の5年間の受入れ見込数（2024〜2028年度）'],['34','%','対策をとらない場合の2030年度の輸送力不足（試算）'],['4,448','人','評価試験の累計合格者（うちトラック3,676人）']],
  src1:'出典：「自動車運送業分野における特定技能の在留資格に係る制度の運用に関する方針」（令和8年1月23日閣議決定）／国土交通省「国土交通白書2024」／日本海事協会 自動車運送業分野特定技能1号評価試験 実施状況（2026年1月末時点）',
  issuesH:'運送の現場が直面する4つの課題',issuesP:'荷物は増え、運ぶ人は減っています。2024年問題で一人あたりの乗務時間も短くなり、人手の確保は待ったなしの経営課題です。',
  issues:[['輸送力の不足','2030年度に輸送力が約34%不足する試算','対策なしの場合、2024年度も約14%不足'],['ドライバーの高齢化','就業者の49.8%が50歳以上','30歳未満はわずか10.4%'],['2024年問題','2024年4月から時間外労働の上限（年960時間）が適用','一人で運べる距離・時間が減少'],['外国人材の受入れが始動','評価試験の合格者は累計4,448人','受入れ見込数2.21万人に対し、受入れはまだ始まったばかり']],
  src2:'出典：国土交通省「国土交通白書2024」（持続可能な物流の実現に向けた検討会 最終取りまとめ）／国土交通省 関東運輸局資料（令和5年度）／日本海事協会',
  whyP:'自動車運送業の特定技能は、日本の運転免許を入国後に取得できる仕組みになっています。試験に合格した人材を、免許取得から乗務まで計画的に育てられます。',
  why:[['試験合格済みの人材','評価試験＋日本語試験に合格','運転の知識・法令・安全の基礎を確認済み'],['免許は日本で取得','入国後、最長6か月の「特定活動」で外免切替','取得後に特定技能1号へ変更'],['合格者が増えている','評価試験の累計合格者は4,448人','うち約8割がトラック区分'],['いま動けば先行できる','受入れ見込数2.21万人に対し受入れは始まったばかり','早く始めた企業から人材を確保']],
  workH:'自動車運送業の<br>対象業務（3区分）',workP:'「トラック」「タクシー」「バス」の3つの業務区分があります。BIGLIGHTはトラックを主力に、タクシー・バスもご相談に応じて対応します。',
  work:[{h:'トラック（主力）',p:'事業用トラックの運転と、荷物の積み降ろしなどの付随業務。第一種運転免許で乗務できます。',items:['運行業務（運転）','荷役業務（積込み・荷降ろし）','乗務前後の点呼・日常点検','運転日報の記録']},{h:'タクシー・バス',p:'旅客の運送と、乗客への接遇。第二種運転免許の取得と新任運転者研修の修了が必要です。',items:['運行業務（運転）','接遇業務（乗客対応）','乗務前後の点呼・日常点検','運転日報の記録']},{h:'対象外・注意点',items:['派遣での受入れ（直接雇用のみ）','国際運転免許だけでの乗務','特定技能2号・育成就労（設けられていません）'],off:true}],
  req:[['トラック（特定技能1号）','「自動車運送業分野特定技能1号評価試験（トラック）」＋ 日本語試験（JFT-Basic または JLPT N4以上）に合格。日本の第一種運転免許が必要で、入国後は在留資格「特定活動」（最長6か月・更新不可）の間に外免切替を行います。'],['タクシー・バス（特定技能1号）','各区分の評価試験 ＋ 日本語 JLPT N3以上（日本語サポーターが同乗する場合などはN4相当で可）。第二種運転免許の取得と新任運転者研修の修了が必要で、準備期間の「特定活動」は最長1年・更新不可です。'],['受入れ企業の要件','道路運送法に基づく自動車運送事業者であること、国土交通省の「自動車運送業分野特定技能協議会」の構成員になること、「働きやすい職場認証制度」の認証（トラックは「Gマーク」でも可）を取得していることなどが必要です。'],['特定技能2号','自動車運送業分野には、2026年10月時点で特定技能2号は設けられていません。在留期間は特定技能1号として通算最長5年です。']],
  rulesLbl:'Transport Rules',rulesH:'自動車運送業だけの<br>「特別ルール」',rulesP:'免許・認証・研修など、他の分野にはない要件があります。準備に時間がかかるものもあるため、早めの確認が大切です。',
  rules:[['① 協議会の構成員になる','必須','国土交通省が設置する「自動車運送業分野特定技能協議会」に加入します。加入の確認には約1か月かかります。支援を委託する登録支援機関も構成員であることが条件です。'],['② 働きやすい職場認証（Gマーク）','必須','「働きやすい職場認証制度」の認証を取得していること。トラック運送事業者は、「Gマーク」（安全性優良事業所）の認定でも要件を満たします。'],['③ 日本の運転免許','必須','国際運転免許だけでは乗務できません。トラックは第一種、タクシー・バスは第二種の免許が必要です。外免切替は2025年10月から知識確認が厳しくなっています。'],['④ 直接雇用のみ','必須','派遣での受入れは認められていません。受入れ企業が直接雇用し、日本人と同等以上の報酬とします。'],['⑤ 新任運転者研修','タクシー・バス','タクシー・バスでは、乗務の前に法令・接遇・地理・安全に関する新任運転者研修を修了する必要があります。'],['⑥ 日本語の研修','','乗務開始までの準備期間に、日本語の研修も行います。タクシー・バスでN4相当の人材を受け入れる場合は、日本語サポーターの同乗が条件になります。']],
  roadH:'乗務開始までの<br>道のり',roadP:'入国後、日本の運転免許を取るまでは在留資格「特定活動」で準備します。この期間は更新できないため、逆算した計画が欠かせません。',
  road:[{h:'トラック',s:'特定活動 最長6か月',steps:[['採用・雇用契約',''],['評価試験・日本語試験に合格',''],['「特定活動」で入国',''],['外免切替・日本語研修','最長6か月'],['特定技能1号へ変更',''],['乗務開始','']]},{h:'タクシー・バス',s:'特定活動 最長1年',steps:[['採用・雇用契約',''],['評価試験・日本語試験に合格',''],['「特定活動」で入国',''],['外免切替・第二種免許取得','約6か月'],['新任運転者研修',''],['特定技能1号へ変更',''],['乗務開始','']]}],
  roadSrc:'出典：国土交通省「特定技能制度における自動車運送業分野の制度概要」。すでに日本の運転免許を持つ国内在住者は、特定活動を経ずに特定技能1号へ変更できる場合があります。',
  careerLbl:'Step Up',careerH:'トラックドライバーの<br>ステップアップ',careerP:'特定技能1号の在留期間（通算最長5年）の中で、経験を積みながら運転できる車両を広げていけます。',
  career:[['入社〜','普通免許','外免切替で取得','小型トラックで、配送・荷役の経験を積みます。'],['経験2年〜','中型免許','普通免許などの経験2年以上','中型トラックへ。運べる荷物と仕事の幅が広がります。'],['経験3年〜','大型免許','普通免許などの経験3年以上','大型トラックで長距離輸送も担える、中核のドライバーへ。']],
  careerNote:'自動車運送業分野には、2026年10月時点で特定技能2号・育成就労は設けられていません。特定技能1号の在留は通算最長5年です。制度は改正されることがあるため、最新の情報は出入国在留管理庁・国土交通省の公表資料をご確認ください。',
  flow:[['お問い合わせ','運ぶもの・車両・人数・時期を伺います。'],['受入れ要件の確認','協議会への加入、働きやすい職場認証（Gマーク）など、受入れの条件を確認します。'],['候補者のご紹介・面接','評価試験・日本語試験の合格者をご紹介し、オンライン等で面接を実施します。'],['内定・雇用契約','直接雇用で、日本人と同等以上の待遇の雇用契約を締結します。'],['「特定活動」の申請','免許を取るまでの準備期間の在留資格を申請します。書類作成は一括で代行します。'],['入国・免許の取得','住居や生活の立ち上げを支援し、外免切替と日本語研修に伴走します（トラックは最長6か月）。'],['特定技能1号へ変更','免許の取得後、特定技能1号への在留資格の変更を申請します。'],['乗務開始・定着支援','乗務開始後も、10項目の支援と定期面談で長く働ける環境を支えます。']],
  faq:[['外国人に日本の運転免許は必要ですか？国際運転免許では働けませんか？','日本の運転免許が必要です。国際運転免許だけでは事業用の自動車に乗務できません。入国後、在留資格「特定活動」（トラックは最長6か月）の間に外免切替を行い、取得後に特定技能1号へ変更します。'],['タクシーやバスのドライバーも採用できますか？','採用できます。ただし第二種運転免許の取得と新任運転者研修が必要で、日本語はJLPT N3以上（日本語サポーターが同乗する場合などはN4相当で可）が求められ、準備期間も最長1年と長くなります。BIGLIGHTは要件がより明確なトラックから始めることをおすすめしています。'],['「働きやすい職場認証」を持っていません。受け入れられますか？','トラック運送事業者は「Gマーク」（安全性優良事業所）の認定でも要件を満たします。どちらもない場合は、先に認証の取得が必要です。取得までの進め方もご相談ください。'],['採用決定から乗務開始まで、どのくらいかかりますか？','トラックの場合、選考・在留資格の手続きに数か月、入国後の免許取得に最長6か月を見込み、合計でおおむね半年〜1年程度が目安です。国内在住で日本の免許をすでに持つ方は、さらに短くなる場合があります。'],['5年たったらどうなりますか？','2026年10月時点で、自動車運送業分野には特定技能2号が設けられていないため、特定技能1号の通算5年が上限です。制度の改正状況を見ながら、在留期限が近づいた段階で取りうる選択肢をご案内します。'],['対応エリアは？費用の目安は？','名古屋を拠点に全国の運送会社に対応します。費用は人数・支援範囲により異なり、無料でお見積りします。まずは無料相談をご利用ください。']]},
 // 2026-11-03 ngành mới 物流倉庫 (閣議決定 2026-01-23, 受入れ 2027年度見込み). Số liệu/điều kiện: redesign/facts.json (khối「制度の現在地」) + 運用方針・上乗せ基準概要・運用要領別冊.
 {slug:'soko',en:'Logistics Warehouse',ja:'物流倉庫',photo:'../field-soko.jpg',isNew:true,
  newLabel:'2026年に特定技能の対象に追加（受入れは2027年度の見込み）',
  newText:'倉庫スタッフの採用を、受入れ開始に向けていまから準備します。受入れ企業の類型・倉庫管理システム・協議会の確認から、試験合格者の確保、入社後の定着まで。',
  lead:'倉庫の人手不足に、<br>次の一手を。',
  desc:'2026年1月に特定技能の対象となった物流倉庫分野。入出庫・保管・ピッキングなどの倉庫作業に、試験に合格した外国人材を受け入れられるようになります。評価試験と協議会の準備が国で進んでおり、受入れは2027年度の見込みです。名古屋の登録支援機関BIGLIGHTが、要件の確認から候補者の確保、入社後の定着までをご支援します。',
  stats:[['1.14','万人','物流倉庫分野の受入れ見込数（特定技能1号・2026〜2028年度の3年間）'],['5.51','万人','2028年度に見込まれる物流倉庫分野の人手不足（対策をとらない場合）'],['2.54','倍','物流倉庫分野の求人数／応募人数（ハローワーク経由・2024年）']],
  src1:'出典：「物流倉庫分野における特定技能の在留資格に係る制度の運用に関する方針及び育成就労に係る制度の運用に関する方針」（令和8年1月23日閣議決定）',
  issuesH:'物流倉庫の現場が直面する4つの課題',issuesP:'ECの拡大で荷物は増え続け、倉庫で働く人は足りていません。生産性向上と国内人材の確保を進めても、なお不足が残る見込みです。',
  issues:[['人手不足が常態化','2024年時点の不足は約1万9,000人','求人数は応募数の2.54倍'],['一人あたりの負担増','従業員1人あたりの所管面積は633㎡→674㎡（2019→2023年度）','省力化が追いつかない現場も'],['2028年度に5.5万人不足','生産性向上・女性/高齢者の起用でも1.8万人の不足が残る試算','外国人材が「最後の一手」に'],['制度の受入れ準備が進む','上乗せ基準・運用要領・試験要領まで公表','2027年度の受入れ開始に向け、いまが準備期']],
  src2:'出典：「物流倉庫分野における特定技能の在留資格に係る制度の運用に関する方針」（令和8年1月23日閣議決定）／国土交通省「物流倉庫分野における特定技能・育成就労外国人の受入れ」',
  whyH:'Why Now',whyP:'受入れ開始は2027年度の見込みですが、協議会への加入や倉庫管理システムの確認など、会社側の準備には時間がかかります。先に整えた企業から、合格者を迎えられます。',
  why:[['試験に合格した即戦力','評価試験＋日本語試験に合格','保管・荷役・流通加工・安全衛生の基礎を確認済み'],['運送会社も受け入れられる','貨物自動車運送事業者は類型Cの受入れ機関','自社の倉庫でドライバーと倉庫スタッフをまとめて採用'],['育成就労から育てる道も','2027年4月から育成就労（最長3年）が開始','特定技能1号へつながる人材の入口に'],['準備した企業から先行','協議会・WMS・直接雇用の条件を先に整備','受入れ開始と同時に動き出せる']],
  workH:'物流倉庫分野の<br>対象業務',workP:'物流倉庫において、倉庫内で行われる貨物の入出庫・保管その他の倉庫作業が対象です。運送に伴う荷役として引き受けている作業は対象外です。',
  work:[{h:'主な業務',p:'倉庫作業の中心となる業務です。倉庫管理システム（WMS）を使った作業が前提になります。',items:['入出庫貨物の受渡し・検品','貨物の移動（フォークリフト等）','保管庫への格納','ピッキング','流通加工','在庫管理（WMSへの入力）']},{h:'関連業務（付随的に可）',p:'日本人の倉庫スタッフが通常行う関連業務には、付随的に従事できます。',items:['事務所への連絡・報告','作業場所の整理整頓・清掃','台風等への備え','安全衛生・教育訓練の会議']},{h:'対象外・注意点',items:['包装されていない食品に直接触れる業務','運送に伴う荷役として引き受けている作業','営業倉庫登録のない倉庫での作業','派遣での受入れ（直接雇用のみ）'],off:true}],
  req:[['特定技能1号（倉庫スタッフ）','「物流倉庫分野特定技能1号評価試験」（日本海事協会）＋ 日本語試験（JFT-Basic A2.2 または JLPT N4以上）に合格。技能実習2号を良好に修了した方は日本語試験が免除され、修得した技能に関連性があれば技能試験も免除されます。在留期間は通算最長5年。'],['育成就労（2027年4月〜）','日本語はA1相当（JLPT N5等）の合格または日本語講習の受講から。最長3年の育成を経て、特定技能1号評価試験に合格すれば特定技能へ移行できます。'],['受入れ企業の要件','倉庫業者・倉庫作業の受託会社・貨物自動車運送事業者のいずれかで、営業倉庫登録のある倉庫で就業させること。倉庫管理システムの利活用、分野別協議会への加入、直接雇用などの上乗せ基準があります（下の「特別ルール」参照）。'],['特定技能2号','物流倉庫分野には、2026年11月時点で特定技能2号は設けられていません。在留期間は特定技能1号として通算最長5年です。']],
  rulesLbl:'Warehouse Rules',rulesH:'物流倉庫分野だけの<br>「上乗せ基準」',rulesP:'倉庫管理システムの利活用や事業者の類型など、他の分野にはない要件があります。協議会への報告義務もあるため、早めの確認が大切です。',
  rules:[['① 受入れ企業の類型（A・B・C）','必須','A：倉庫業の登録を受けた倉庫業者。B：倉庫業者が営業に使う倉庫で、委託を受けて倉庫作業を行う会社。C：一般・特定貨物自動車運送事業者（自社が占有する倉庫、または運送に関連して有償で引き受ける倉庫作業）。いずれかに当てはまる必要があります。'],['② 営業倉庫登録のある倉庫','必須','就業場所は、倉庫業法の営業倉庫登録がされた倉庫です。運送事業者の場合は、自社車両や自社手配の庸車が出入りする自社占有の倉庫が対象です。'],['③ 倉庫管理システム（WMS）の利活用','必須','入庫管理・在庫管理・出庫管理の機能を持つ情報システムを利活用していること。さらに、WMSと連携して機能が広がる機器・システムを継続して使い、協議会に加入した日から1年以内にその状況を報告します。'],['④ 分野別協議会への加入','必須','国土交通省が設置する協議会の構成員になり、在留諸申請の前に加入します。支援を委託する登録支援機関も構成員であることが条件です。協議会は2026年10月時点で設置に向けて調整中です。'],['⑤ 直接雇用のみ','必須','労働者派遣での受入れは認められていません。受入れ企業が直接雇用し、日本人と同等以上の報酬とします。'],['⑥ 実務経験証明書の発行','必須','雇用していた外国人材から求めがあれば、実務経験を証明する書面を交付します。類型Bの会社は、委託元の倉庫業者と協力して就労支援を行う「雇用継続協定書」も作成します。']],
  roadH:'受入れ開始までの<br>道のり',roadP:'受入れは2027年度の見込みです。試験の合格者が出るまでの間に、会社側の要件を整え、候補者の確保を進めます。',
  road:[{h:'倉庫スタッフ',s:'いま準備 → 2027年度に入社',steps:[['要件の確認','類型・倉庫・WMS'],['協議会に加入','設置後'],['候補者の確保','試験合格者'],['雇用契約・在留資格申請',''],['入国・受入れ準備',''],['入社・定着支援','2027年度']]}],
  roadSrc:'出典：国土交通省「物流倉庫分野における特定技能・育成就労外国人の受入れ」／運用要領別冊（令和8年9月18日公表）。試験・協議会の最新状況は、このページの「制度の現在地」をご覧ください。',
  careerLbl:'Career Path',careerH:'育成就労 → 特定技能1号',careerP:'2027年4月に始まる育成就労から特定技能1号へ、段階的にスキルを高めていけます。',
  career:[['最長3年','育成就労','2027年4月〜','日本語A1相当から。現場で技能と日本語を学び、特定技能1号評価試験をめざします。'],['最長5年','特定技能1号','試験合格の即戦力','入出庫・保管・ピッキング・流通加工を一人で担う中核スタッフへ。'],['—','特定技能2号','現時点では対象外','物流倉庫分野に2号は設けられていません。制度改正があれば更新します。']],
  careerNote:'物流倉庫分野には、2026年11月時点で特定技能2号は設けられていません。特定技能1号の在留は通算最長5年です。制度は改正されることがあるため、最新の情報は出入国在留管理庁・国土交通省の公表資料をご確認ください。',
  flow:[['お問い合わせ','倉庫の種類・業務・人数・時期を伺います。'],['受入れ要件の確認','事業者の類型、営業倉庫登録、倉庫管理システム、直接雇用の条件を確認します。'],['協議会への加入','協議会の設置後、在留諸申請の前に加入します。手続きは一緒に進めます。'],['候補者のご紹介・面接','評価試験・日本語試験の合格者をご紹介し、オンライン等で面接を実施します。'],['内定・雇用契約','直接雇用で、日本人と同等以上の待遇の雇用契約を締結します。'],['在留資格の申請','在留資格認定証明書の交付申請などの書類作成を一括で代行します。'],['入社・定着支援','住居や生活の立ち上げを支援し、10項目の支援と定期面談で長く働ける環境を支えます。']],
  faq:[['物流倉庫分野は、いつから採用できますか？','2026年1月に特定技能の対象となり、上乗せ基準・運用要領・試験の実施要領まで公表されています。評価試験の合格者が出てからの受入れになるため、入社は2027年度の見込みです。協議会は国が設置に向けて調整中です。'],['運送会社ですが、自社の倉庫で受け入れられますか？','受け入れられます。一般・特定貨物自動車運送事業者は、自社が占有する倉庫での倉庫作業、または運送に関連して有償で引き受けている倉庫作業について、受入れ機関（類型C）になれます。運送に伴う荷役として行う作業は対象外なので、業務の切り分けを一緒に整理します。'],['倉庫管理システム（WMS）がないと受け入れられませんか？','入庫・在庫・出庫を管理する情報システムの「利活用」が要件です。自社で所有していなくても、就業する事業所で使える状態であれば問題ありません。あわせて、WMSと連携して機能が広がる機器・システムを継続して使い、協議会加入から1年以内に報告する必要があります。'],['荷主企業の自社倉庫でも受け入れられますか？','就業場所は営業倉庫登録のある倉庫に限られ、受入れ機関も倉庫業者・倉庫作業の受託会社・貨物自動車運送事業者のいずれかです。営業倉庫登録のない自社倉庫は、現在の基準では対象になりません。'],['フォークリフトの運転は任せられますか？','貨物の移動は対象業務に含まれます。フォークリフトの運転には、日本人と同じく技能講習（最大荷重1トン以上）などの資格が必要です。入社後の資格取得もご相談ください。'],['対応エリアは？費用の目安は？','名古屋を拠点に全国の物流倉庫に対応します。費用は人数・支援範囲により異なり、無料でお見積りします。まずは無料相談をご利用ください。']]},
];
const n2 =k => String(k+1).padStart(2,'0');
const card4 = list => `<div class="flow f4">${list.map(([h,a,b],k)=>`<div><b>${n2(k)}</b><h3>${h}</h3><p>${a}<br>${b}</p></div>`).join('')}</div>`;
const blkHead = (lbl,h,p) => `<div class="lbl">${lbl}</div><div class="two" style="margin-top:24px"><h2 style="font-size:36px">${h}</h2><div class="txt"><p>${p}</p></div></div>`;
function fieldPage(f,i){ const r='../../../'; const prev=FIELDS[(i+FIELDS.length-1)%FIELDS.length], next=FIELDS[(i+1)%FIELDS.length];
  return page({root:r,title:`${f.ja}の特定技能採用｜BIGLIGHT株式会社`,desc:`${f.ja}で特定技能外国人を採用するための課題・対象業務・要件・支援内容。`,body:`
<section class="ph"><div class="wrap">
  <div class="crumb"><a href="${r}service/index.html">SERVICE</a><span>/</span><a href="${r}service/tokutei-ginou/index.html">SPECIFIED SKILLED WORKER</a><span>/</span>${f.en.toUpperCase()}</div>
  <div class="phh"><span class="en" aria-hidden="true">${f.en}</span><h1 class="ja-lb">${f.ja}の特定技能採用</h1></div>${dots}
</div></section>
<section><div class="wrap" style="margin-top:60px">${slant(fieldImg(r,f),f.ja)}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">Overview</h2>
  <div><p class="lead28" style="margin-top:0">${f.lead}</p><p class="lead16">${f.desc}</p>
    <div class="fstats">${f.stats.map(([n,u,l])=>`<div><b>${n}<i>${u}</i></b><span>${l}</span></div>`).join('')}</div>
    <p class="src">${f.src1}</p></div>
</div></section>
${f.notice?`<section class="blk" style="padding-top:80px"><div class="wrap"><div class="fnotice"><b>重要なお知らせ</b><h3>${f.notice.h}</h3><p>${f.notice.p}</p></div></div></section>`:''}
<section class="blk"><div class="wrap">${blkHead('Issues',f.issuesH,f.issuesP)}${card4(f.issues)}<p class="src">${f.src2}</p></div></section>
${f.routes?`<section class="blk"><div class="wrap">${blkHead('3 Routes',f.routesH,f.routesP)}
  <div class="froutes">${f.routes.map(([h,s,tag,p])=>`<div><span class="tg">${tag}</span><h3>${h}</h3><small>${s}</small><p>${p}</p></div>`).join('')}</div></div></section>`:''}
<section class="blk"><div class="wrap">${blkHead(f.whyH?'Why Now':'Why SSW',f.whyH||'なぜ今「特定技能」なのか',f.whyP)}${card4(f.why)}</div></section>
<section class="blk"><div class="wrap">${blkHead('Target Work',f.workH,f.workP)}
  <div class="fwork">${f.work.map(g=>`<div class="${g.off?'off':''}"><h3>${g.h}</h3>${g.p?`<p>${g.p}</p>`:''}<div class="chips">${g.items.map(t=>`<span>${t}</span>`).join('')}</div></div>`).join('')}</div>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en long">Requirements<small class="ja-sub">取得要件</small></h2>
  <dl class="dl">${f.req.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
</div></section>
${LOGI.factsBlock(r,f.slug)}
${f.rules?`<section class="blk"><div class="wrap">${blkHead(f.rulesLbl||'Construction Rules',f.rulesH,f.rulesP)}
  <div class="frules">${f.rules.map(([h,tag,p])=>`<div><h3>${h}${tag?`<span class="tg">${tag}</span>`:''}</h3><p>${p}</p></div>`).join('')}</div></div></section>`:''}
${f.road?`<section class="blk"><div class="wrap">${blkHead('Roadmap',f.roadH,f.roadP)}
  <div class="froad">${f.road.map(l=>`<div class="ln"><div class="rh"><h3>${l.h}</h3><small>${l.s}</small></div><ol>${l.steps.map(([t,d],k)=>`<li class="${k===l.steps.length-1?'end':''}"><b>${k===l.steps.length-1?'GOAL':'STEP '+n2(k)}</b><span>${t}</span>${d?`<small>${d}</small>`:''}</li>`).join('')}</ol></div>`).join('')}</div>
  ${f.roadSrc?`<p class="src">${f.roadSrc}</p>`:''}</div></section>`:''}
<section class="blk"><div class="wrap">${blkHead(f.careerLbl||'Career Path',f.careerH||'育成就労 → 特定技能1号 → 2号',f.careerP||'段階的にスキルを高めながら、長期的に活躍できる仕組みです。')}
  <div class="fcareer">${f.career.map(([term,h,s,p])=>`<div><small>${term}</small><h3>${h}</h3><b>${s}</b><p>${p}</p></div>`).join('<i>→</i>')}</div>
  ${f.careerNote?`<p class="fnote">${f.careerNote}</p>`:''}
</div></section>
<section class="blk"><div class="wrap">${blkHead('Our Support','BIGLIGHTの支援内容','法定の義務的支援10項目を含め、採用から定着までワンストップで代行します。')}
  <div class="sup10">${SUP10.map((t,k)=>`<div><b>${n2(k)}</b><span>${t}</span></div>`).join('')}</div>
</div></section>
<section class="blk"><div class="wrap">${blkHead('Flow',`ご利用の流れ（${f.flow.length}ステップ）`,'お問い合わせから就労開始まで、面倒な手続きはすべてBIGLIGHTが代行します。')}
  <div class="flow f4">${f.flow.map(([h,p],k)=>`<div><b>STEP ${n2(k)}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>
${faqSec(f.faq)}
<section class="blk"><div class="wrap">
  <div class="fnav"><a href="${r}service/field/${prev.slug}/index.html"><span class="ar">←</span><div><small>PREV</small>${prev.ja}</div></a><a href="${r}service/index.html#fields" class="all">対応分野一覧</a><a href="${r}service/field/${next.slug}/index.html" class="nx"><div><small>NEXT</small>${next.ja}</div><span class="ar">→</span></a></div>
</div></section>
${docCta(r,'field-'+f.slug,'material-field-'+f.slug+'.jpg?v='+SHIRYO_V,SHIRYO.FIELDS.find(x=>x.slug===f.slug).name+'ガイド','この分野の仕事・条件・受入れの流れをまとめました。')}
${contactBox(r)}
`});}

// ---------- v17: Strength / 数字 / 導入事例 / Download (nội dung từ biglight.jp hiện tại) ----------
// 2026-12-21 CEO: chỉ 3 con số thế mạnh (bỏ 2021 設立), 人材紹介実績 600
const STATS = [[COMMUNITY.TOTAL.n,COMMUNITY.TOTAL.u,'運営コミュニティ（人）'],['600','+','人材紹介実績（名）'],['80','+','取引企業（社）']];
const STATS_NOTE = '※人材紹介実績・取引企業数は2026年12月時点　'+COMMUNITY.NOTE;
const statI = (u) => /[^\x00-\x7f]/.test(u) ? `<i class="jp">${u}</i>` : `<i>${u}</i>`;
const statsRow = () => `<div class="kstats">${STATS.map(([n,u,l])=>`<div><b>${n}${statI(u)}</b><span>${l}</span></div>`).join('')}</div><p class="kstats-note">${STATS_NOTE}</p>`;
const REASONS = [
  ['高精度マッチング','ニーズに合う人材と、スピーディーに出会える。経験豊富なチームが、企業のニーズと人材を丁寧にマッチングします。',['経験豊富な専任チーム','自社プラットフォームの母集団','スキル・人柄まで見極め']],
  ['完全成功報酬','採用が決まるまで費用はかかりません。初期費用・着手金なしで、採用計画の段階から安心してご相談いただけます。',['初期費用・着手金なし','採用成功時のみのお支払い','採用前のご相談は無料']],
  ['ワンストップ対応','募集・面接から在留資格の手続き、入社後の生活支援・定着まで、すべての工程を自社で一貫して対応します。窓口はひとつ、担当者が最後まで伴走します。',['採用〜定着まで一気通貫','自社で一貫対応（再委託なし）','東海エリア密着 × ベトナム直結']],
];
const CASES = [
  {slug:'welding',ind:'製造業（溶接・鉄骨加工）',area:'愛知県',size:'従業員 約50名',photo:'case-welding.jpg',
   h:'溶接工程の人手不足を解消し、安定した受注対応へ',
   before:'若手日本人の採用が難しく、慢性的な人手不足が続いていました。特に溶接工程では経験者の確保が困難で、受注増加に対して生産体制が追いつかない状況でした。',
   plan:'ベトナム人特定技能人材3名をご紹介。面接から入社手続き、生活支援までワンストップでサポートしました。',
   kpi:[['3','名','特定技能を採用']],
   after:['溶接工程の人員不足を解消','現場の生産性が向上','安定した受注対応が可能に'],
   voice:'仕事に対する姿勢が真面目で、現場にもすぐ馴染んでくれました。今後も継続的に採用を検討したいと考えています。'},
  {slug:'interior',ind:'内装仕上げ工事業',area:'東京都',size:'従業員 3名→6名',photo:'svc-kensetsu.jpg',
   h:'従業員3名から6名へ、売上は約2倍に成長',
   before:'社長を含め日本人従業員3名で事業を運営していました。お客様からの依頼は増えていたものの、人手不足により受注を断らざるを得ない案件も多く、事業拡大に課題を抱えていました。また、外国人材を採用した経験がなく、「コミュニケーションは大丈夫か」「現場で定着するのか」といった不安もありました。',
   plan:'建設分野の特定技能人材をご紹介。面接から在留資格手続き、入社後の生活支援まで一貫してサポートし、安心して受け入れができる体制を整えました。',
   kpi:[['3→6','名','従業員数'],['約2','倍','売上成長'],['3','名','特定技能が活躍中']],
   after:['対応可能な現場数が増加','受注機会の損失を大幅に削減','工事スケジュールが安定','外国人材が事業拡大を支える重要な戦力に'],
   voice:'最初は外国人採用に不安がありましたが、実際に受け入れてみると非常に真面目で仕事への意欲も高く、現場にもすぐ馴染んでくれました。今では会社の成長に欠かせない存在です。人手不足で悩んでいる企業には、特定技能制度をぜひ検討してほしいと思います。'},
];
const caseCard = (r,c) => `<a class="ccard" href="${r}case/index.html#${c.slug}"><div class="im"><img src="${r}img/${c.photo}" alt="${c.ind}・${c.area}の導入事例"></div>
  <div class="tags"><span>${c.ind}</span><span>${c.area}</span></div><h3>${c.h}</h3>
  <div class="kp">${c.kpi.slice(0,2).map(([n,u,l])=>`<div><b>${n}<i>${u}</i></b><small>${l}</small></div>`).join('')}</div>${circ()}</a>`;
// trang chủ: dải số + khối 導入事例
const homeStats = (r) => `
<section class="sec kband bgw bgw-l"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">数字で見るBIGLIGHT</div></div></div>
  ${statsRow()}
  <div class="more-r"><a href="${r}about/strength/index.html">選ばれる理由を見る <span class="ar">→</span></a></div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Case</h2><div class="ja-lb">導入事例</div></div></div>
  <div class="rows crows">${CASES.map((c,i)=>`<a class="crow" href="${r}case/index.html#${c.slug}">
    <div class="cno">CASE ${String(i+1).padStart(2,'0')}<small>${c.ind}・${c.area}</small></div>
    <div class="ct">${c.h}</div>
    <div class="ck">${c.kpi.slice(0,2).map(([n,u,l])=>`<span><b>${n}<i>${u}</i></b><small>${l}</small></span>`).join('')}</div>
    ${circ()}</a>`).join('')}</div>
  <div class="more-r"><a href="${r}case/index.html">導入事例を見る <span class="ar">→</span></a></div>
</div></section>`;
function strength(){ const r='../../'; return page({root:r,title:'選ばれる理由｜BIGLIGHT株式会社',desc:'BIGLIGHTが選ばれる3つの理由と数字で見る実績',body:`
${pageHead('We are','私たちについて',aboutTabs(r,'strength'),'選ばれる理由・実績')}
<section class="blk"><div class="wrap">
  <div class="lbl">Strength</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">BIGLIGHTが選ばれる、<br>3つの理由。</h2><div class="txt"><p>数多くの企業様に選ばれてきた、3つの理由があります。</p></div></div>
  <div class="reasons">${REASONS.map(([h,p,li],i)=>`<div class="rs"><div class="rh"><span class="no">0${i+1}</span><h3>${h}</h3></div><div class="rb"><p>${p}</p><div class="pts">${li.map(x=>`<span>${x}</span>`).join('')}</div></div></div>`).join('')}</div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Performance</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">数字で見るBIGLIGHT</h2><div class="txt"><p>名古屋・東海エリアを中心に、全国の企業様をご支援しています。</p></div></div>
  ${statsRow()}
</div></section>
${COMMUNITY.strength()}
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">License</h2>
  <dl class="dl">
    <div><dt>有料職業紹介事業</dt><dd>許可番号 23-ユ-302414</dd></div>
    <div><dt>登録支援機関</dt><dd>登録番号 21登-006596</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Case</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">導入事例</h2><div class="txt"><p>実際にご支援した企業様の声をご紹介します。</p></div></div>
  <div class="rows crows" style="margin-top:40px">${CASES.map((c,i)=>`<a class="crow" href="${r}case/index.html#${c.slug}">
    <div class="cno">CASE ${String(i+1).padStart(2,'0')}<small>${c.ind}・${c.area}</small></div>
    <div class="ct">${c.h}</div>
    <div class="ck">${c.kpi.slice(0,2).map(([n,u,l])=>`<span><b>${n}<i>${u}</i></b><small>${l}</small></span>`).join('')}</div>
    ${circ()}</a>`).join('')}</div>
  <div class="more-r"><a href="${r}case/index.html">導入事例を見る <span class="ar">→</span></a></div>
</div></section>
${contactBox(r)}
`});}
function cases(){ const r='../'; return page({root:r,title:'導入事例｜BIGLIGHT株式会社',desc:'採用から定着まで、BIGLIGHTがご支援した企業様の事例',body:`
${pageHead('Case','導入事例',serviceTabs(r,'case'))}
<section><div class="wrap lead-end"><p class="lead28">採用から定着まで、<br>BIGLIGHTがご支援した企業様の事例。</p></div></section>
${CASES.map((c,i)=>`<section class="blk case" id="${c.slug}"><div class="wrap">
  <div class="lbl">Case ${String(i+1).padStart(2,'0')}</div>
  <div class="chead"><div><div class="tags"><span>${c.ind}</span><span>${c.area}</span><span>${c.size}</span></div><h2>${c.h}</h2></div><div class="im"><img src="${r}img/${c.photo}" alt="${c.ind}・${c.area}の導入事例"></div></div>
  <div class="ckpi">${c.kpi.map(([n,u,l])=>`<div><b>${n}<i>${u}</i></b><span>${l}</span></div>`).join('')}</div>
  <dl class="dl cdl">
    <div><dt>導入前の課題</dt><dd>${c.before}</dd></div>
    <div><dt>BIGLIGHTの提案</dt><dd>${c.plan}</dd></div>
    <div><dt>導入後の成果</dt><dd><ul>${c.after.map(x=>`<li>${x}</li>`).join('')}</ul></dd></div>
  </dl>
  <blockquote class="cvoice"><p>「${c.voice}」</p><cite>― ご担当者様</cite></blockquote>
</div></section>`).join('')}
${contactBox(r)}
`});}
/* 2026-10-11: mục 8 của プライバシーポリシー — Cookie・外部送信（khớp banner Cookie同意 + bảng dịch vụ đang dùng thật） */
const COOKIE_SEC = `<h2>8. Cookie・外部送信について</h2>
      <p>当社のウェブサイトでは、サイトの表示・機能の提供、不正な送信の防止、アクセス解析および外部サービスの表示のために、Cookieおよびこれに類する技術（ブラウザの保存領域など）を使用し、お客様の端末から以下の外部サービス等へ情報が送信される場合があります。</p>
      <p>アクセス解析および広告・マーケティングに関するものは、サイト下部に表示するバナーでお客様が同意された場合にのみ使用します。選択内容は、各ページ下部の「Cookie設定」からいつでも変更できます。ブラウザの設定によりCookieを無効にすることもできますが、一部の機能がご利用いただけない場合があります。</p>
      <div class="pv-ext"><table>
        <thead><tr><th>区分</th><th>送信先・サービス</th><th>送信される主な情報</th><th>利用目的</th></tr></thead>
        <tbody>
          <tr><td>必須</td><td>Google Fonts（Google LLC）</td><td>IPアドレス、ブラウザの種類、閲覧ページのURL</td><td>文字（フォント）の表示</td></tr>
          <tr><td>必須</td><td>Cloudflare Turnstile（Cloudflare, Inc.）</td><td>IPアドレス、ブラウザ・端末に関する情報、操作の情報</td><td>お問い合わせ・資料請求フォームの不正送信（ボット）の防止</td></tr>
          <tr><td>必須</td><td>当社サーバー（admin.biglight.jp）</td><td>フォームにご入力いただいた内容、IPアドレス、ブラウザの種類</td><td>お問い合わせ・資料請求の受付</td></tr>
          <tr><td>アクセス解析</td><td>当社サーバー（api-crm.biglight.jp）</td><td>閲覧した記事のURL、押したボタンの種類、フォーム送信の有無（氏名・メールアドレス等は含みません）</td><td>記事からお問い合わせまでの流れの集計・サイトの改善</td></tr>
          <tr><td>広告・マーケティング</td><td>Google マップ（Google LLC）</td><td>IPアドレス、ブラウザの種類、閲覧ページのURL、Google社のCookie</td><td>所在地の地図の表示</td></tr>
        </tbody>
      </table></div>
      <p>営業メールのリンクから来た訪問について、参照番号・見たページ・滞在時間を当社のシステムに記録します（Cookie は使いません）。</p>
      <p>同意の内容はお客様のブラウザ（保存期間1年）に、閲覧した記事の情報はブラウザのタブを閉じるまでの間に限り保存します。各外部サービスにおける情報の取扱いは、各社のプライバシーポリシーをご確認ください。</p>`;
/* 2026-10-12: サイト利用規約（コーポレートサイト用。JOB・Academy の利用規約とは別物） */
function terms(){ const r='../'; return page({root:r,title:'サイトご利用にあたって（利用規約）｜BIGLIGHT株式会社',desc:'BIGLIGHT株式会社のウェブサイトをご利用いただく際の利用条件（著作権・免責事項・リンク・禁止事項など）です。',body:`
${pageHead('Terms of Use','サイトご利用にあたって')}
<section><div class="wrap"><div class="pv">
  <p>本ウェブサイト（https://biglight.jp/ 以下「本サイト」）は、BIGLIGHT株式会社（以下「当社」）が運営しています。本サイトをご利用いただく前に、以下の利用条件（以下「本規約」）をご確認ください。本サイトをご利用いただいた場合、本規約に同意いただいたものとみなします。</p>
  <p>なお、当社の有料職業紹介・登録支援機関としての支援その他のサービスについては、別途お客様と締結する契約の内容が本規約に優先して適用されます。</p>
  <h2>1. 著作権・商標</h2>
  <p>本サイトに掲載されている文章、写真、画像、イラスト、ロゴ、デザインその他の情報（以下「コンテンツ」）に関する著作権その他の権利は、当社または正当な権利を有する第三者に帰属します。私的使用その他法令により認められる範囲を超えて、当社の事前の許諾なくコンテンツを複製、転載、改変、配布、公衆送信等することはできません。</p>
  <p>本サイトに表示される当社の商号、ロゴ、サービス名等を、当社の許諾なく使用することはできません。</p>
  <h2>2. 掲載情報について（免責事項）</h2>
  <p>当社は、本サイトに正確な情報を掲載するよう努めていますが、その正確性、完全性、最新性、有用性等を保証するものではありません。</p>
  <p>特に、在留資格、特定技能、育成就労その他の制度に関する情報は、法令の改正や行政の運用変更により内容が変わる場合があります。最新の情報は、出入国在留管理庁その他の公的機関の発表をご確認いただくか、当社までお問い合わせください。</p>
  <p>本サイトのご利用、または本サイトをご利用いただけなかったことにより生じた損害について、当社は、当社の故意または重大な過失による場合を除き、責任を負いません。</p>
  <h2>3. 本サイトの変更・中断</h2>
  <p>当社は、予告なく、本サイトの内容を変更し、または本サイトの公開を中断もしくは終了することがあります。</p>
  <h2>4. リンクについて</h2>
  <p>本サイトへのリンクは、原則として自由に設定していただけます。ただし、次のいずれかに該当するリンクはお断りします。</p>
  <ul>
    <li>当社や当社のサービスの信用・名誉を損なうおそれのあるサイトからのリンク</li>
    <li>法令または公序良俗に反する内容を含むサイトからのリンク</li>
    <li>フレーム内での表示など、当社のサイトであることが分からない形でのリンク</li>
  </ul>
  <p>本サイトからリンクしている外部のウェブサイトは、当社が管理するものではありません。外部サイトの内容やご利用により生じた損害について、当社は責任を負いません。</p>
  <h2>5. 禁止事項</h2>
  <p>本サイトのご利用にあたり、次の行為を禁止します。</p>
  <ul>
    <li>法令または公序良俗に反する行為</li>
    <li>当社または第三者の著作権、商標権、プライバシーその他の権利・利益を侵害する行為</li>
    <li>不正アクセス、過度な負荷をかける行為、プログラム等による大量の自動取得など、本サイトの運営を妨げる行為</li>
    <li>お問い合わせフォーム等への虚偽の情報、他人の情報の入力</li>
    <li>当社や第三者を誹謗中傷し、または名誉・信用を傷つける行為</li>
    <li>その他、当社が不適切と判断する行為</li>
  </ul>
  <h2>6. 個人情報・Cookie</h2>
  <p>本サイトにおける個人情報およびCookieの取扱いについては、<a href="${r}privacy/index.html">プライバシーポリシー</a>をご確認ください。Cookieの設定は、各ページ下部の「Cookie設定」からいつでも変更できます。</p>
  <h2>7. 推奨環境</h2>
  <p>本サイトを快適にご利用いただくため、Google Chrome、Safari、Microsoft Edge、Mozilla Firefox の最新版でのご利用をおすすめします。また、JavaScript を有効にしてご利用ください。推奨環境以外では、一部の機能が正しく動作しない、または正しく表示されない場合があります。</p>
  <h2>8. 準拠法・管轄裁判所</h2>
  <p>本規約は日本法に準拠し、解釈されるものとします。本サイトに関して紛争が生じた場合は、名古屋地方裁判所を第一審の専属的合意管轄裁判所とします。</p>
  <h2>9. 本規約の改定</h2>
  <p>当社は、必要に応じて本規約を改定することがあります。改定後の本規約は、本サイトに掲載した時点から効力を生じるものとします。</p>
  <h2>お問い合わせ</h2>
  <p>本規約に関するお問い合わせは、<a href="${r}contact/index.html">お問い合わせフォーム</a>またはお電話（<a class="telk" href="tel:0529087944">052-908-7944</a>、平日 9:00–18:00）までご連絡ください。</p>
  <p class="pv-date">制定日：2026年10月12日<br>BIGLIGHT株式会社</p>
</div></div></section>
`});}

function antisocial(){ const r='../'; return page({root:r,title:'反社会的勢力に対する基本方針｜BIGLIGHT株式会社',desc:'BIGLIGHT株式会社は、反社会的勢力との一切の関係を遮断し、不当要求には組織として毅然と対応します。当社の反社会的勢力に対する基本方針です。',body:`
${pageHead('Policy','反社会的勢力に対する基本方針')}
<section><div class="wrap"><div class="pv">
  <p>BIGLIGHT株式会社（以下「当社」）は、社会の秩序や安全に脅威を与える反社会的勢力との関係を遮断するため、以下のとおり基本方針を定め、これを遵守します。</p>
  <h2>1. 組織としての対応</h2>
  <p>反社会的勢力に対しては、経営トップ以下、組織全体として対応し、対応する役員および従業員の安全を確保します。</p>
  <h2>2. 外部専門機関との連携</h2>
  <p>平素から、警察、暴力追放運動推進センター、弁護士等の外部専門機関と緊密な連携関係を構築します。</p>
  <h2>3. 取引を含めた一切の関係遮断</h2>
  <p>反社会的勢力とは、取引関係を含めて、一切の関係を持ちません。また、反社会的勢力による不当要求は拒絶します。</p>
  <h2>4. 有事における民事と刑事の法的対応</h2>
  <p>反社会的勢力による不当要求に対しては、民事と刑事の両面から法的対応を行います。</p>
  <h2>5. 裏取引や資金提供の禁止</h2>
  <p>反社会的勢力による不当要求が、事業活動上の不祥事や従業員の不祥事を理由とする場合であっても、事案を隠蔽するための裏取引を絶対に行いません。また、反社会的勢力への資金提供は、絶対に行いません。</p>
  <p class="pv-date">制定日：2026年10月11日<br>BIGLIGHT株式会社　代表取締役　グエン・タン・トゥン</p>
</div></div></section>
`});}

/* 2026-10-11: 個人情報保護法 第32条（安全管理措置の公表）・第28条（外国にある第三者への提供） */
const SAFE_SEC = `<h2>6. 安全管理措置</h2>
      <p class="pv-safe">当社は、個人情報の漏えい、滅失またはき損の防止その他の安全管理のため、次の措置を講じています。</p>
      <ul>
        <li>基本方針・規程の整備：個人情報の取扱いに関する基本方針および取扱規程を定めています。</li>
        <li>組織的安全管理措置：個人情報の取扱責任者を定め、取扱状況を定期的に点検しています。漏えい等の事案が発生した場合の報告・対応体制を整備しています。</li>
        <li>人的安全管理措置：従業員に対し、個人情報の取扱いに関する教育を定期的に行い、秘密保持に関する誓約を得ています。</li>
        <li>物理的安全管理措置：個人情報を取り扱う区域の入退室を管理し、書類・機器の盗難や紛失を防ぐ措置を講じています。</li>
        <li>技術的安全管理措置：アクセス権限の管理、通信の暗号化、不正アクセスを防止する仕組みを導入しています。</li>
        <li>外的環境の把握：外国において個人情報を取り扱う場合は、当該国の個人情報保護に関する制度を把握したうえで、安全管理措置を講じています（次項参照）。</li>
      </ul>`;
const FOREIGN_SEC = `<h2>7. 外国にある第三者への提供</h2>
      <p class="pv-foreign">当社は、外国人材の紹介および登録支援業務の一部（応募・求人情報の整理、通訳・翻訳、外国人材への連絡など）を、ベトナム社会主義共和国にある当社の子会社 BIGLIGHT HR JOINT STOCK COMPANY に委託し、その範囲で個人情報を提供する場合があります。</p>
      <ul>
        <li>提供先の国：ベトナム社会主義共和国</li>
        <li>当該国の個人情報保護制度：ベトナムでは、個人データ保護法（Law No. 91/2025/QH15、2026年1月1日施行）および個人データ保護に関する政令（Decree 13/2023/ND-CP）などの法令が定められています。詳しくは、個人情報保護委員会が公表している「外国における個人情報の保護に関する制度等の調査」をご参照ください。</li>
        <li>提供先が講ずる措置：当社は委託先との契約により、日本の個人情報保護法に基づく措置に準じた安全管理措置を義務付け、取扱状況を定期的に確認しています。ご本人から求めがあった場合には、当該措置の概要その他必要な情報を、下記「お問い合わせ窓口」を通じて提供いたします。</li>
      </ul>`;
function privacy(){ const r='../'; const src=fs.readFileSync(path.join(__dirname,'../privacy/index.html'),'utf8');
  const a=src.indexOf('<div class="pbox reveal">'), b=src.indexOf('</div>\n</div></section>',a); if(a<0||b<0) throw new Error('privacy: không tách được nội dung /privacy/');
  const body=src.slice(a+'<div class="pbox reveal">'.length,b).replace(/<h4>/g,'<h2>').replace(/<\/h4>/g,'</h2>').replace(/ class="plist"/g,'').replace(/<p class="prev">/,'<p class="pv-date">')
    .replace(/<h2>8\. クッキー（Cookie）等の取扱い<\/h2>\s*<p>[\s\S]*?<\/p>/, COOKIE_SEC)
    .replace(/<h2>6\. 安全管理措置<\/h2>\s*<p>[\s\S]*?<\/p>/, SAFE_SEC)
    .replace(/(<h2>7\. 個人情報の開示・訂正・削除<\/h2>\s*<p>[\s\S]*?)<\/p>/, '$1開示等のご請求は、下記「お問い合わせ窓口」までご連絡ください。手続きの詳細をご案内いたします。</p>')
    .replace(/<h2>(\d+)\. /g, (m,n)=>'<h2>'+(+n>=7?+n+1:+n)+'. ')
    .replace('<h2>8. 個人情報の開示', '<h2>8. 個人情報の開示')
    .replace(/(<h2>8\. 個人情報の開示)/, FOREIGN_SEC+'\n      $1')
    .replace(/改定日：\d{4}年\d{1,2}月\d{1,2}日/, '改定日：2026年11月26日');   // 2026-10-25: 営業メールのリンクから来た訪問の記録（8. の 1 行）／2026-11-22: アプリの 連絡（位置情報・音声メッセージ）を 9. に 追記／2026-11-26: BIGLIGHT の 位置情報の共有・着信 の お知らせ
  if(!body.includes('pv-foreign')||!body.includes('pv-safe')) throw new Error('privacy: không thêm được mục 安全管理 / 外国');
  if(!body.includes('pv-ext')) throw new Error('privacy: không thay được mục 8 (Cookie)');
  return page({root:r,title:'プライバシーポリシー｜BIGLIGHT株式会社',desc:'BIGLIGHT株式会社の個人情報保護方針（プライバシーポリシー）です。',body:`
${pageHead('Privacy Policy','プライバシーポリシー')}
<section><div class="wrap"><div class="pv">${body}</div></div></section>
`});}

/* 2026-11-01 資料請求: danh sách tài liệu ở /contact/ tab 2. Thêm tài liệu = thêm 1 dòng. img = bìa, deploy-new.yml sinh từ trang 1 PDF.
   live:false = chưa hiện cho khách. CEO 11-01: hiện 特定技能ガイド, ẩn 料金. manual = nhân viên gửi, không tự tạo link. */
const MATERIALS=[
  {id:'profile',name:'会社案内',desc:'会社概要・サービス・支援の体制・導入事例・ご相談の流れ',meta:'A4横 17ページ　Web／PDF',img:'material-profile.jpg',ver:()=>PDF_URL,url:'/about/profile/',live:true},
  {id:'guide',name:'特定技能ガイド',desc:'制度・最新の数字・採用の流れ・支援を図でわかりやすく',meta:'A4横 33ページ　Web／PDF',img:'material-guide.jpg',ver:()=>GUIDE_PDF_URL,url:'/guide/tokutei-ginou/',live:true},
  {id:'preparation',name:'受入れ準備ガイド',desc:'チェックリスト・住まい・入社の週・届出・記入シート',meta:'A4横 19ページ　Web／PDF',img:'material-preparation.jpg',ver:()=>PREP_PDF_URL,url:'/guide/preparation/',live:true},
  {id:'logistics',name:'物流人材ガイド',desc:'ドライバーと倉庫スタッフ。自動車運送業・物流倉庫の制度と受入れ条件',meta:'A4横 17ページ　Web／PDF',img:'material-logistics.jpg',ver:()=>LOGI_PDF_URL,url:'/guide/logistics/',live:true},
  {id:'field',name:'分野別ガイド',desc:'分野ごとの数字・仕事・試験・手続き・事例',meta:'A4横 各13〜17ページ　Web／PDF',img:'material-field-kensetsu.jpg',ver:()=>FIELD_PDF('kensetsu'),live:true,group:true},
  {id:'price',name:'料金シミュレーション',desc:'業種を選び、人数を入れると 費用がわかります',meta:'Web　30日間ご覧いただけます',manual:true,live:false},
];



// ---------- NEWS ARTICLE (demo: 2 bài thật từ biglight.jp/news/; bản thật do admin.biglight.jp sinh) ----------
const ARTICLES = Object.fromEntries(NEWS.map(n=>[n.slug,n]));
function article(slug){ const A=ARTICLES[slug]; const r='../../'; const others=news.filter(n=>n[3]!==slug).slice(0,3);
 /* 2027-01-01 管理画面の「SEOタイトル」= <title>・og:title（H1 と 構造化データの headline は タイトルの まま）。社名が 無ければ 足す。「Alt」= 画像の alt。 */
 return page({root:r,title:(A.seo?(/BIGLIGHT/.test(A.seo)?A.seo:A.seo+'｜BIGLIGHT株式会社'):A.title+'｜BIGLIGHT株式会社'),desc:A.desc,body:`
<section class="ph"><div class="wrap news-side">
  <div><div class="phh"><span class="en">News</span><span class="ja-lb">お知らせ</span></div>${dots}
    ${HAS_MAG?`<div class="filters"><a href="${r}news/index.html">すべて</a><a class="${A.cat==='お知らせ'?'on':''}" href="${r}news/index.html#oshirase">お知らせ</a><a class="${A.cat==='HR Magazine'?'on':''}" href="${r}news/index.html#magazine">HR Magazine</a></div>`:`<div class="filters"><a class="on" href="${r}news/index.html">お知らせ</a>${TK_LINK}</div>`}</div>
  <article class="art">
    <div class="thumb"><img src="${nimg(A.img,r)}" alt="${String(A.alt||A.title).replace(/"/g,'&quot;')}"></div>
    <h1 class="art-h">${A.title}</h1>
    <div class="meta">${A.date}<b>${A.cat}</b><span>${A.read}で読めます</span></div>
    <div class="body">${A.body}</div>
    ${A.faq.length?`<div class="afaq"><h2>よくある質問</h2>${faq(A.faq)}</div>`:''}
    <div class="tags">${A.tags.map(t=>'<span>#'+t+'</span>').join('')}</div>
    <div class="share"><span>シェア</span><a href="https://www.facebook.com/sharer/sharer.php?u=https://biglight.jp/news/${slug}/" target="_blank" rel="noopener">Facebook</a><a href="https://twitter.com/intent/tweet?url=https://biglight.jp/news/${slug}/" target="_blank" rel="noopener">X</a><a href="https://social-plugins.line.me/lineit/share?url=https://biglight.jp/news/${slug}/" target="_blank" rel="noopener">LINE</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=https://biglight.jp/news/${slug}/" target="_blank" rel="noopener">LinkedIn</a></div>
    <div class="more-r" style="margin-top:50px"><a href="${r}news/index.html">お知らせ一覧へ <span class="ar">→</span></a></div>
  </article>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Related</div>
  <div class="nlist" style="margin-top:28px">${others.map(n=>nitem(n,r)).join('')}</div>
</div></section>
${contactBox(r)}
`});}

// ---------- OPTOUT (配信停止: フォーム営業の手紙のリンク ?bl=BL-XXXXXX から。CRM formbot/optout に送る。noindex・サイトマップ外) ----------
function optout(){ const r='../'; return page({root:r,title:'配信停止｜BIGLIGHT株式会社',desc:'BIGLIGHT株式会社からのご案内の配信停止を受け付けます。',body:`
<section class="ph"><div class="wrap"><div class="phh"><span class="en" aria-hidden="true">Unsubscribe</span><h1 class="ja-lb">ご案内の配信停止</h1></div>${dots}</div></section>
<section><div class="wrap form" style="margin-top:0">
  <div class="info">BIGLIGHT株式会社からのご案内（メール・お問い合わせフォームでのご連絡）を停止します。<br><br>ご不明な点は<br><b>052-908-7944</b>平日 9:00–18:00</div>
  <div>
    <p id="oo-load" class="lead16">読み込んでいます…</p>
    <form id="oo-ask" hidden novalidate>
      <p class="lead16"><b id="oo-co"></b> 様</p>
      <p style="margin-top:12px;color:var(--ink2)">下のボタンを押すと、以後ご連絡いたしません。</p>
      <label for="oo-why">よろしければ理由をお聞かせください<small style="color:var(--grey)">任意</small></label><select id="oo-why"><option value="">選ばない</option><option>外国人の採用予定がない</option><option>すでに他社に依頼している</option><option>営業のご連絡はお断りしている</option><option>担当部署ではない</option><option>その他</option></select>
      <div id="oo-nw" hidden><label for="oo-note">その他<small style="color:var(--grey)">任意</small></label><textarea id="oo-note" maxlength="150" placeholder="ご自由にお書きください"></textarea></div>
      <div class="send"><button class="pill" type="submit" id="oo-go" style="cursor:pointer">配信を停止する<span class="circ">→</span></button></div>
      <p class="note" id="oo-err" role="alert"></p>
    </form>
    <div class="dldone" id="oo-done" hidden style="grid-column:auto"><b>配信を停止しました。</b><p>以後、ご案内はお送りいたしません。行き違いでご案内が届いた場合は、恐れ入りますがご容赦ください。お手数をおかけしました。</p></div>
    <div class="dldone" id="oo-none" hidden style="grid-column:auto"><b>リンクを確認できませんでした。</b><p>お手数ですが、届いたメールに「配信不要」とご返信いただくか、<a href="${r}contact/index.html">お問い合わせ</a>からご連絡ください。以後ご連絡いたしません。</p></div>
  </div>
</div></section>
<script>
(function(){
  var API='https://api-crm.biglight.jp/formbot/optout',bl='';
  try{bl=(new URLSearchParams(location.search).get('bl')||'').toUpperCase();}catch(e){}
  function $(i){return document.getElementById(i);}
  function show(id){['oo-load','oo-ask','oo-done','oo-none'].forEach(function(x){$(x).hidden=x!==id;});}
  if(!/^BL-[A-Z0-9]{6}$/.test(bl)){show('oo-none');return;}
  $('oo-why').addEventListener('change',function(){$('oo-nw').hidden=this.value!=='その他';});
  fetch(API+'?bl='+encodeURIComponent(bl),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json();})
    .then(function(j){$('oo-co').textContent=j.name||'';show(j.done?'oo-done':'oo-ask');}).catch(function(){show('oo-none');});
  $('oo-ask').addEventListener('submit',function(e){e.preventDefault();var b=$('oo-go'),w=$('oo-why').value;
    b.disabled=true;$('oo-err').textContent='';
    var reason=w==='その他'?('その他: '+$('oo-note').value.trim()).slice(0,150):w;
    fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({r:bl,reason:reason})})
      .then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(){show('oo-done');})
      .catch(function(){b.disabled=false;$('oo-err').textContent='停止できませんでした。時間をおいてもう一度お試しいただくか、メールに「配信不要」とご返信ください。';});
  });
})();
</script>`});}

/* 2026-10-30 会社案内 PDF: nginx cho cache 30 ngày → URL mang mã băm của profile.cjs, đổi nội dung là URL mới (trình duyệt không dùng bản cũ) */
// 2026-11-04: số liệu chung data.cjs + gov.json nằm trong mã ?v= của mọi PDF dùng chúng
const DATA_SRC = fs.readFileSync(path.join(__dirname,'data.cjs')) + fs.readFileSync(path.join(__dirname,'gov.json'));
const PDF_URL = '/assets/biglight-company-profile.pdf?v=' + require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname,'profile.cjs')) + DATA_SRC).digest('hex').slice(0,8);
/* 2026-11-01 特定技能ガイド PDF: cùng quy tắc ?v= như 会社案内 */
const GUIDE_PDF_URL = '/assets/biglight-tokutei-guide.pdf?v=' + require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname,'guide.cjs')) + DATA_SRC).digest('hex').slice(0,8);
const SHIRYO_V = require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname,'shiryo.cjs')) + DATA_SRC + fs.readFileSync(path.join(__dirname,'guide.cjs'))).digest('hex').slice(0,8);
const PREP_PDF_URL = '/assets/biglight-preparation.pdf?v=' + SHIRYO_V;
const LOGI_PDF_URL = '/assets/biglight-logistics.pdf?v=' + require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname,'shiryo.cjs'))+fs.readFileSync(path.join(__dirname,'facts.json'))).digest('hex').slice(0,8);
const SHIRYO = require('./shiryo.cjs'), FIELD_PDF = (f) => `/assets/biglight-field-${f}.pdf?v=` + SHIRYO_V;
const LOGI = require('./logistics.cjs');  // 2026-11-03 物流人材: facts.json → /logistics/, /logistics/check/, 分野ページの「制度の現在地」
const pages = {
  'index.html': home(),
  'about/index.html': about(),
  'about/message/index.html': message(),
  'about/company/index.html': company(),
  'about/profile/index.html': require('./profile.cjs')({ page, pageHead, aboutTabs, pill, AICHI_SDGS, PDF_URL }),
  'guide/tokutei-ginou/index.html': require('./guide.cjs')({ page, pageHead, pill, PDF_URL: GUIDE_PDF_URL }),
  'guide/preparation/index.html': require('./shiryo.cjs').prep({ page, pageHead, pill, PDF_URL: PREP_PDF_URL }),
  'about/sdgs/index.html': sdgs(),
  'service/index.html': serviceTop(),
  'service/tokutei-ginou/index.html': tokutei(),
  'service/engineer/index.html': engineer(),
  'product/index.html': product(),
  'news/index.html': newsPage(),
  'recruit/index.html': recruit(),
  'contact/index.html': contact(),
  'about/strength/index.html': strength(),
  'case/index.html': cases(),
  'privacy/index.html': privacy(),
  'antisocial/index.html': antisocial(),
  'terms/index.html': terms(),
  'optout/index.html': optout(),
};
FIELDS.forEach((f,i)=>{pages['service/field/'+f.slug+'/index.html']=fieldPage(f,i);});
const LOGI_O = { page, pageHead, pill, contactBox, docCta, faqSec, fieldImg, FIELDS, SHIRYO_V, LOGI_PDF_URL };
pages['logistics/index.html']=LOGI.hub(LOGI_O);
pages['logistics/check/index.html']=LOGI.check(LOGI_O);
pages['guide/logistics/index.html']=SHIRYO.logistics({ page, pageHead, pill, PDF_URL: LOGI_PDF_URL });
NEWS.filter(n=>!isMoved(n.cat)).forEach(n=>{pages['news/'+n.slug+'/index.html']=article(n.slug);});
{ const inc = path.join(__dirname, '..', 'deploy', 'biglight-web-new', 'nginx', 'news-moved.inc');
  fs.writeFileSync(inc, '# TỰ SINH bởi redesign/build.cjs — đừng sửa tay. Bài HR Magazine đã chuyển sang 特定技能ノート (2026-12-12).\n' +
    (MOVED_SLUGS.length ? 'location ~ "^/news/(' + MOVED_SLUGS.join('|') + ')(?:/(?:index\\.html)?)?$" { return 301 ' + TK_SITE + '/articles/$1/; }\n' : '') +
    /* 2027-01-01 管理画面で 公開中の 記事の スラッグ・掲載先を 変えた とき: 古い URL → いまの URL（fetch-news.cjs が news-redirects.json に 書く）。いま ある 記事の URL と 固定の 一覧は 触らない。 */
    (() => { let red = []; try { red = JSON.parse(fs.readFileSync(path.join(__dirname,'news-redirects.json'),'utf8')); } catch (e) {}
      return red.filter(x => x && x.site === 'corp' && /^[a-z0-9-]+$/.test(x.from) && /^[a-z0-9-]+$/.test(x.to) && !NEWS.some(n => n.slug === x.from) && !MOVED_SLUGS.includes(x.from))
        .map(x => 'location ~ "^/news/' + x.from + '(?:/(?:index\\.html)?)?$" { return 301 ' + (x.to_site === 'tokutei' ? TK_SITE + '/articles/' + x.to + '/' : '/news/' + x.to + '/') + '; }\n').join(''); })()); }

pages['404.html']=page({root:'/',title:'ページが見つかりません｜BIGLIGHT株式会社',desc:'お探しのページは見つかりませんでした。',body:`
<section class="ph"><div class="wrap"><div class="phh"><span class="en" aria-hidden="true">404</span><h1 class="ja-lb">ページが見つかりません</h1></div>${dots}</div></section>
<section><div class="wrap lead-end"><p class="lead16">お探しのページは移動または削除された可能性があります。</p><div style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${pill('トップページへ','/index.html')}${pill('お問い合わせ','/contact/index.html')}</div></div></section>`});
SHIRYO.FIELDS.forEach(f=>{pages[`guide/field/${f.slug}/index.html`]=SHIRYO.field({ page, pageHead, pill, PDF_URL: FIELD_PDF(f.slug) }, f);});
/* 2026-12-05 đa ngôn ngữ; 2026-12-06 cả 8 tiếng đủ 9 trang như nhau (i18n/<mã>.cjs) — xem i18n/langs.cjs */
{ const I18N = require('./i18n/langs.cjs');
  const H = { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS: I18N.LANGS, isLive: I18N.isLive, NEWS_LIST: news };
  I18N.ORDER.filter((l) => l !== 'ja').forEach((l) => Object.assign(pages, require(`./i18n/${l}.cjs`)(H)));
  /* 2026-12-10 PRODUCT + NEWS cho 8 tiếng: một khuôn + bảng chữ (i18n/extra.cjs) */
  Object.assign(pages, require('./i18n/extra.cjs')(H));
  for (const [from, to] of Object.entries(I18N.MOVED)) { const l = I18N.langOf(from);
    pages[from + 'index.html'] = page({ lang: l, title: 'BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT Co., Ltd.', body: `<section class="blk"><div class="wrap"><h1 class="ja-lb"><a href="/${to}">BIGLIGHT Co., Ltd.</a></h1><p><a href="/${to}">/${to}</a></p></div></section>` }); } }
/* link trong thân trang (bài お知らせ, trang dịch vụ…) trỏ tới bài đã chuyển → địa chỉ mới, khỏi đi vòng qua 301 */
if (MOVED_SLUGS.length) { const re = new RegExp('href="(?:https://biglight\\.jp/|/|(?:\\.\\./)+)?news/(' + MOVED_SLUGS.join('|') + ')/(?:index\\.html)?(#[^"]*)?"', 'g');
  for (const k of Object.keys(pages)) if (typeof pages[k] === 'string') pages[k] = pages[k].replace(re, (m, sl, h) => 'href="' + TK_SITE + '/articles/' + sl + '/' + (h || '') + '"'); }
const nPages=require('./seo.cjs')(pages,{OUT,SITE,ARTICLES,WEBP,VARIANTS,HAS_MAG,DATED:{'logistics/':LOGI.FACTS.updated,'logistics/check/':LOGI.FACTS.updated,'service/field/unso/':LOGI.FACTS.updated,'service/field/soko/':LOGI.FACTS.updated}});
/* 2026-11-01: admin.biglight.jp đọc danh sách này (資料一覧) để xem trực tiếp, kể cả tài liệu chưa hiện ở /contact/ */
fs.writeFileSync(path.join(OUT,'materials.json'), JSON.stringify(MATERIALS.filter(m=>!m.manual&&!m.group).concat(SHIRYO.FIELDS.map(f=>({id:'field-'+f.slug,name:f.name+'ガイド',desc:f.sum,meta:`A4横 ${SHIRYO.fieldPages(f)}ページ　Web／PDF`,img:`material-field-${f.slug}.jpg`,url:`/guide/field/${f.slug}/`,ver:()=>FIELD_PDF(f.slug),live:true}))).map(m=>({id:m.id,name:m.name,desc:m.desc,meta:m.meta,live:!!m.live,url:SITE.replace(/\/$/,'')+m.url,pdf:SITE.replace(/\/$/,'')+m.ver(),thumb:SITE.replace(/\/$/,'')+'/img/'+m.img+'?v='+m.ver().split('?v=')[1]}))));
console.log('pages',nPages);
/* ảnh tạm (差し替え予定) */
function phSvg(en,ja,hue){ let lines='';for(let i=0;i<34;i++){const dy=i*9;lines+='<path d="M-50 '+(520+dy)+' C 250 '+(330+dy)+', 520 '+(660+dy)+', 800 '+(470+dy)+' S 1100 '+(260+dy)+', 1260 '+(360+dy)+'" fill="none" stroke="hsl('+hue+',55%,'+(48+i)+'%)" stroke-width="1.2" opacity=".55"/>';}
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+hue+',35%,94%)"/><stop offset="1" stop-color="hsl('+hue+',40%,84%)"/></linearGradient></defs><rect width="1200" height="900" fill="url(#g)"/>'+lines+
  '<text x="70" y="110" font-family="Roboto,Arial,sans-serif" font-size="26" font-weight="700" letter-spacing="5" fill="hsl('+hue+',30%,40%)">PHOTO ／ 差し替え予定</text>'+
  '<text x="70" y="480" font-family="Roboto,Arial,sans-serif" font-size="'+(en.length>16?62:92)+'" font-weight="700" letter-spacing="3" fill="hsl('+hue+',45%,28%)">'+en.toUpperCase()+'</text>'+
  '<text x="74" y="540" font-family="Noto Sans JP,Hiragino Sans,sans-serif" font-size="34" font-weight="700" fill="hsl('+hue+',30%,38%)">'+ja+'</text></svg>'; }
FIELDS.filter(f=>!f.photo).forEach(f=>fs.writeFileSync(path.join(OUT,'img/field/'+f.slug+'.svg'),phSvg(f.en,f.ja+'分野',f.hue)));
fs.writeFileSync(path.join(OUT,'img/field/engineer.svg'),phSvg('Engineer','技術・人文知識・国際業務',220));
console.log('pages', Object.keys(pages).length);
