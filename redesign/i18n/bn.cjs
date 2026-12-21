// Trang tiếng Bengal /bn/ (2026-12-06). Dịch từ en.cjs; bố cục + class giữ nguyên như bản Nhật/Anh.
// Sửa câu chữ tiếng Nhật ở build.cjs → nhớ sửa câu tương ứng ở en.cjs, vi.cjs và đây.
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン (công ty HCM đã huỷ 2026-11-20).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS, isLive } = H;
  const r = '/';
  const L = (p) => '/bn/' + p;           // đường dẫn trang tiếng Bengal
  const pg = (o) => page(Object.assign({ lang: 'bn', root: r }, o));
  const JA = ' <small class="jao">(জাপানি ভাষায়)</small>';
  const aboutTabs = (on) => `<div class="tabs">
  <a href="${L('about/index.html')}" class="${on === 'mission' ? 'on' : ''}">MISSION <span class="ch">›</span></a>
  <a href="${L('about/message/index.html')}" class="${on === 'message' ? 'on' : ''}">MESSAGE <span class="ch">›</span></a>
  <a href="${L('about/company/index.html')}" class="${on === 'company' ? 'on' : ''}">COMPANY <span class="ch">›</span></a>
</div>`;
  const serviceTabs = (on) => `<div class="tabs">
  <a href="${L('service/index.html')}" class="${on === 'overview' ? 'on' : ''}">OVERVIEW <span class="ch">›</span></a>
  <a href="${L('service/tokutei-ginou/index.html')}" class="${on === 'tg' ? 'on' : ''}">SPECIFIED SKILLED WORKER <span class="ch">›</span></a>
  <a href="${L('service/engineer/index.html')}" class="${on === 'en' ? 'on' : ''}">ENGINEER <span class="ch">›</span></a>
  <a href="${L('service/index.html#fields')}" class="${on === 'field' ? 'on' : ''}">FIELDS <span class="ch">›</span></a>
</div>`;
  const contactBox = () => `
<section class="cbox-wrap"><div class="wrap">
  <div class="cbox2">
    <a class="cbox" href="${L('contact/index.html')}">
      <div><div class="en">Contact</div><div class="ja-lb">বিনামূল্যে পরামর্শ</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">আমাদের সেবা</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">সচরাচর জিজ্ঞাসিত প্রশ্ন</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="স্মার্টফোনে ${name}"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="কম্পিউটারে ${name}"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- HOME ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | জাপানে বিদেশি কর্মী নিয়োগ ও সহায়তা (নাগোয়া)', desc: 'BIGLIGHT Co., Ltd. নাগোয়া-ভিত্তিক একটি নিবন্ধিত সহায়তা প্রতিষ্ঠান এবং লাইসেন্সপ্রাপ্ত কর্মসংস্থান এজেন্সি। আমরা জাপানি কোম্পানিগুলোর কাছে নির্দিষ্ট দক্ষ কর্মী (Tokutei Ginou) ও ইঞ্জিনিয়ারদের পরিচয় করিয়ে দিই এবং নিয়োগ থেকে স্থায়ীভাবে কাজে মানিয়ে নেওয়া পর্যন্ত সহায়তা করি।', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>জাপানের প্রবৃদ্ধিকে<br>বিশ্বজুড়ে<br>এগিয়ে নেওয়া।</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="সভায় ব্যবসায়িক পরিকল্পনা আলোচনা করছে BIGLIGHT টিম">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">নির্দিষ্ট দক্ষ কর্মী (Tokutei Ginou) বিশেষজ্ঞ<span>｜</span>নিবন্ধিত সহায়তা প্রতিষ্ঠান</div>
  <p>আমরা শুধু কর্মী পরিচয় করিয়ে দিয়েই থেমে যাই না।<br><span class="mph">নিয়োগ থেকে কাজে স্থায়ী হওয়া পর্যন্ত,</span> <span class="mph">আমরা জাপানি কোম্পানি</span> <span class="mph">ও বিদেশি কর্মীদের পাশে থাকি।</span></p>
  <div class="more">${pill('আমাদের সম্পর্কে', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'bn')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">আমরা যা করি</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>নিয়োগ ও সহায়তা</small></div><div class="ds">কর্মী-সংকটে থাকা শিল্পখাতের জন্য সঙ্গে সঙ্গে কাজ শুরু করতে সক্ষম জনবল। নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে আমরা কর্মী সংগ্রহ ও সাক্ষাৎকার থেকে শুরু করে যোগদানের পরের সহায়তা পর্যন্ত সবকিছু পরিচালনা করি।</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>পেশাজীবী নিয়োগ</small></div><div class="ds">“প্রকৌশল / মানবিক জ্ঞান / আন্তর্জাতিক সেবা” ভিসাধারী ইঞ্জিনিয়ার, দোভাষী, বাণিজ্য কর্মী ও অন্যান্য পেশাজীবী।</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">আমাদের সেবা দেখুন <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">সংখ্যায় BIGLIGHT</div></div></div>
  <div class="kstats"><div><b>500,000<i>+</i></b><span>কমিউনিটির সদস্য</span></div><div><b>600<i>+</i></b><span>নিয়োগপ্রাপ্ত কর্মী</span></div><div><b>80<i>+</i></b><span>ক্লায়েন্ট কোম্পানি</span></div></div><p class="kstats-note">* কমিউনিটির সদস্য: আমাদের পরিচালিত সোশ্যাল মিডিয়া কমিউনিটিগুলোর মোট সদস্য সংখ্যা (একজন একাধিক গ্রুপে থাকতে পারেন)। নিয়োগপ্রাপ্ত কর্মী ও ক্লায়েন্ট কোম্পানির সংখ্যা ডিসেম্বর 2026 পর্যন্ত</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">বিদেশের প্রেরণকারী প্রতিষ্ঠান<br>ও স্কুলগুলোর জন্য</h2><div class="txt"><p>আমরা প্রেরণকারী প্রতিষ্ঠান, জাপানি ভাষা স্কুল এবং নির্দিষ্ট দক্ষ কর্মী পরীক্ষার জন্য প্রার্থী প্রস্তুতকারী প্রশিক্ষণ কেন্দ্রগুলোর সঙ্গে কাজ করি। আমরা জাপানি কোম্পানির কাছে প্রার্থীদের পরিচয় করিয়ে দিই, নিয়োগকর্তার সঙ্গে মিলে ভিসা প্রক্রিয়া সম্পন্ন করি এবং জাপানে পৌঁছানোর পর প্রত্যেক কর্মীকে সহায়তা করি।</p><div style="margin-top:32px">${pill('অংশীদারিত্ব নিয়ে কথা বলুন', L('contact/index.html') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">BIGLIGHT-এ ক্যারিয়ার</div></div>
    <div class="lead"><b>আমাদের সঙ্গে জাপান ও বিশ্বকে যুক্ত করুন।</b>“Powering Japan’s Growth, Globally.” — এই মিশন নিয়ে আমরা এমন সহকর্মী খুঁজছি, যারা ভিয়েতনাম, ইন্দোনেশিয়া, মিয়ানমার, নেপালসহ বিভিন্ন দেশের মানুষ এবং তাদের নিয়োগকারী কোম্পানিগুলোকে সহায়তা করতে চান। যেকোনো দেশের নাগরিককে স্বাগত জানাই।<div style="margin-top:40px">${pill('খালি পদগুলো দেখুন', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">জাপানের প্রবৃদ্ধিকে<br>বিশ্বজুড়ে এগিয়ে নেওয়া।</div></div>
</section>
${contactBox()}
` });

  // ---------- ABOUT ----------
  const about = () => pg({ title: 'আমাদের সম্পর্কে: মিশন, ভিশন ও মূল্যবোধ | BIGLIGHT Co., Ltd.', desc: 'আমাদের মিশন “Powering Japan’s Growth, Globally.”। নাগোয়া থেকে BIGLIGHT বিদেশি জনবল ও জাপানি কোম্পানিগুলোকে যুক্ত করে। আমাদের মিশন, ভিশন এবং আমরা সবাই যে পাঁচটি মূল্যবোধ F.I.R.S.T. মেনে চলি, সে সম্পর্কে পড়ুন।', body: `
${pageHead('We are', 'আমাদের সম্পর্কে', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">জাপানের প্রবৃদ্ধিকে বিশ্বজুড়ে এগিয়ে নেওয়া।</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="লক্ষ্যের কেন্দ্রে তীর বিদ্ধ হওয়ার চিত্র"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>কর্মী-সংকটে ভুগছে জাপানি কোম্পানিগুলো,<br>আর বিদেশের মানুষ জাপানে কাজ করতে চান।<br>দুই পক্ষের মাঝে রয়েছে ভাষা, নিয়মকানুন ও দৈনন্দিন জীবনের বাধা।<br>আমরা সেই বাধাগুলো একে একে দূর করি।</p>
    <p>আমাদের কাজ শুধু পরিচয় করিয়ে দেওয়াতেই শেষ হয় না।<br>ভিসা প্রক্রিয়া ও বাসস্থান থেকে শুরু করে কর্মস্থলে স্থায়ী হওয়া পর্যন্ত,<br>আমরা এমন একটি সমাজ গড়ে তুলছি যেখানে মানুষ ও কোম্পানি<br>জাতীয়তার সীমা পেরিয়ে একে অপরকে বিশ্বাস করে —<br>নাগোয়া ও তোকাই অঞ্চল থেকে সমগ্র জাপানে।</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>তোকাই অঞ্চলে বিদেশি জনবলের<br>সবচেয়ে বিশ্বস্ত সেতু হয়ে ওঠা।</h2>
      <div class="txt" style="margin-top:40px"><p>তোকাই থেকে সমগ্র জাপানে, এবং বিশ্বজুড়ে।<br>আমরা বিশ্বাস ও প্রবৃদ্ধির সেতু গড়ে যাব।</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="দুজন মানুষ একসঙ্গে গন্তব্যের দিকে তাকিয়ে আছেন, এমন চিত্র"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>দ্বিধা না করে,<br>এখনই কাজ করি।</h2><p>দ্বিধায় কাটানো সময়কে আমরা ফলাফলে রূপ দিই।<br>প্রশ্নের উত্তর, প্রক্রিয়া — আমরা আগে এগিয়ে যাই।<br>গতিই কোম্পানি ও কর্মীদের আস্থা তৈরি করে।</p><div class="k"><b>F</b>FAST ／ দ্রুততা</div></div><div class="vslide"><h2>মূল বিষয়টি দেখি,<br>আর তাতেই মনোযোগ দিই।</h2><p>অপ্রয়োজনীয় কাজ আমরা বাদ দিই।<br>কোম্পানির আসল সমস্যা আর কর্মীদের আসল চাওয়া খুঁজে বের করি,<br>এবং সেখানেই শক্তি দিই।</p><div class="k"><b>I</b>INSIGHT ／ অন্তর্দৃষ্টি</div></div><div class="vslide"><h2>শেষ পর্যন্ত<br>দায়িত্ব নিই।</h2><p>পরিচয় করিয়ে দিয়েই আমরা থামি না।<br>যোগদানের পরের জীবন, কাজে স্থায়ী হওয়া — শেষ পর্যন্ত দায়িত্ব নিই।<br>এটাই নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে আমাদের প্রতিশ্রুতি।</p><div class="k"><b>R</b>RESPONSIBILITY ／ দায়িত্ব</div></div><div class="vslide"><h2>ভয় না পেয়ে<br>চ্যালেঞ্জ নিই।</h2><p>নতুন পদ্ধতি। নতুন শিল্পখাত।<br>একটি তরুণ কোম্পানি হিসেবে আমরা পরিবর্তনকে গ্রহণ করি এবং নতুন পথ খুলি।</p><div class="k"><b>S</b>SPIRIT ／ সাহস</div></div><div class="vslide"><h2>কৃতজ্ঞতা প্রকাশ করি<br>কাজের মাধ্যমে।</h2><p>কোনো কিছুকেই আমরা স্বাভাবিক বলে ধরে নিই না।<br>কোম্পানি, কর্মী ও অংশীদারদের প্রতি আমরা কথায় নয়, কাজে প্রতিদান দিই।</p><div class="k"><b>T</b>THANKFUL ／ কৃতজ্ঞতা</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'প্রধান নির্বাহীর বার্তা | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT-এর প্রধান নির্বাহী (CEO) Nguyen Thanh Tung-এর বার্তা। ভিয়েতনামে জন্ম নেওয়া তিনি বিদেশি কর্মী ও জাপানি কোম্পানির মধ্যে সেতু হতে BIGLIGHT প্রতিষ্ঠা করেন — প্রথম পরামর্শ থেকে কাজে স্থায়ী হওয়া পর্যন্ত।', body: `
${pageHead('We are', 'প্রধান নির্বাহীর বার্তা', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="প্রধান নির্বাহী Nguyen Thanh Tung"></div>
    <div class="msg-body">
      <p>BIGLIGHT Co., Ltd.-এর ওয়েবসাইটে আসার জন্য আপনাকে আন্তরিক ধন্যবাদ।</p>
      <p>আমার জন্ম ভিয়েতনামে। জাপানে বসবাস ও কাজ করার সময় আমি দেখেছি, অনেক বিদেশি কর্মী ও কোম্পানি কী ধরনের সমস্যার মুখোমুখি হন।</p>
      <p>বিদেশি কর্মীদের জাপানে কাজ করার প্রবল ইচ্ছা থাকলেও ভাষা, দৈনন্দিন জীবন ও কাজ নিয়ে তাদের মনে অনিশ্চয়তা থাকে। অন্যদিকে, অনেক জাপানি কোম্পানি কর্মী-সংকটে থাকলেও কার কাছে পরামর্শ চাইবে তা জানে না, এবং নিয়োগের পরের সহায়তা নিয়ে চিন্তিত থাকে।</p>
      <p>এই দুই পক্ষের মধ্যে সেতু হওয়ার জন্যই আমি BIGLIGHT প্রতিষ্ঠা করেছি।</p>
      <p>আমরা শুধু কর্মী পরিচয় করিয়ে দিয়েই থেমে যাই না। নিয়োগের আগের পরামর্শ থেকে শুরু করে যোগদানের পরের জীবন-সহায়তা এবং কর্মস্থলে স্থায়ী হওয়া পর্যন্ত, আমরা প্রতিটি মানুষ ও প্রতিটি কোম্পানিকে গুরুত্বের সঙ্গে দেখি।</p>
      <p>আমরা এখনও একটি তরুণ কোম্পানি, কিন্তু গ্রাহকদের প্রতি কৃতজ্ঞতা আমরা কখনো ভুলব না। আমরা দ্রুত, আন্তরিকভাবে ও দায়িত্বের সঙ্গে কাজ করি, এবং সবসময় আপনার বিশ্বস্ত অংশীদার থাকতে চাই।</p>
      <p>কোম্পানি ও বিদেশি কর্মীদের ভবিষ্যতে অবদান রাখতে আমরা নিরন্তর কাজ করে যাব।</p>
      <p>BIGLIGHT Co., Ltd.-এর প্রতি আপনার অব্যাহত সমর্থন কামনা করি।</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">প্রধান নির্বাহী　Nguyen Thanh Tung<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'কোম্পানি পরিচিতি | BIGLIGHT Co., Ltd. (নাগোয়া, জাপান)', desc: 'নাগোয়ার কিতা-কু-তে অবস্থিত BIGLIGHT Co., Ltd.-এর কোম্পানি পরিচিতি ও ইতিহাস। লাইসেন্সপ্রাপ্ত কর্মসংস্থান এজেন্সি (23-ユ-302414) এবং নির্দিষ্ট দক্ষ কর্মীদের জন্য নিবন্ধিত সহায়তা প্রতিষ্ঠান (21登-006596)।', body: `
${pageHead('We are', 'কোম্পানি পরিচিতি', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>কোম্পানির নাম</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>প্রধান নির্বাহী</dt><dd>Nguyen Thanh Tung</dd></div>
    <div><dt>ঠিকানা</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</dd></div>
    <div><dt>ফোন</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (ফ্যাক্স +81-52-908-7267)</dd></div>
    <div><dt>ইমেইল</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">যোগাযোগ ফর্ম</a><small class="bmail-n">অনুগ্রহ করে বিক্রয় বা বিজ্ঞাপনমূলক বার্তা পাঠাবেন না।</small></dd></div>
    <div><dt>প্রতিষ্ঠার তারিখ</dt><dd>12 আগস্ট 2021</dd></div>
    <div><dt>মূলধন</dt><dd>5,000,000 জাপানি ইয়েন</dd></div>
    <div><dt>ব্যবসার ধরন</dt><dd>নির্দিষ্ট দক্ষ কর্মীদের সহায়তা<br>উচ্চ দক্ষ বিদেশি পেশাজীবী নিয়োগ<br>সহায়তা অ্যাপ (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>লাইসেন্স</dt><dd>ফি-ভিত্তিক কর্মসংস্থান এজেন্সি লাইসেন্স নং 23-ユ-302414<br>নিবন্ধিত সহায়তা প্রতিষ্ঠান নিবন্ধন নং 21登-006596</dd></div>
    <div><dt>ব্যাংক</dt><dd>Sumitomo Mitsui Banking Corporation<br>The Aichi Bank<br>The Chunichi Shinkin Bank</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>কোম্পানি প্রতিষ্ঠা (নাগোয়ার নিশি-কু)</dd></div>
    <div><dt>2021.12</dt><dd>কর্মসংস্থান এজেন্সি লাইসেন্স ও নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে নিবন্ধন লাভ; ব্যবসা শুরু</dd></div>
    <div><dt>2023.12</dt><dd>অফিস নাগোয়ার কিতা-কু-তে স্থানান্তর</dd></div>
    <div><dt>2026.3</dt><dd>কান্তো অঞ্চলে শাখা অফিস চালু</dd></div>
    <div><dt>2026.9</dt><dd>BIGLIGHT Portal / Academy / JOB অ্যাপ চালু (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>“Aichi SDGs Partner” হিসেবে নিবন্ধিত (আইচি প্রিফেকচারের SDGs নিবন্ধন ব্যবস্থা)</dd></div>
  </dl>
</div></section>
` });

  // ---------- SERVICE ----------
  const FIELD_BN = {
    kogyo: ['শিল্পপণ্য উৎপাদন', 'ধাতু মেশিনিং, বৈদ্যুতিক ও ইলেকট্রনিক যন্ত্রাংশ সংযোজন, ধাতুর উপরিভাগ প্রক্রিয়াকরণসহ বিভিন্ন কারখানার কাজ।', ''],
    kensetsu: ['নির্মাণ', 'সিভিল ইঞ্জিনিয়ারিং, ভবন নির্মাণ এবং লাইফলাইন/ইউটিলিটি কাজ। JAC সদস্যপদ, গ্রহণ পরিকল্পনা ও ভিসা প্রক্রিয়া আমরা পরিচালনা করি।', ''],
    inshoku: ['খাদ্য ও পানীয় উৎপাদন', 'নির্দিষ্ট দক্ষ কর্মীদের সবচেয়ে বড় খাত: তৈরি খাবার, রুটি, পানীয় ও অন্যান্য খাদ্য কারখানা, যা 24 ঘণ্টা চালু থাকে।', ''],
    gaishoku: ['খাদ্য পরিষেবা (রেস্টুরেন্ট)', 'রেস্টুরেন্ট ও খাদ্য পরিষেবা। সীমা পূর্ণ হওয়ায় 13 এপ্রিল 2026 থেকে বিদেশ থেকে নতুন কর্মী গ্রহণ মূলত স্থগিত; তবে জাপানের ভেতরে চাকরি পরিবর্তন এবং টেকনিক্যাল ইন্টার্ন ট্রেনিং থেকে স্থানান্তর এখনও সম্ভব।', ''],
    unso: ['মোটরযান পরিবহন', 'প্রধানত ট্রাক চালক, এছাড়া ট্যাক্সি ও বাস। 2024 সালে এই কর্মসূচিতে যুক্ত হয়েছে; জাপানি ড্রাইভিং লাইসেন্সে রূপান্তরও অন্তর্ভুক্ত।', '2024 সালে যুক্ত'],
    soko: ['লজিস্টিকস গুদাম', 'পণ্য গ্রহণ, সংরক্ষণ ও পিকিংয়ের মতো লজিস্টিকস গুদামের কাজ। জানুয়ারি 2026-এ যুক্ত হয়েছে; 2027 অর্থবছর থেকে কর্মী গ্রহণ শুরু হওয়ার কথা।', '2026 সালে যুক্ত'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_BN[f.slug][0]}"></div><div class="nm"><span>${FIELD_BN[f.slug][0]}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_BN[f.slug][0]}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_BN[f.slug][2]}</small></span><b>${FIELD_BN[f.slug][0]}<small>${f.ja}${JA}</small></b><p>${FIELD_BN[f.slug][1]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${FIELD_BN[f.slug][0]}</dt><dd>${FIELD_BN[f.slug][1]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'আমাদের সেবা: নির্দিষ্ট দক্ষ কর্মী ও ইঞ্জিনিয়ার নিয়োগ | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT জাপানি কোম্পানির জন্য নির্দিষ্ট দক্ষ কর্মী (Tokutei Ginou) নিয়োগ ও সহায়তা এবং ইঞ্জিনিয়ার / বিশেষজ্ঞ পেশাজীবী নিয়োগ করে; ফি শুধু সফল নিয়োগের পর। প্রধান খাত: উৎপাদন, নির্মাণ, খাদ্য উৎপাদন, খাদ্য পরিষেবা, পরিবহন ও লজিস্টিকস।', body: `
${pageHead('Service', 'আমাদের সেবা', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">নিয়োগ থেকে কাজে স্থায়ী হওয়া পর্যন্ত, এক জায়গায় সব।<br>ফি শুধু নিয়োগ সফল হলে।</p>
  <p class="lead16">নাগোয়ার একটি নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে BIGLIGHT নির্দিষ্ট দক্ষ কর্মী ও ইঞ্জিনিয়ার / বিশেষজ্ঞ পেশাজীবীদের পরিচয় করিয়ে দেয় এবং যোগদানের পর তাদের সহায়তা করে — সবকিছুই আমাদের নিজস্ব টিম পরিচালনা করে।</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>নিয়োগ ও সহায়তা</small></h2>
      <p class="ds">কর্মী-সংকটে থাকা 19টি খাতের জন্য সঙ্গে সঙ্গে কাজ শুরু করতে সক্ষম বিদেশি জনবল। কর্মী সংগ্রহ, সাক্ষাৎকার, ভিসা প্রক্রিয়া এবং নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে সকল বাধ্যতামূলক সহায়তা আমরা পরিচালনা করি।</p>
      <div class="acts"><div>বিস্তারিত জানুন${pill('নির্দিষ্ট দক্ষ কর্মী', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="নির্মাণ সাইটে নির্দিষ্ট দক্ষ কর্মীরা">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>পেশাজীবী নিয়োগ</small></h2>
      <p class="ds">আমরা ইঞ্জিনিয়ার, দোভাষী, বাণিজ্য কর্মী ও অন্যান্য পেশাজীবীদের পরিচয় করিয়ে দিই। অভিজ্ঞতা, জাপানি ভাষার দক্ষতা ও বিশেষজ্ঞতার ভিত্তিতে আমরা উপযুক্ত ব্যক্তিকে প্রস্তাব করি।</p>
      <div class="acts"><div>বিস্তারিত জানুন${pill('ইঞ্জিনিয়ার / বিশেষজ্ঞ', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="CAD-এ নকশা আঁকছেন একজন ইঞ্জিনিয়ার">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">আমাদের চারটি প্রধান খাত,<br>সঙ্গে পরিবহন ও লজিস্টিকস</h2><div class="txt"><p>উৎপাদন, নির্মাণ, খাদ্য উৎপাদন ও খাদ্য পরিষেবায় আমরা সবচেয়ে শক্তিশালী। ট্রাক চালক ও লজিস্টিকস গুদামের কর্মীদের সহায়তাও আমরা শুরু করেছি। অন্যান্য খাত সম্পর্কেও নির্দ্বিধায় জিজ্ঞাসা করুন। প্রতিটি খাতের বিস্তারিত পৃষ্ঠা জাপানি ভাষায়।</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">পাঁচটি ধাপ,<br>পরামর্শ থেকে কাজে স্থায়ী হওয়া পর্যন্ত।</h2><div class="txt"><p>নিয়োগের সংখ্যা, কাজের ধরন বা সময় এখনও ঠিক না হলেও পরামর্শ বিনামূল্যে।</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>পরামর্শ</h3><p>আপনার চাহিদা ও সমস্যার কথা আমরা বিনামূল্যে শুনি।</p></div>
    <div><b>STEP 02</b><h3>প্রস্তাব</h3><p>নিয়োগ পরিকল্পনা ও সময়সূচি প্রস্তাব করি।</p></div>
    <div><b>STEP 03</b><h3>ম্যাচিং</h3><p>উপযুক্ত প্রার্থীদের পরিচয় করিয়ে দিই এবং সাক্ষাৎকারের ব্যবস্থা করি।</p></div>
    <div><b>STEP 04</b><h3>যোগদান</h3><p>রেসিডেন্স স্ট্যাটাস ও ভিসা প্রক্রিয়া এক জায়গায় সম্পন্ন করি।</p></div>
    <div><b>STEP 05</b><h3>স্থায়িত্ব</h3><p>দীর্ঘমেয়াদে টিকে থাকার জন্য যোগদানের পর জীবন ও কাজের খোঁজখবর রাখি।</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_BN = ['জাপানে আসার আগে নির্দেশনা', 'বিমানবন্দরে আনা-নেওয়া', 'বাসস্থান ও দৈনন্দিন জীবনের প্রয়োজনীয় চুক্তিতে সহায়তা', 'জাপানের জীবনযাপন বিষয়ে ওরিয়েন্টেশন', 'সরকারি প্রক্রিয়ায় সঙ্গে যাওয়া', 'জাপানি ভাষা শেখার সুযোগ', 'পরামর্শ ও অভিযোগ গ্রহণ', 'জাপানিদের সঙ্গে মেলামেশার সুযোগ তৈরি', 'চাকরি পরিবর্তনে সহায়তা (যেমন ছাঁটাইয়ের ক্ষেত্রে)', 'নিয়মিত সাক্ষাৎকার ও কর্তৃপক্ষের কাছে প্রতিবেদন'];
  const FAQ_TG_BN = [
    ['টেকনিক্যাল ইন্টার্ন ট্রেনিং আর নির্দিষ্ট দক্ষ কর্মীর মধ্যে পার্থক্য কী?', '<p>টেকনিক্যাল ইন্টার্ন ট্রেনিং হলো বিদেশি নাগরিকদের জাপানে দক্ষতা ও জ্ঞান অর্জনের একটি কর্মসূচি। নির্দিষ্ট দক্ষ কর্মী হলো কর্মী-সংকটে থাকা খাতে সঙ্গে সঙ্গে কাজ করতে সক্ষম বিদেশি জনবল গ্রহণের জন্য একটি রেসিডেন্স স্ট্যাটাস।</p><p>নতুন কর্মসূচি “দক্ষতা উন্নয়নমূলক কর্মসংস্থান” (育成就労) টেকনিক্যাল ইন্টার্ন ট্রেনিংয়ের স্থলাভিষিক্ত হচ্ছে, এবং কর্মীরা পরে নির্দিষ্ট দক্ষ কর্মীতে উন্নীত হতে পারেন।</p><div class="fpath"><span>育成就労 (সর্বোচ্চ 3 বছর)</span><i>→</i><span>নির্দিষ্ট দক্ষ কর্মী (i) (সর্বোচ্চ 5 বছর)</span><i>→</i><span class="hl">নির্দিষ্ট দক্ষ কর্মী (ii) (নবায়নের সীমা নেই)</span></div><p>নির্দিষ্ট দক্ষ কর্মী (ii)-তে দীর্ঘমেয়াদে কাজ করা যায় এবং স্বামী/স্ত্রী ও সন্তানদের সঙ্গে আনা যায়।</p>'],
    ['একজন নির্দিষ্ট দক্ষ কর্মী নিয়োগ করতে কত সময় লাগে?', 'জাপানে বসবাসরত প্রার্থীদের ক্ষেত্রে সাধারণত প্রায় 1–3 মাস, এবং বিদেশ থেকে নিয়োগের ক্ষেত্রে প্রায় 3–6 মাস। এটি কাজের ধরন ও প্রার্থীর রেসিডেন্স স্ট্যাটাসের ওপর নির্ভর করে।'],
    ['তাদের জাপানি ভাষার দক্ষতা কেমন?', 'নির্দিষ্ট দক্ষ কর্মীরা জাপানি ভাষা পরীক্ষা ও দক্ষতা পরীক্ষায় উত্তীর্ণ হয়েছেন, এবং প্রতিদিনের কাজের জন্য প্রয়োজনীয় যোগাযোগ করতে পারেন।'],
    ['কোন কোন শিল্পখাত নিয়োগ দিতে পারে?', 'কর্মসূচির অধীনে অনুমোদিত 19টি খাত, যার মধ্যে রয়েছে উৎপাদন, নির্মাণ, খাদ্য উৎপাদন, খাদ্য পরিষেবা, পরিবহন (চালক) ও লজিস্টিকস গুদাম।'],
    ['তারা কত বছর কাজ করতে পারেন?', 'নির্দিষ্ট দক্ষ কর্মী (i)-তে মোট সর্বোচ্চ 5 বছর। শর্ত পূরণ করলে নির্দিষ্ট দক্ষ কর্মী (ii)-তে যাওয়া যায়, যেখানে নবায়নের কোনো সীমা নেই।'],
    ['নিয়োগের পর সহায়তা কি বাধ্যতামূলক?', 'হ্যাঁ। নির্দিষ্ট দক্ষ কর্মী গ্রহণকারী কোম্পানির আইনগতভাবে সহায়তা দেওয়ার দায়িত্ব রয়েছে। BIGLIGHT জীবন-সহায়তা দেয় এবং প্রক্রিয়াগুলো পরিচালনা করে।'],
    ['সরাসরি বিদেশ থেকে নিয়োগ দেওয়া যায় কি?', 'হ্যাঁ। সাক্ষাৎকার থেকে শুরু করে জাপানে প্রবেশের প্রক্রিয়া পর্যন্ত আমরা সব বিষয়ে সহায়তা করি।'],
    ['প্রথমে শুধু পরামর্শ নেওয়া যায় কি?', 'অবশ্যই। শুধু কর্মী-সংকট বা নিয়োগ পরিকল্পনা নিয়ে কথা বলতে চাইলেও নির্দ্বিধায় যোগাযোগ করুন।'],
  ];
  const tokutei = () => pg({ title: 'নির্দিষ্ট দক্ষ কর্মী (Tokutei Ginou) নিয়োগ ও সহায়তা | BIGLIGHT Co., Ltd. (নাগোয়া)', desc: 'নির্দিষ্ট দক্ষ কর্মী (特定技能) কী? (i) ও (ii) ধরন, টেকনিক্যাল ইন্টার্ন ট্রেনিং ও নতুন 育成就労 কর্মসূচির সঙ্গে তুলনা, এবং নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে BIGLIGHT যে 10টি বাধ্যতামূলক সহায়তা দেয়।', body: `
${pageHead('Specified Skilled Worker', 'নির্দিষ্ট দক্ষ কর্মী', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'কর্মরত নির্দিষ্ট দক্ষ কর্মীরা')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">কর্মী-সংকটে থাকা কর্মস্থলের জন্য<br>সঙ্গে সঙ্গে কাজ শুরু করতে সক্ষম বিদেশি জনবল।</p>
  <p class="lead16">নির্দিষ্ট দক্ষ কর্মী (特定技能, Tokutei Ginou) হলো একটি রেসিডেন্স স্ট্যাটাস, যা তীব্র কর্মী-সংকটে থাকা 19টি খাতে নির্দিষ্ট মাত্রার দক্ষতা ও জাপানি ভাষাজ্ঞানসম্পন্ন বিদেশি কর্মীদের জন্য। প্রার্থী পরিচয় করিয়ে দেওয়া থেকে ভিসা প্রক্রিয়া এবং যোগদানের পরের সহায়তা পর্যন্ত সবকিছু BIGLIGHT পরিচালনা করে।</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">নির্দিষ্ট দক্ষ কর্মী কী?</h2><div class="txt"><p>কর্মী-সংকটে থাকা খাতে সঙ্গে সঙ্গে কাজ করতে সক্ষম বিদেশি কর্মীদের জন্য এপ্রিল 2019-এ চালু হওয়া একটি রেসিডেন্স স্ট্যাটাস।</p></div></div>
  <ul class="sysck">
    <li>তীব্র কর্মী-সংকটে থাকা <b>19টি খাতে</b> কাজের জন্য রেসিডেন্স স্ট্যাটাস (নার্সিং কেয়ার, নির্মাণ, শিল্পপণ্য উৎপাদন, খাদ্য উৎপাদন, খাদ্য পরিষেবা, পরিবহন ইত্যাদি)</li>
    <li><b>নির্দিষ্ট দক্ষ কর্মী (i)</b>: দক্ষতা পরীক্ষা ও জাপানি ভাষা পরীক্ষায় উত্তীর্ণ। মোট সর্বোচ্চ 5 বছর</li>
    <li><b>নির্দিষ্ট দক্ষ কর্মী (ii)</b>: উচ্চ দক্ষ কর্মী। নবায়নের কোনো সীমা নেই; শর্ত পূরণ করলে পরিবারের সদস্যদের সঙ্গে আনা যায়</li>
    <li>টেকনিক্যাল ইন্টার্ন ট্রেনিং (ii) সফলভাবে শেষ করলে পরীক্ষা ছাড়াই স্থানান্তর করা যায়; দেশে ফিরে যাওয়া সাবেক ইন্টার্নদেরও আবার আমন্ত্রণ জানানো যায়</li>
    <li>এপ্রিল 2027 থেকে “দক্ষতা উন্নয়নমূলক কর্মসংস্থান” (育成就労) টেকনিক্যাল ইন্টার্ন ট্রেনিংয়ের স্থলাভিষিক্ত হবে; এটি সম্পন্নকারীরাও নির্দিষ্ট দক্ষ কর্মীতে যেতে পারবেন</li>
    <li>নিয়োগকর্তার 10টি বাধ্যতামূলক সহায়তার দায়িত্ব রয়েছে, যা সম্পূর্ণভাবে একটি নিবন্ধিত সহায়তা প্রতিষ্ঠানকে (BIGLIGHT) অর্পণ করা যায়</li>
  </ul>
  <h3 class="ctitle">কর্মসূচিগুলোর তুলনা</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>টেকনিক্যাল ইন্টার্ন ট্রেনিং</th><th>育成就労 (নতুন)</th><th class="hl">নির্দিষ্ট দক্ষ কর্মী (i)</th><th class="hl2">নির্দিষ্ট দক্ষ কর্মী (ii)</th></tr></thead>
    <tbody>
      <tr><th>উদ্দেশ্য</th><td>দক্ষতা হস্তান্তরের মাধ্যমে আন্তর্জাতিক অবদান</td><td>নির্দিষ্ট দক্ষ কর্মী (i) মানের জনবল তৈরি ও নিশ্চিত করা</td><td class="hl">কর্মী-সংকটে থাকা খাতের জন্য সঙ্গে সঙ্গে কাজে সক্ষম জনবল</td><td class="hl2">উচ্চ দক্ষ জনবলের দীর্ঘমেয়াদি অবস্থান</td></tr>
      <tr><th>চালু হয়</th><td>1993<br><small>2027 থেকে 育成就労-এ রূপান্তর</small></td><td>এপ্রিল 2027</td><td class="hl">এপ্রিল 2019</td><td class="hl2">এপ্রিল 2019<br><small>2023 সালে খাত সম্প্রসারিত</small></td></tr>
      <tr><th>অবস্থানের মেয়াদ</th><td>সর্বোচ্চ 5 বছর</td><td>মূলত 3 বছর</td><td class="hl">মোট 5 বছর</td><td class="hl2">নবায়নের সীমা নেই</td></tr>
      <tr><th>প্রবেশের সময় পরীক্ষা</th><td>নেই<br><small>শুধু নার্সিং কেয়ারে জাপানি ভাষা প্রয়োজন</small></td><td>নেই<br><small>কিছু খাতে জাপানি ভাষা প্রয়োজন</small></td><td class="hl">দক্ষতা পরীক্ষা ও জাপানি ভাষা পরীক্ষা<br><small>টেকনিক্যাল ইন্টার্ন ট্রেনিং (ii) শেষ করলে অব্যাহতি</small></td><td class="hl2">খাতভিত্তিক (ii) পরীক্ষা ও কাজের অভিজ্ঞতা</td></tr>
      <tr><th>চাকরি পরিবর্তন</th><td>মূলত অনুমোদিত নয়</td><td>নির্দিষ্ট শর্তে সম্ভব</td><td class="hl">একই কাজের শ্রেণির মধ্যে সম্ভব</td><td class="hl2">একই কাজের শ্রেণির মধ্যে সম্ভব</td></tr>
      <tr><th>পরিবার</th><td>অনুমোদিত নয়</td><td>অনুমোদিত নয়</td><td class="hl">মূলত অনুমোদিত নয়</td><td class="hl2">অনুমোদিত<br><small>স্বামী/স্ত্রী ও সন্তান</small></td></tr>
      <tr><th>সহায়তা প্রদানকারী</th><td>তত্ত্বাবধায়ক সংস্থা</td><td>তত্ত্বাবধায়ক সহায়তা সংস্থা</td><td class="hl">নিবন্ধিত সহায়তা প্রতিষ্ঠান</td><td class="hl2">সহায়তার দায়িত্ব নেই</td></tr>
    </tbody>
  </table></div>
  <p class="src">সূত্র: জাপানের অভিবাসন সেবা সংস্থার (Immigration Services Agency of Japan) “বিদেশি কর্মী সংক্রান্ত ব্যবস্থার সারসংক্ষেপ”-এর ভিত্তিতে তৈরি। নিয়মকানুন পরিবর্তন হতে পারে; অনুগ্রহ করে সংস্থার সর্বশেষ প্রকাশনা দেখুন।</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">নিবন্ধিত সহায়তা প্রতিষ্ঠান হিসেবে<br>সকল বাধ্যতামূলক সহায়তা আমরা দিই।</h2><div class="txt"><p>আইন অনুযায়ী প্রয়োজনীয় 10টি সহায়তা, কর্মীর মাতৃভাষায় (ভিয়েতনামি, ইন্দোনেশীয়, মিয়ানমার, নেপালি) প্রদান করা হয়।</p></div></div>
  <div class="sup10">
    ${SUP10_BN.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">আমাদের নিজস্ব নিয়োগ চ্যানেল</h2><div class="txt"><p>ভিয়েতনাম ও ইন্দোনেশিয়ার মানুষের জন্য আমরা মাতৃভাষায় ওয়েবসাইট ও বিনামূল্যে সেমিনার পরিচালনা করি, এবং নির্দিষ্ট দক্ষ কর্মী (ii) হতে আগ্রহী কর্মীদের সঙ্গে সরাসরি যুক্ত হই।</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_BN)}
${contactBox()}
` });

  const FAQ_EN_BN = [
    ['ইঞ্জিনিয়ার / বিশেষজ্ঞ আর নির্দিষ্ট দক্ষ কর্মীর মধ্যে পার্থক্য কী?', '“প্রকৌশল / মানবিক জ্ঞান / আন্তর্জাতিক সেবা” ভিসা বিশ্ববিদ্যালয় স্নাতক ও বিশেষায়িত জ্ঞানসম্পন্ন ব্যক্তিদের জন্য। তারা সাধারণ কাজ নয়, বরং নিজেদের বিশেষজ্ঞতা বা ভাষাদক্ষতা কাজে লাগিয়ে পেশাগত দায়িত্ব পালন করেন। পরিবারের সদস্যদের সঙ্গে আনা যায়, এবং ভবিষ্যতের ব্যবস্থাপক হিসেবে তাদের নিয়োগ দেওয়া যায়।'],
    ['তারা কোন কোন কাজ করতে পারেন?', 'আইটি (সিস্টেম ইঞ্জিনিয়ার, প্রোগ্রামার), উৎপাদন ও প্রকৌশল (মেশিন ডিজাইন, প্রোডাকশন ইঞ্জিনিয়ারিং, মান নিয়ন্ত্রণ), ব্যবসা (বাণিজ্য, বিদেশি বিক্রয়) এবং ভাষা (দোভাষী, অনুবাদ) সংক্রান্ত পেশাগত কাজ।'],
    ['তাদের জাপানি ভাষার দক্ষতা কেমন?', 'প্রধানত JLPT N2 বা তার বেশি। আমরা এমন ব্যক্তিদের পরিচয় করিয়ে দিই, যারা ব্যবসায়িক কথোপকথন ও অভ্যন্তরীণ যোগাযোগ সামলাতে পারেন।'],
    ['ডিগ্রি কি প্রয়োজন?', 'মূলত বিশ্ববিদ্যালয়ের ডিগ্রি প্রয়োজন। জাপানের ভোকেশনাল স্কুলের স্নাতকদেরও আমরা পরিচয় করিয়ে দিই। পড়াশোনার বিষয় ও কাজের মধ্যে সম্পর্ক যাচাই করা হয়, তাই নিয়োগের আগে কাজের বিবরণ নির্ধারণে আমরা আপনাকে সাহায্য করি।'],
    ['ফি কখন দিতে হয়?', 'আমরা সফল নিয়োগের ভিত্তিতে ফি নিই। নিয়োগ না হওয়া পর্যন্ত কোনো খরচ নেই।'],
  ];
  const engineer = () => pg({ title: 'ইঞ্জিনিয়ার / বিশেষজ্ঞ (技人国) নিয়োগ | BIGLIGHT Co., Ltd.', desc: '“প্রকৌশল / মানবিক জ্ঞান / আন্তর্জাতিক সেবা” ভিসার (技人国) শর্ত, অবস্থানের মেয়াদ এবং নির্দিষ্ট দক্ষ কর্মীর সঙ্গে পার্থক্য। BIGLIGHT সফল নিয়োগের ভিত্তিতে ইঞ্জিনিয়ার, ডিজাইনার, দোভাষী ও বাণিজ্য কর্মীদের পরিচয় করিয়ে দেয়।', body: `
${pageHead('Engineer', 'ইঞ্জিনিয়ার / বিশেষজ্ঞ', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'CAD-এ নকশা আঁকছেন একজন ইঞ্জিনিয়ার')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">বিশেষজ্ঞতা ও আন্তর্জাতিক দৃষ্টিভঙ্গিসম্পন্ন<br>পেশাজীবী।</p>
  <p class="lead16">“প্রকৌশল / মানবিক জ্ঞান / আন্তর্জাতিক সেবা” (技術・人文知識・国際業務, সংক্ষেপে 技人国 বা Gijinkoku) হলো বিশ্ববিদ্যালয় বা ভোকেশনাল স্কুলে অর্জিত জ্ঞান ও ভাষাদক্ষতা কাজে লাগানোর জন্য একটি ওয়ার্ক ভিসা। এই ভিসাধারীরা সাধারণ কাজ নয়, পেশাগত দায়িত্ব পালন করেন।</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ইঞ্জিনিয়ার / বিশেষজ্ঞ<br>ভিসা কী?</h2><div class="txt"><p>জাপানে বিদেশি নাগরিকদের সবচেয়ে বেশি ব্যবহৃত ওয়ার্ক ভিসা, বিশেষায়িত জ্ঞান বা ভাষাদক্ষতা কাজে লাগানো পেশাজীবীদের জন্য।</p></div></div>
  <div class="vcat">
    <div><b>প্রকৌশল</b><small>技術</small><p>বিজ্ঞান ও প্রকৌশলের মতো প্রাকৃতিক বিজ্ঞানের জ্ঞান প্রয়োজন এমন কাজ</p><span>যেমন: সিস্টেম ইঞ্জিনিয়ার, মেশিন ডিজাইন, CAD, প্রোডাকশন ইঞ্জিনিয়ারিং</span></div>
    <div><b>মানবিক জ্ঞান</b><small>人文知識</small><p>আইন, অর্থনীতি, সমাজবিজ্ঞান ও অন্যান্য মানবিক বিষয়ের জ্ঞান প্রয়োজন এমন কাজ</p><span>যেমন: হিসাবরক্ষণ, বিক্রয় পরিকল্পনা, মার্কেটিং, সাধারণ প্রশাসন</span></div>
    <div><b>আন্তর্জাতিক সেবা</b><small>国際業務</small><p>বিদেশি সংস্কৃতিভিত্তিক চিন্তা বা সংবেদনশীলতা প্রয়োজন এমন কাজ</p><span>যেমন: দোভাষী, অনুবাদ, বৈদেশিক বাণিজ্য, ভাষা শিক্ষাদান, ডিজাইন</span></div>
  </div>
  <ul class="sysck">
    <li><b>শিক্ষা / অভিজ্ঞতা</b>: সংশ্লিষ্ট বিষয়ে বিশ্ববিদ্যালয় (জুনিয়র কলেজসহ) বা জাপানের ভোকেশনাল স্কুল থেকে স্নাতক। ডিগ্রি না থাকলে 10 বছরের বেশি কাজের অভিজ্ঞতা (আন্তর্জাতিক সেবার ক্ষেত্রে 3 বছরের বেশি)</li>
    <li><b>অবস্থানের মেয়াদ</b>: 5 বছর, 3 বছর, 1 বছর বা 3 মাস। নবায়নের কোনো সীমা নেই</li>
    <li><b>পরিবার</b>: স্বামী/স্ত্রী ও সন্তান “Dependent” (家族滞在) ভিসায় একসঙ্গে থাকতে পারেন</li>
    <li><b>বেতন</b>: একই কাজে একজন জাপানি যা পান, তার অন্তত সমান</li>
    <li><b>লক্ষণীয়</b>: বিশেষায়িত জ্ঞানের প্রয়োজন নেই এমন শুধু সাধারণ কাজ (যেমন কারখানার লাইনের কাজ) অনুমোদিত নয়</li>
  </ul>
  <h3 class="ctitle">নির্দিষ্ট দক্ষ কর্মীর সঙ্গে পার্থক্য</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">ইঞ্জিনিয়ার / বিশেষজ্ঞ</th><th>নির্দিষ্ট দক্ষ কর্মী (i)</th></tr></thead>
    <tbody>
      <tr><th>শিক্ষা</th><td class="hl">মূলত বিশ্ববিদ্যালয় বা ভোকেশনাল স্কুল</td><td>প্রয়োজন নেই (দক্ষতা ও জাপানি ভাষা পরীক্ষায় উত্তীর্ণ)</td></tr>
      <tr><th>কাজ</th><td class="hl">পেশাগত (হোয়াইট-কলার)</td><td>প্রধানত মাঠপর্যায়ের কাজ</td></tr>
      <tr><th>অবস্থানের মেয়াদ</th><td class="hl">নবায়নের সীমা নেই</td><td>মোট 5 বছর ((ii)-এ কোনো সীমা নেই)</td></tr>
      <tr><th>পরিবার</th><td class="hl">অনুমোদিত</td><td>মূলত অনুমোদিত নয়</td></tr>
      <tr><th>সহায়তার দায়িত্ব</th><td class="hl">নেই</td><td>আছে (10টি বিষয়)</td></tr>
      <tr><th>ক্যারিয়ার</th><td class="hl">ব্যবস্থাপক ও নেতৃত্বে বিকশিত হতে পারেন</td><td>মাঠপর্যায়ের মূল সদস্য</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">প্রধান কাজের ধরন</h2><div class="txt"><p>অভিজ্ঞতা, জাপানি ভাষার দক্ষতা ও বিশেষজ্ঞতা যাচাই করে আমরা উপযুক্ত ব্যক্তিকে প্রস্তাব করি।</p></div></div>
  <div class="jobs4">
    <div><h3>আইটি / সিস্টেম<small>IT</small></h3><p>সিস্টেম ইঞ্জিনিয়ার / প্রোগ্রামার / ইনফ্রাস্ট্রাকচার ইঞ্জিনিয়ার / ওয়েব ইঞ্জিনিয়ার</p></div>
    <div><h3>উৎপাদন / প্রকৌশল<small>Engineering</small></h3><p>মেশিন ডিজাইন / CAD অপারেটর / প্রোডাকশন ইঞ্জিনিয়ারিং / মান নিয়ন্ত্রণ / রক্ষণাবেক্ষণ</p></div>
    <div><h3>অফিস / বিক্রয়<small>Business</small></h3><p>বাণিজ্য প্রশাসন / বিদেশি বিক্রয় / বিক্রয় পরিকল্পনা / হিসাবরক্ষণ ও সাধারণ প্রশাসন</p></div>
    <div><h3>দোভাষী / অনুবাদ<small>Language</small></h3><p>দোভাষী / অনুবাদক / বিদেশি কর্মীদের সমন্বয়কারী</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_BN)}
${contactBox()}
` });

  // ---------- RECRUIT ----------
  const recruit = () => pg({ title: 'ক্যারিয়ার: বিদেশি জনবল ও জাপানি কোম্পানিকে যুক্ত করার কাজ | BIGLIGHT Co., Ltd. (নাগোয়া)', desc: 'নাগোয়ায় BIGLIGHT-এ যোগ দিন। আমরা কর্পোরেট বিক্রয়, অ্যাকাউন্ট বিক্রয় এবং বিদেশি কর্মী সহায়তা পদে লোক নিচ্ছি। ইন্দোনেশিয়া, নেপাল ও অন্যান্য দেশসহ যেকোনো দেশের নাগরিককে স্বাগত জানাই।', body: `
${require('../opening.cjs').html(["চ্যালেঞ্জ", "টিমওয়ার্ক", "উদ্ভাবন"],"আমাদের সঙ্গে জাপান ও বিশ্বকে যুক্ত করুন।")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>চ্যালেঞ্জ</b><i aria-hidden="true">×</i><b>টিমওয়ার্ক</b><i aria-hidden="true">×</i><b>উদ্ভাবন</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">ক্যারিয়ার: </span> <span class="ln">আমাদের সঙ্গে</span> <span class="ln">জাপান ও বিশ্বকে যুক্ত করুন।</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="BIGLIGHT টিমের গ্রুপ ছবি" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">জাপানে কাজ করতে চাওয়া মানুষ এবং কর্মী প্রয়োজন এমন প্রতিষ্ঠানকে আমরা <span class="rc-mk">আস্থার মাধ্যমে যুক্ত করি</span>।</p>
    <p class="rc-in">এটাই BIGLIGHT-এর কাজ।</p>
    <p class="rc-in">ভিয়েতনাম, ইন্দোনেশিয়া, মিয়ানমার, নেপাল।</p>
    <p class="rc-in">দেশ আলাদা হলেও <span class="rc-mk">কর্মীদের দুশ্চিন্তা</span> একই।</p>
    <p class="rc-in">ভাষা, নিয়মকানুন, দৈনন্দিন জীবন। আমরা একটি একটি করে একসঙ্গে পার হই।</p>
    <p class="rc-in">আমাদের প্রতিষ্ঠান নতুন, তাই <span class="rc-mk">প্রত্যেকের প্রস্তাব দ্রুত বাস্তবায়িত হয়</span>।</p>
    <p class="rc-in">সমস্যায় আমরা একে অপরকে সাহায্য করি, আর পরিশ্রম ও ফলাফলের সঠিক মূল্যায়ন করি।</p>
    <p class="rc-in">জাতীয়তা বা আগের অভিজ্ঞতা কোনো শর্ত নয়।</p>
    <p class="rc-in">চ্যালেঞ্জ নিতে চাইলে, আসুন একসঙ্গে <span class="rc-mk">জাপান ও বিশ্বকে যুক্ত করার কাজ</span> করি।</p>
    <div class="rc-nat"><span><strong>যেকোনো দেশের নাগরিককে স্বাগত — জাপানি, ভিয়েতনামি, ইন্দোনেশীয়, নেপালি এবং আরও অনেকে।</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>কাজের বিবরণ</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>আমাদের টিমের কথা</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">আমাদের টিম যে তিনটি বিষয়কে<br>সবচেয়ে বেশি গুরুত্ব দেয়।</h2></div>
      <p>আমাদের নাগোয়া প্রধান কার্যালয় ও কান্তো অফিস প্রতিদিন একসঙ্গে কাজ করে।</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>চ্যালেঞ্জ</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>টিমওয়ার্ক</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>উদ্ভাবন</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>চ্যালেঞ্জ</h3><p>পরিবর্তনকে ভয় না পেয়ে আমরা নতুন চ্যালেঞ্জ নিতে থাকি। ব্যর্থতাকে শিক্ষায় পরিণত করে এগিয়ে যাই। তরুণ কোম্পানি বলে প্রত্যেকের ধারণা দ্রুত বাস্তবে রূপ নেয়।</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>টিমওয়ার্ক</h3><p>বড় ফলাফল অর্জনে আমরা একসঙ্গে কাজ করি। আমরা একা নয়, টিম হিসেবে জিতি। কঠিন সময়ে একে অপরকে সাহায্য করি, এবং প্রচেষ্টা ও ফলাফলের যথাযথ স্বীকৃতি দেওয়া হয়।</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>উদ্ভাবন</h3><p>বর্তমান অবস্থায় আমরা কখনো সন্তুষ্ট নই। আজ আমরা গতকালের চেয়ে ভালো পদ্ধতি তৈরি করি।</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">আমাদের টিমের কথা</h2><p>BIGLIGHT-এর সদস্যরা তাদের কাজ নিয়ে বলছেন।</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nong Thanh Hung" loading="lazy"></div>
        <div class="tx"><h3>আমি কোম্পানিগুলোর কাছে প্রস্তাব, কর্মী পরিচয় করিয়ে দেওয়া এবং যোগদানের পরের খোঁজখবরের দায়িত্বে আছি।</h3>
          <div class="mt"><b>4র্থ বছর</b><span>Manager</span></div><div class="nm">Nong Thanh Hung</div>
          <p>এই কাজের যে দিকটি আমার ভালো লাগে তা হলো, নানা ধরনের কাজ করার সুযোগ পাই এবং নিজের উন্নতি অনুভব করি। টিমটি তরুণ ও প্রাণবন্ত, কঠিন সময়ে আমরা একে অপরকে সাহায্য করি। প্রচেষ্টা ও ফলাফলের যথাযথ মূল্যায়ন হয়, তাই কাজটি খুবই অর্থবহ। নতুন কিছু করতে ও দায়িত্ব নিতে আগ্রহী মানুষদের জন্য এটি দারুণ একটি কোম্পানি। আসুন, একসঙ্গে বেড়ে উঠি এবং BIGLIGHT-এর ভবিষ্যৎ গড়ি।</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>আমি কোম্পানির কাছে প্রার্থী প্রস্তাব, নিয়োগ সহায়তা এবং যোগদানের পরের খোঁজখবরের দায়িত্বে আছি।</h3>
          <div class="mt"><b>6ষ্ঠ বছর</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>কোম্পানি ও চাকরিপ্রার্থী দুই পক্ষের কাছ থেকেই ধন্যবাদ পাওয়া খুব আনন্দের। BIGLIGHT-এ আমি নিজের অভিজ্ঞতা কাজে লাগাতে পারি, আবার নতুন কাজও করতে পারি। প্রশ্ন করা সহজ, এবং একসঙ্গে কাজ করে আমরা এগিয়ে যাই। যারা মানুষের সঙ্গে মিশতে ও অন্যের জন্য কাজ করতে ভালোবাসেন, তাদের জন্য এই কাজটি উপযুক্ত। আসুন, একসঙ্গে অভিজ্ঞতা অর্জন করি এবং নতুন পথে পা রাখা অনেক মানুষের পাশে দাঁড়াই।</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Le The Quang" loading="lazy"></div>
        <div class="tx"><h3>আমি নির্দিষ্ট দক্ষ কর্মী ও ইঞ্জিনিয়ারদের দৈনন্দিন জীবনে সহায়তা করি এবং কোম্পানির সঙ্গে সমন্বয় করি।</h3>
          <div class="mt"><b>2য় বছর, নতুন স্নাতক</b><span>Sales</span></div><div class="nm">Le The Quang</div>
          <p>বিদেশি কর্মীদের নিশ্চিন্তে জাপানে কাজ করতে দেখলে এই কাজের অর্থ অনুভব করি। সিনিয়র সহকর্মীরা যত্ন নিয়ে শিখিয়েছেন, তাই দুশ্চিন্তা ছাড়াই কাজ শিখতে পেরেছি। অনেক তরুণ সদস্য আছেন, এবং এটি এমন একটি প্রাণবন্ত কর্মস্থল যেখানে মতামত দেওয়া সহজ। যারা অন্যকে সহায়তা করতে ভালোবাসেন বা জাপানি ভাষা কাজে লাগিয়ে বেড়ে উঠতে চান, তাদের আমি এই কাজটি সুপারিশ করি। আসুন, একসঙ্গে শিখি এবং সক্রিয়ভাবে নতুন কিছু করি।</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="আগের">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="পরের">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">ক্যারিয়ার পথ</h2><p>যোগদানের পর প্রতি বছর আপনার দায়িত্ব আরও বিস্তৃত হবে: প্রথমে নিয়োগের মূল বিষয়, তারপর গ্রাহকের প্রধান দায়িত্বপ্রাপ্ত ব্যক্তি, এরপর নতুন গ্রাহক তৈরি ও মার্কেটিং।</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>১ম বছর</b></div><h3>নিয়োগের মূল বিষয় শেখা</h3><p>কর্মী নিয়োগের কাজ করার পাশাপাশি আবেদন ও যোগদানের জন্য প্রয়োজনীয় নথিপত্র শুরু থেকে শিখবেন।</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>২য় বছর</b></div><h3>গ্রাহকের প্রধান দায়িত্বে</h3><p>ব্যবসা ব্যবস্থাপনা শিখবেন এবং গ্রাহক প্রতিষ্ঠানের প্রধান দায়িত্বপ্রাপ্ত ব্যক্তি হিসেবে দায়িত্ব পাবেন।</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>৩য় বছর</b></div><h3>নতুন গ্রাহক ও মার্কেটিং</h3><p>নতুন গ্রাহক তৈরি এবং মার্কেটিংয়ের চ্যালেঞ্জ নেবেন।</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>সংখ্যায় BIGLIGHT</h2><small>* কমিউনিটির সদস্য: আমাদের পরিচালিত সোশ্যাল মিডিয়া কমিউনিটিগুলোর মোট সদস্য সংখ্যা (একজন একাধিক গ্রুপে থাকতে পারেন)। নিয়োগপ্রাপ্ত কর্মী ও ক্লায়েন্ট কোম্পানির সংখ্যা ডিসেম্বর 2026 পর্যন্ত</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>কমিউনিটির সদস্য</span><b>500,000<i>+</i></b></div><div class="rc-in"><span>নিয়োগপ্রাপ্ত কর্মী</span><b>600<i>+</i></b></div><div class="rc-in"><span>ক্লায়েন্ট কোম্পানি</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">কাজের বিবরণ</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>পদসমূহ</dt><dd class="pos"><span><b>① কর্পোরেট বিক্রয় (B2B)</b><small>জাপানি কোম্পানির কাছে এইচআর সেবা প্রস্তাব</small></span><span><b>② অ্যাকাউন্ট বিক্রয়</b><small>বিদ্যমান ক্লায়েন্টদের খোঁজখবর ও সম্পর্ক উন্নয়ন</small></span><span><b>③ বিদেশি কর্মী সহায়তা</b><small>বিদেশি কর্মীদের জীবন ও কাজে সহায়তা</small></span></dd></div>
    <div><dt>চাকরির ধরন</dt><dd>পূর্ণকালীন, স্থায়ী<br>চুক্তির মেয়াদ: নির্দিষ্ট মেয়াদ নেই</dd></div>
    <div><dt>প্রবেশনকাল</dt><dd>3 মাস (প্রবেশনকালেও কাজের শর্ত একই)</dd></div>
    <div><dt>কর্মস্থল</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (প্রধান কার্যালয়)<br>(পরিবর্তনের পরিধি) কোম্পানি নির্ধারিত অফিস<br>(ভবনের ভেতরে ধূমপান নিষেধ)</dd></div>
    <div><dt>দায়িত্ব পরিবর্তনের পরিধি</dt><dd>কোম্পানি নির্ধারিত দায়িত্ব</dd></div>
    <div><dt>কর্মঘণ্টা</dt><dd>9:00–18:00 (1 ঘণ্টা বিরতি)</dd></div>
    <div><dt>ছুটি</dt><dd>শনিবার, রবিবার ও জাতীয় ছুটির দিন (সপ্তাহে 2 দিন ছুটি)</dd></div>
    <div><dt>বেতন</dt><dd>মাসিক 210,000–350,000 জাপানি ইয়েন (অভিজ্ঞতা ও যোগ্যতা অনুযায়ী)<br>বছরে দুবার বোনাস</dd></div>
    <div><dt>ভাতা</dt><dd><ul><li>আবাসন ভাতা: মাসে 20,000 জাপানি ইয়েন</li><li>বিক্রয় ভাতা: মাসে 0–60,000 জাপানি ইয়েন</li><li>বিক্রয় কর্মী: কোম্পানির গাড়ি প্রদান, অথবা নিজের গাড়ি কোম্পানি ভাড়া নেয় (গাড়ি ভাতা)</li><li>যাতায়াতের সম্পূর্ণ খরচ (প্রকৃত খরচ অনুযায়ী)</li><li>কোম্পানির ল্যাপটপ ও মোবাইল ফোন</li></ul></dd></div>
    <div><dt>যাদের খুঁজছি</dt><dd>যেকোনো দেশের নাগরিক<br>জাপান, ভিয়েতনাম, ইন্দোনেশিয়া, নেপাল, মিয়ানমার ও অন্যান্য দেশের মানুষকে স্বাগত জানাই। যারা কাজে নিজের মাতৃভাষা (ইন্দোনেশীয়, নেপালি ইত্যাদি) ব্যবহার করতে চান, তাদের বিশেষভাবে স্বাগত।</dd></div>
    <div><dt>যোগ্যতা</dt><dd><ul><li>Google Workspace (Docs, Sheets, Forms ইত্যাদি) ব্যবহার করতে পারেন</li><li>দায়িত্বশীল এবং টিমওয়ার্ককে গুরুত্ব দেন</li><li>বিদেশি নাগরিক: জাপানি ভাষা JLPT N2 বা তার বেশি, জাপানের ভোকেশনাল স্কুল বা বিশ্ববিদ্যালয় থেকে স্নাতক (বা সমমান)</li></ul></dd></div>
    <div><dt>সুবিধাসমূহ</dt><dd><ul><li>সামাজিক বিমা, কর্মসংস্থান বিমা ও কর্মক্ষেত্রে দুর্ঘটনা বিমা</li><li>পদোন্নতি ও ক্যারিয়ার উন্নয়নের সুযোগ</li></ul></dd></div>
    <div><dt>আবেদনের পদ্ধতি</dt><dd>অনুগ্রহ করে ফোনে বা যোগাযোগ ফর্মের মাধ্যমে আমাদের সঙ্গে যোগাযোগ করুন।<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">+81-52-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">এটি একটি বাংলা অনুবাদ। <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">জাপানি ভাষার কাজের বিবরণ</a>-ই আনুষ্ঠানিক সংস্করণ। আপনার দেওয়া ব্যক্তিগত তথ্য শুধু নিয়োগের কাজে, আমাদের <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">গোপনীয়তা নীতি (জাপানি ভাষায়)</a> অনুযায়ী ব্যবহার করা হয়।</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">নির্বাচন প্রক্রিয়া</h2><p>আবেদন থেকে যোগদান পর্যন্ত প্রায় 2–4 সপ্তাহ।</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>আবেদন</h3><p>ফোনে বা ফর্মের মাধ্যমে যোগাযোগ করুন।</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>সাক্ষাৎকার</h3><p>আমাদের নাগোয়া অফিসে বা অনলাইনে 1–2টি সাক্ষাৎকার।</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>নিয়োগ প্রস্তাব</h3><p>শর্তাবলি ব্যাখ্যা করি এবং যোগদানের তারিখ ঠিক করি।</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>যোগদান</h3><p>একজন সিনিয়র সহকর্মী আপনাকে সরাসরি কাজ শেখাবেন।</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">নিয়োগ ভিডিও</h2><p>BIGLIGHT-এর কাজ এবং রুট সেলসের একটি দিন নিয়ে সাড়ে ৩ মিনিটের ভিডিও। (জাপানি ভাষায়)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="BIGLIGHT-এর কাজ নিয়ে ভিডিও"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">আবেদন / যোগাযোগ করুন</h2>
  <p>অনুগ্রহ করে ফোনে বা যোগাযোগ ফর্মের মাধ্যমে আমাদের সঙ্গে যোগাযোগ করুন।</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">+81-52-908-7944</a><a class="rc-btn g" href="${L('contact/index.html') + '?t=job'}"><span>আবেদন / যোগাযোগ করুন</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- CONTACT ----------
  const contact = () => pg({ title: 'যোগাযোগ করুন | BIGLIGHT Co., Ltd.', desc: 'জাপানে বিদেশি কর্মী নিয়োগ, প্রেরণকারী প্রতিষ্ঠানের সঙ্গে অংশীদারিত্ব বা চাকরির সুযোগ নিয়ে BIGLIGHT-এর সঙ্গে যোগাযোগ করুন। আপনি ইংরেজি বা জাপানি ভাষায় আমাদের লিখতে পারেন।', body: `
${pageHead('Contact', 'যোগাযোগ করুন')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">ফোন</span><a class="telk" href="tel:+81529087944"><b>+81-52-908-7944</b></a><span class="hr">সোম–শুক্র 9:00–18:00 (জাপান সময়)</span></div>
    আপনি ইংরেজি বা জাপানি ভাষায় আমাদের লিখতে পারেন। আমরা 3 কার্যদিবসের মধ্যে উত্তর দিই।
    <p class="tel-sub">বিদেশি কর্মীরা <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> বা <a href="https://m.me/biglight0812">Messenger</a>-এও আমাদের বার্তা পাঠাতে পারেন।</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">জিজ্ঞাসার ধরন<small>আবশ্যক</small></label><select id="cf-type" name="type"><option value="ベンガル語サイト：採用の相談（企業）">বিদেশি কর্মী নিয়োগ (কোম্পানির জন্য)</option><option value="ベンガル語サイト：提携（送り出し機関・学校）">অংশীদারিত্ব (প্রেরণকারী প্রতিষ্ঠান / স্কুল)</option><option value="ベンガル語サイト：求職者・外国人材">চাকরিপ্রার্থী / বিদেশি কর্মী</option><option value="ベンガル語サイト：採用応募（BIGLIGHT）">BIGLIGHT-এ চাকরির আবেদন</option><option value="ベンガル語サイト：その他">অন্যান্য</option></select>
    <label for="cf-co">কোম্পানি / প্রতিষ্ঠান<small class="opt">ঐচ্ছিক</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="ABC Co., Ltd."></div>
    <label for="cf-nm">নাম<small>আবশ্যক</small></label><div class="fld" data-err="অনুগ্রহ করে এই ঘরটি পূরণ করুন"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="আপনার নাম" required></div>
    <label for="cf-em">ইমেইল<small>আবশ্যক</small></label><div class="fld" data-err="অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.com" required></div>
    <label for="cf-tel">ফোন (দেশের কোডসহ)<small>আবশ্যক</small></label><div class="fld" data-err="অনুগ্রহ করে এই ঘরটি পূরণ করুন"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 52 000 0000" required></div>
    <label for="cf-msg">বার্তা<small>আবশ্যক</small></label><div class="fld" data-err="অনুগ্রহ করে এই ঘরটি পূরণ করুন"><textarea id="cf-msg" name="message" placeholder="আপনি কোন বিষয়ে আলোচনা করতে চান?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">পাঠান<span class="circ">→</span></button></div>
    <p class="note">আপনার ব্যক্তিগত তথ্য আমাদের <a href="${r}privacy/index.html" hreflang="ja">গোপনীয়তা নীতি (জাপানি ভাষায়)</a> অনুযায়ী পরিচালনা করা হয়। স্বয়ংক্রিয় নিশ্চিতকরণ ইমেইল জাপানি ভাষায় পাঠানো হয়।</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>আপনার বার্তার জন্য ধন্যবাদ।</b><p>আমরা 3 কার্যদিবসের মধ্যে উত্তর দেব। জরুরি হলে অনুগ্রহ করে +81-52-908-7944 নম্বরে ফোন করুন।</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'bn/index.html': home(),
    'bn/about/index.html': about(),
    'bn/about/message/index.html': message(),
    'bn/about/company/index.html': company(),
    'bn/service/index.html': service(),
    'bn/service/tokutei-ginou/index.html': tokutei(),
    'bn/service/engineer/index.html': engineer(),
    'bn/recruit/index.html': recruit(),
    'bn/contact/index.html': contact(),
  };
};
