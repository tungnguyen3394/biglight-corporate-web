// Khung trang (header / menu điện thoại / footer / thanh dưới / <head>) cho trang KHÔNG phải tiếng Nhật.
// Trang tiếng Nhật vẫn dùng page() trong build.cjs như cũ. Đường dẫn ở đây đều tuyệt đối ('/…').
// Nút chọn tiếng (<!--LSW--> <!--LSWM--> <!--LSWF-->) do seo.cjs điền theo từng trang.
const { LANGS } = require('./langs.cjs');

module.exports = ({ CONSENT_HEAD, snsHtml, sdgWheel, AICHI_SDGS }) => {
  const ADDR_EN = '1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan';
  // tiếng có bản đầy đủ (LANGS[x].full: en, vi) → menu trỏ về /<tiếng>/…; tiếng chỉ có trang người lao động → menu trỏ bản tiếng Anh
  const baseOf = (lang) => LANGS[lang].full ? `/${lang}/` : '/en/';
  const workersHref = (lang) => LANGS[lang].full ? `/${lang}/workers/` : `/${lang}/`;
  const contactHref = (lang) => LANGS[lang].full ? `/${lang}/contact/` : `/${lang}/#contact`;
  // chữ JS dùng chung (consent.js, bl-track.js, site.js đọc window.BLL; trang Nhật không có → dùng chữ Nhật)
  const bll = (L) => JSON.stringify({ pp: '/privacy/', ck_tx: L.ck_tx, ck_ok: L.ck_ok, ck_no: L.ck_no, ck_set: L.ck_set, ck_req: L.ck_req, ck_a: L.ck_a, ck_m: L.ck_m, ck_save: L.ck_save, ck_aria: L.ck_aria, sending: L.sending, fail: L.fail, totop: L.totop, open: L.open, close: L.close, menuOpen: L.menuOpen, menuClose: L.menuClose, ts: L.ts }).replace(/</g, '\\u003c');

  function page({ lang, title, desc, body, home }) {
    const L = LANGS[lang];
    const ct = contactHref(lang), B = baseOf(lang);
    const sub = L.navSub || ['About us', 'Our services', 'Careers', 'Apps', 'News'];
    const fonts = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400..700&family=Roboto:wght@300;500;700&family=${L.font}&display=swap`;
    const tg = `<button class="tg" type="button" aria-label="${L.open}" aria-expanded="false"></button>`;
    const nav = `
  <header class="hd">
    <div class="brand"><a class="logo" href="${B}index.html"><img src="/img/logo-s.webp" alt="BIGLIGHT logo" width="44" height="44"><img class="wm" src="/img/wordmark-s.webp" width="320" height="55" alt="BIGLIGHT Co., Ltd."></a><a class="sdgs-mark" href="/about/sdgs/index.html" aria-label="SDGs (Japanese)">${sdgWheel}<span>SUSTAINABLE<br>DEVELOPMENT<br>GOALS</span></a></div>
    <nav aria-label="Main menu">
      <div class="dd"><a href="${B}about/index.html">ABOUT <span class="chev"></span></a>
        <div class="menu"><div>
          <a href="${B}about/index.html#mission">Mission</a>
          <a href="${B}about/message/index.html">Message</a>
          <a href="${B}about/company/index.html">Company</a>
        </div></div>
      </div>
      <a href="${B}service/index.html">SERVICE</a>
      <a href="${B}product/index.html">PRODUCT</a>
      <a href="${B}news/index.html">NEWS</a>
      <a href="${B}recruit/index.html">RECRUIT</a>
      <!--LSW--><a class="cta" href="${ct}">CONTACT</a>
    </nav>
    <button class="burger" type="button" aria-label="${L.menuOpen}" aria-expanded="false" aria-controls="mnav"><span class="sq"><i></i><i></i><i></i><i></i></span><span class="mt">MENU</span></button>
  </header>
  <div class="mnav" id="mnav">
    <details><summary><b>ABOUT</b><small>${sub[0]}</small><i></i></summary><div class="sub"><a href="${B}about/index.html">Mission</a><a href="${B}about/message/index.html">Message</a><a href="${B}about/company/index.html">Company</a></div></details>
    <details><summary><b>SERVICE</b><small>${sub[1]}</small><i></i></summary><div class="sub"><a href="${B}service/index.html">Overview</a><a href="${B}service/tokutei-ginou/index.html">Specified Skilled Worker</a><a href="${B}service/engineer/index.html">Engineer</a></div></details>
    <a class="mi" href="${B}product/index.html"><b>PRODUCT</b><small>${sub[3]}</small></a>
    <a class="mi" href="${B}news/index.html"><b>NEWS</b><small>${sub[4]}</small></a>
    <a class="mi" href="${B}recruit/index.html"><b>RECRUIT</b><small>${sub[2]}</small></a>
    <div class="mbtn"><a class="cta" href="${ct}">CONTACT</a></div><!--LSWM-->
    <p class="mtel">${L.call}　<a class="telk" href="tel:+81529087944"><b>052-908-7944</b></a><br>${L.hours}</p>
  </div>`;
    const aichi = AICHI_SDGS();
    const footer = `
  <footer class="ft"><div class="wrap">
    <div class="top">
      <div class="fb"><a class="logo" href="${B}index.html"><img src="/img/logo-s.webp" alt="BIGLIGHT logo" width="44" height="44"><img class="wm" src="/img/wordmark-s.webp" width="320" height="55" alt="BIGLIGHT"></a>
        <p class="addr">BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）<br>${ADDR_EN}<span class="tel">　TEL <a class="telk" href="tel:+81529087944">+81-52-908-7944</a></span></p>
        ${snsHtml()}<p class="glb"><span>BIGLIGHT</span><a href="https://job.biglight.jp/">BIGLIGHT JOB<i aria-hidden="true">↗</i></a><a href="https://academy.biglight.jp/">BIGLIGHT Academy<i aria-hidden="true">↗</i></a></p><!--LSWF-->${aichi.on ? `<a class="sdgp" href="${aichi.url}"><img src="/img/aichi-sdgs-partners.jpg" alt="AICHI SDGs PARTNERS" width="1195" height="219" loading="lazy"></a>` : ''}</div>
      <nav class="fsite" aria-label="Site map"><div><a class="h" href="${B}about/index.html">ABOUT</a>${tg}<a href="${B}about/index.html#mission">Mission</a><a href="${B}about/message/index.html">Message</a><a href="${B}about/company/index.html">Company</a></div><div><a class="h" href="${B}service/index.html">SERVICE</a>${tg}<a href="${B}service/tokutei-ginou/index.html">Specified Skilled Worker</a><a href="${B}service/engineer/index.html">Engineer</a><a href="${B}service/index.html#fields">Fields</a></div><div><a class="h" href="${B}product/index.html">PRODUCT</a><a href="${B}product/index.html#portal">Portal</a><a href="${B}product/index.html#academy">Academy</a><a href="${B}product/index.html#job">JOB</a></div><div><a class="h" href="${B}news/index.html">NEWS</a></div><div><a class="h" href="${B}recruit/index.html">RECRUIT</a></div><div><a class="h" href="${ct}">CONTACT</a></div></nav>
      <div class="fmap"><div class="fmap-ph"><p>${L.mapNote}</p><button type="button" class="fmap-load">${L.mapShow}</button></div><iframe data-src="https://www.google.com/maps?q=BIGLIGHT%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%E5%8C%97%E5%8C%BA&hl=en&z=16&output=embed" title="Map: BIGLIGHT Co., Ltd. (${ADDR_EN})" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a href="https://www.google.com/maps/search/?api=1&query=BIGLIGHT%E6%A0%AA%E5%BC%8F%E4%BC%9A%E7%A4%BE%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%E5%8C%97%E5%8C%BA">${L.mapOpen}</a></div>
    </div>
    <div class="bot">
      <div class="links"><a href="/privacy/index.html" hreflang="ja">${L.privacy} ${L.jaOnly}</a><a href="/terms/index.html" hreflang="ja">${L.terms} ${L.jaOnly}</a><button type="button" class="ck-link" data-cookie-settings>${L.cookie}</button></div>
      <p class="copy">Copyright © BIGLIGHT Co., Ltd. All Rights Reserved.</p>
    </div>
  </div></footer>
  <div class="mbar"><a class="mb-tel telk" href="tel:+81529087944"><b>052-908-7944</b><span>9:00–18:00 (JST)</span></a><a class="mb-form" href="${ct}"><b>${L.contact}</b><span>Form · WhatsApp</span></a></div>
  <script src="/js/site.js?v=__JSV__" defer></script>`;
    return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<!--SEO-->
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png"><link rel="icon" type="image/png" sizes="96x96" href="/icon-96.png"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="theme-color" content="#0b3d91">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="${fonts}" onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="${fonts}"></noscript>
<link rel="stylesheet" href="/css/site.css?v=__CSSV__">
<script>window.BLL=${bll(L)};</script>
${CONSENT_HEAD(home)}
</head><body>
${nav}
<a class="skip" href="#main">${L.skip}</a>
<main id="main">
${body}
</main>
${footer}
</body></html>`;
  }
  return { page, baseOf, workersHref, contactHref, ADDR_EN };
};
