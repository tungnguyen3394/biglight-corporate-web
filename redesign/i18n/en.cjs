// Trang tiếng Anh /en/ (2026-12-05). Dịch từ trang Nhật cùng tên; bố cục + class giữ nguyên như bản Nhật.
// Sửa câu chữ tiếng Nhật ở build.cjs → nhớ sửa câu tương ứng ở đây (seo: hreflang nối 2 bản).
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン (công ty HCM đã huỷ 2026-11-20).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS, isLive } = H;
  const r = '/';
  const L = (p) => '/en/' + p;           // đường dẫn trang tiếng Anh
  const pg = (o) => page(Object.assign({ lang: 'en', root: r }, o));
  const JA = ' <small class="jao">(Japanese)</small>';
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
      <div><div class="en">Contact</div><div class="ja-lb">Free consultation</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">Our services</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">Frequently asked questions</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="${name} on a smartphone"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="${name} on a computer"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- HOME ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | Recruitment and support for foreign workers in Japan (Nagoya)', desc: 'BIGLIGHT Co., Ltd. is a Nagoya-based Registered Support Organization and licensed employment agency. We introduce Specified Skilled Workers and engineers to Japanese companies and support them from hiring to settling in.', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>Powering<br>Japan’s Growth,<br>Globally.</h1>
    <p class="sub">日本の成長を、もっとグローバルに。</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="BIGLIGHT team sharing the business plan in a meeting">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">Specified Skilled Worker specialist<span>｜</span>Registered Support Organization</div>
  <p>We don’t stop at introducing people.<br><span class="mph">From hiring to settling in,</span> <span class="mph">we stay beside Japanese companies</span> <span class="mph">and foreign workers.</span></p>
  <div class="more">${pill('About us', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'en')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">What we do</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>Recruitment and support</small></div><div class="ds">Ready-to-work talent for industries facing labor shortages. As a Registered Support Organization, we handle everything from recruiting and interviews to support after joining.</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>Placement of professionals</small></div><div class="ds">Engineers, interpreters, trade staff and other professionals with the “Engineer / Specialist in Humanities / International Services” visa.</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">See our services <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">BIGLIGHT in numbers</div></div></div>
  <div class="kstats"><div><b>500,000<i>+</i></b><span>Community members</span></div><div><b>600<i>+</i></b><span>Workers placed</span></div><div><b>80<i>+</i></b><span>Client companies</span></div></div><p class="kstats-note">* Community members: total across the social media communities we operate (members may overlap). Workers placed and client companies as of December 2026</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">For sending organizations<br>and schools overseas</h2><div class="txt"><p>We work with sending organizations, Japanese language schools and training centers that prepare candidates for the Specified Skilled Worker tests. We introduce candidates to Japanese companies, handle the visa procedures together with the employer and support each worker after arrival.</p><div style="margin-top:32px">${pill('Talk to us about partnership', L('contact/index.html') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">Careers at BIGLIGHT</div></div>
    <div class="lead"><b>Connect Japan and the world, together with us.</b>Under our mission “Powering Japan’s Growth, Globally.”, we are looking for colleagues who want to support people from Vietnam, Indonesia, Myanmar, Nepal and many other countries, and the companies that hire them. Any nationality is welcome.<div style="margin-top:40px">${pill('See open positions', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">日本の成長を、<br>もっとグローバルに。</div></div>
</section>
${contactBox()}
` });

  // ---------- ABOUT ----------
  const about = () => pg({ title: 'About us: mission, vision and values | BIGLIGHT Co., Ltd.', desc: 'Our mission is “Powering Japan’s Growth, Globally.” From Nagoya, BIGLIGHT connects foreign talent and Japanese companies. Read our mission, vision and the five values F.I.R.S.T. that we share.', body: `
${pageHead('We are', 'About us', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">Powering Japan’s Growth, Globally.</h2><div class="sub-en">日本の成長を、もっとグローバルに。</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="Illustration of an arrow hitting the center of a target"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>Japanese companies facing labor shortages,<br>and people from abroad who want to work in Japan.<br>Between them are barriers of language, systems and daily life.<br>We remove them, one by one.</p>
    <p>Our work does not end with an introduction.<br>From visa procedures and housing to settling in at work,<br>we are building a society where people and companies<br>trust each other across nationalities —<br>from Nagoya and the Tokai region to all of Japan.</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>To be the most trusted bridge<br>for foreign talent in the Tokai region.</h2>
      <div class="txt" style="margin-top:40px"><p>From Tokai to all of Japan, and to the world.<br>We will keep building bridges of trust and growth.</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="Illustration of two people looking toward a destination"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>Act now,<br>without hesitation.</h2><p>We turn time spent hesitating into results.<br>Replies to inquiries, procedures — we move first.<br>Speed builds trust with companies and workers.</p><div class="k"><b>F</b>FAST</div></div><div class="vslide"><h2>See the essence,<br>and focus.</h2><p>We skip what is unnecessary.<br>We find what companies really struggle with and what workers really want,<br>and put our energy there.</p><div class="k"><b>I</b>INSIGHT</div></div><div class="vslide"><h2>See it through<br>to the end.</h2><p>We don’t stop at the introduction.<br>Life after joining, settling in — we take responsibility to the end.<br>That is our promise as a Registered Support Organization.</p><div class="k"><b>R</b>RESPONSIBILITY</div></div><div class="vslide"><h2>Take on challenges<br>without fear.</h2><p>New systems. New industries.<br>As a young company, we embrace change and open new paths.</p><div class="k"><b>S</b>SPIRIT</div></div><div class="vslide"><h2>Show gratitude<br>through action.</h2><p>We never take anything for granted.<br>We repay companies, workers and partners not with words, but with action.</p><div class="k"><b>T</b>THANKFUL</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'Message from the CEO | BIGLIGHT Co., Ltd.', desc: 'A message from Nguyen Thanh Tung, CEO of BIGLIGHT. Born in Vietnam, he founded BIGLIGHT to be a bridge between foreign workers and Japanese companies, from the first consultation to settling in.', body: `
${pageHead('We are', 'Message from the CEO', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="Nguyen Thanh Tung, CEO"></div>
    <div class="msg-body">
      <p>Thank you for visiting the website of BIGLIGHT Co., Ltd.</p>
      <p>I was born in Vietnam. While living and working in Japan, I have seen the challenges that many foreign workers and companies face.</p>
      <p>Foreign workers may have a strong wish to work in Japan, yet they feel uncertain about the language, daily life and work. At the same time, many Japanese companies face labor shortages but do not know whom to consult, and worry about support after hiring.</p>
      <p>I founded BIGLIGHT to be a bridge between the two.</p>
      <p>We do not stop at introducing people. From consultation before hiring to life support after joining and settling in at work, we take every person and every company seriously.</p>
      <p>We are still a young company, but we will never forget our gratitude to our customers. We act quickly, sincerely and responsibly, and we want to remain a partner you can trust.</p>
      <p>We will keep working to contribute to the future of companies and foreign workers.</p>
      <p>Thank you for your continued support of BIGLIGHT Co., Ltd.</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">CEO　Nguyen Thanh Tung<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'Company profile | BIGLIGHT Co., Ltd. (Nagoya, Japan)', desc: 'Company profile and history of BIGLIGHT Co., Ltd., Kita-ku, Nagoya. Licensed employment agency (23-ユ-302414) and Registered Support Organization (21登-006596) for Specified Skilled Workers.', body: `
${pageHead('We are', 'Company profile', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>Company name</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>CEO</dt><dd>Nguyen Thanh Tung</dd></div>
    <div><dt>Address</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</dd></div>
    <div><dt>Phone</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (Fax +81-52-908-7267)</dd></div>
    <div><dt>Email</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">Contact form</a><small class="bmail-n">Please do not send sales or solicitation messages.</small></dd></div>
    <div><dt>Founded</dt><dd>August 12, 2021</dd></div>
    <div><dt>Capital</dt><dd>5,000,000 JPY</dd></div>
    <div><dt>Corporate Number</dt><dd>1180001147458</dd></div>
    <div><dt>Business</dt><dd>Support for Specified Skilled Workers<br>Placement of highly skilled foreign professionals<br>Support apps (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>Licenses</dt><dd>Fee-charging employment placement business license No. 23-ユ-302414<br>Registered Support Organization No. 21登-006596</dd></div>
    <div><dt>Banks</dt><dd>Sumitomo Mitsui Banking Corporation<br>The Aichi Bank<br>The Chunichi Shinkin Bank</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>Company founded (Nishi-ku, Nagoya)</dd></div>
    <div><dt>2021.12</dt><dd>Obtained the employment placement license and registration as a Registered Support Organization; started business</dd></div>
    <div><dt>2023.12</dt><dd>Moved the office to Kita-ku, Nagoya</dd></div>
    <div><dt>2026.3</dt><dd>Opened a branch office in the Kanto area</dd></div>
    <div><dt>2026.9</dt><dd>Launched the BIGLIGHT Portal / Academy / JOB apps (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>Registered as an “Aichi SDGs Partner” (Aichi Prefecture SDGs registration system)</dd></div>
  </dl>
</div></section>
` });

  // ---------- SERVICE ----------
  const FIELD_EN = {
    kogyo: ['Metal machining, electrical and electronic assembly, metal surface treatment and other factory work.', ''],
    kensetsu: ['Civil engineering, building and lifeline/utility work. We handle JAC membership, the acceptance plan and visa procedures.', ''],
    inshoku: ['The largest Specified Skilled Worker field: ready meals, bread, drinks and other food factories that run 24 hours.', ''],
    gaishoku: ['Restaurants and food service. New intake from abroad has been largely suspended since 13 April 2026 because the cap was reached; job changes within Japan and moves from technical intern training are still possible.', ''],
    unso: ['Truck drivers (main focus), and also taxi and bus. Added to the program in 2024; includes the Japanese driving license conversion.', 'Added in 2024'],
    soko: ['Logistics warehouse work such as receiving, storing and picking. Added in January 2026; intake is expected from fiscal 2027.', 'Added in 2026'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${f.en}"></div><div class="nm"><span>${f.en}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${f.en}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_EN[f.slug][1]}</small></span><b>${f.en}<small>${f.ja}${JA}</small></b><p>${FIELD_EN[f.slug][0]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${f.en}</dt><dd>${FIELD_EN[f.slug][0]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'Our services: Specified Skilled Worker and Engineer placement | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT recruits and supports Specified Skilled Workers and places Engineer / Specialist professionals for Japanese companies, on a success-fee basis. Main fields: manufacturing, construction, food manufacturing, food service, transportation and logistics.', body: `
${pageHead('Service', 'Our services', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">One stop, from hiring to settling in.<br>Fees only when a hire is made.</p>
  <p class="lead16">As a Registered Support Organization in Nagoya, BIGLIGHT introduces Specified Skilled Workers and Engineer / Specialist professionals, and supports them after they join — all handled by our own team.</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>Recruitment and support</small></h2>
      <p class="ds">Ready-to-work foreign talent for the 19 fields with labor shortages. We handle recruiting, interviews, visa procedures and all mandatory support as a Registered Support Organization.</p>
      <div class="acts"><div>Learn more${pill('Specified Skilled Worker', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="Specified Skilled Workers at a construction site">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>Placement of professionals</small></h2>
      <p class="ds">We introduce engineers, interpreters, trade staff and other professionals. We propose the right person based on experience, Japanese ability and expertise.</p>
      <div class="acts"><div>Learn more${pill('Engineer / Specialist', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="Engineer drawing a design in CAD">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Our four main fields,<br>plus transportation and logistics</h2><div class="txt"><p>We are strongest in manufacturing, construction, food manufacturing and food service. We have also started supporting truck drivers and logistics warehouse staff. Please ask us about other fields too. Detailed field pages are in Japanese.</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Five steps,<br>from consultation to settling in.</h2><div class="txt"><p>Consultation is free, even if the number of hires, job type or timing is not decided yet.</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>Consultation</h3><p>We listen to your needs and challenges, free of charge.</p></div>
    <div><b>STEP 02</b><h3>Proposal</h3><p>We propose a hiring plan and schedule.</p></div>
    <div><b>STEP 03</b><h3>Matching</h3><p>We introduce suitable candidates and arrange interviews.</p></div>
    <div><b>STEP 04</b><h3>Joining</h3><p>We handle the status of residence and visa procedures in one place.</p></div>
    <div><b>STEP 05</b><h3>Retention</h3><p>We follow up on life and work after joining, for long-term retention.</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_EN = ['Pre-arrival guidance', 'Airport pick-up and drop-off', 'Help with housing and contracts needed for daily life', 'Orientation on life in Japan', 'Accompanying to public procedures', 'Opportunities to learn Japanese', 'Handling consultations and complaints', 'Promoting exchange with Japanese people', 'Job-change support (e.g. in case of layoffs)', 'Regular interviews and reports to authorities'];
  const FAQ_TG_EN = [
    ['What is the difference between Technical Intern Training and Specified Skilled Worker?', '<p>Technical Intern Training is a program for foreign nationals to learn skills and knowledge in Japan. Specified Skilled Worker is a status of residence for accepting ready-to-work foreign talent in fields with labor shortages.</p><p>A new program, “Employment for Skill Development” (育成就労), replaces Technical Intern Training, and workers can move up to Specified Skilled Worker.</p><div class="fpath"><span>育成就労 (up to 3 years)</span><i>→</i><span>SSW (i) (up to 5 years)</span><i>→</i><span class="hl">SSW (ii) (no renewal limit)</span></div><p>With Specified Skilled Worker (ii), long-term work is possible and spouses and children can join.</p>'],
    ['How long does it take to hire a Specified Skilled Worker?', 'Usually about 1–3 months for candidates living in Japan, and about 3–6 months when hiring from abroad. It depends on the job and the candidate’s status of residence.'],
    ['How good is their Japanese?', 'Specified Skilled Workers have passed a Japanese language test and a skills test, and can communicate as needed for daily work.'],
    ['Which industries can hire?', 'The 19 fields allowed under the program, including manufacturing, construction, food manufacturing, food service, transportation (drivers) and logistics warehouses.'],
    ['How many years can they work?', 'Specified Skilled Worker (i) allows up to 5 years in total. Those who meet the requirements can move to Specified Skilled Worker (ii), which has no limit on renewals.'],
    ['Is support after hiring required?', 'Yes. Companies that accept Specified Skilled Workers have a legal duty to provide support. BIGLIGHT provides life support and handles the procedures.'],
    ['Can you hire directly from overseas?', 'Yes. We support everything from interviews to entry procedures.'],
    ['Can I just ask for advice first?', 'Of course. Feel free to contact us even if you only want to talk about labor shortages or hiring plans.'],
  ];
  const tokutei = () => pg({ title: 'Specified Skilled Worker recruitment and support | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'What is Specified Skilled Worker (特定技能)? Types (i) and (ii), comparison with Technical Intern Training and the new 育成就労 program, and the 10 mandatory support items that BIGLIGHT handles as a Registered Support Organization.', body: `
${pageHead('Specified Skilled Worker', 'Specified Skilled Worker', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'Specified Skilled Workers at work')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">Ready-to-work foreign talent<br>for workplaces short of staff.</p>
  <p class="lead16">Specified Skilled Worker (特定技能) is a status of residence for foreign workers with a certain level of skill and Japanese in 19 fields facing serious labor shortages. BIGLIGHT handles everything from introducing candidates to visa procedures and support after joining.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">What is Specified Skilled Worker?</h2><div class="txt"><p>A status of residence started in April 2019 for foreign workers who can work immediately in fields with labor shortages.</p></div></div>
  <ul class="sysck">
    <li>A status of residence for work in <b>19 fields</b> with serious labor shortages (nursing care, construction, industrial manufacturing, food manufacturing, food service, transportation and more)</li>
    <li><b>Specified Skilled Worker (i)</b>: passed a skills test and a Japanese test. Up to 5 years in total</li>
    <li><b>Specified Skilled Worker (ii)</b>: highly skilled workers. No limit on renewals; family members can join if requirements are met</li>
    <li>Those who completed Technical Intern Training (ii) in good standing can move without the tests; former interns who returned home can also be invited back</li>
    <li>From April 2027, “Employment for Skill Development” (育成就労) replaces Technical Intern Training; those who complete it can also move to Specified Skilled Worker</li>
    <li>Employers have 10 mandatory support duties, which can be fully entrusted to a Registered Support Organization (BIGLIGHT)</li>
  </ul>
  <h3 class="ctitle">Comparison of programs</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>Technical Intern Training</th><th>育成就労 (new)</th><th class="hl">SSW (i)</th><th class="hl2">SSW (ii)</th></tr></thead>
    <tbody>
      <tr><th>Purpose</th><td>International contribution through skill transfer</td><td>Developing and securing talent at SSW (i) level</td><td class="hl">Ready-to-work talent for fields short of staff</td><td class="hl2">Long-term retention of highly skilled talent</td></tr>
      <tr><th>Started</th><td>1993<br><small>Moving to 育成就労 from 2027</small></td><td>April 2027</td><td class="hl">April 2019</td><td class="hl2">April 2019<br><small>Fields expanded in 2023</small></td></tr>
      <tr><th>Period of stay</th><td>Up to 5 years</td><td>3 years in principle</td><td class="hl">5 years in total</td><td class="hl2">No renewal limit</td></tr>
      <tr><th>Tests on entry</th><td>None<br><small>Japanese required only for nursing care</small></td><td>None<br><small>Japanese required in some fields</small></td><td class="hl">Skills test and Japanese test<br><small>Exempt after Technical Intern Training (ii)</small></td><td class="hl2">Field (ii) test and work experience</td></tr>
      <tr><th>Changing jobs</th><td>Not allowed in principle</td><td>Possible under certain conditions</td><td class="hl">Possible within the same job category</td><td class="hl2">Possible within the same job category</td></tr>
      <tr><th>Family</th><td>Not allowed</td><td>Not allowed</td><td class="hl">Not allowed in principle</td><td class="hl2">Allowed<br><small>Spouse and children</small></td></tr>
      <tr><th>Support provider</th><td>Supervising organization</td><td>Supervising support organization</td><td class="hl">Registered Support Organization</td><td class="hl2">No support duty</td></tr>
    </tbody>
  </table></div>
  <p class="src">Source: based on Immigration Services Agency of Japan, “Overview of systems for foreign workers”. Rules may change; please check the agency’s latest publications.</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">We handle all mandatory support<br>as a Registered Support Organization.</h2><div class="txt"><p>The 10 support items required by law, provided in the worker’s native language (Vietnamese, Indonesian, Myanmar, Nepali).</p></div></div>
  <div class="sup10">
    ${SUP10_EN.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Our own recruiting channels</h2><div class="txt"><p>We run native-language websites and free seminars for people from Vietnam and Indonesia, connecting directly with workers aiming for Specified Skilled Worker (ii).</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_EN)}
${contactBox()}
` });

  const FAQ_EN_EN = [
    ['What is the difference between Engineer / Specialist and Specified Skilled Worker?', 'The “Engineer / Specialist in Humanities / International Services” visa is for university graduates and people with specialized knowledge. They work in professional roles using their expertise or language skills, not simple tasks. Family members can join, and they can be hired as future managers.'],
    ['Which jobs can they do?', 'Professional jobs in IT (system engineers, programmers), manufacturing and engineering (machine design, production engineering, quality control), business (trade, overseas sales) and languages (interpreting, translation).'],
    ['How good is their Japanese?', 'Mainly JLPT N2 or higher. We introduce people who can handle business conversation and internal communication.'],
    ['Is a degree required?', 'In principle, a university degree is required. We also introduce graduates of Japanese vocational schools. The link between what they studied and the job is checked, so we help you define the job before hiring.'],
    ['When do fees occur?', 'We work on a success-fee basis. There is no cost until a hire is made.'],
  ];
  const engineer = () => pg({ title: 'Engineer / Specialist (技人国) placement | BIGLIGHT Co., Ltd.', desc: 'Requirements, period of stay and differences from Specified Skilled Worker for the Engineer / Specialist in Humanities / International Services visa (技人国). BIGLIGHT introduces engineers, designers, interpreters and trade staff on a success-fee basis.', body: `
${pageHead('Engineer', 'Engineer / Specialist', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'Engineer drawing a design in CAD')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">Professionals with expertise<br>and an international mindset.</p>
  <p class="lead16">“Engineer / Specialist in Humanities / International Services” (技術・人文知識・国際業務, known as 技人国) is a work visa for using knowledge and language skills learned at university or vocational school. Holders work in professional roles, not simple tasks.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">What is the<br>Engineer / Specialist visa?</h2><div class="txt"><p>The most widely used work visa for foreign nationals in Japan, for professionals using specialized knowledge or language skills.</p></div></div>
  <div class="vcat">
    <div><b>Engineer</b><small>技術</small><p>Work requiring knowledge of natural sciences such as science and engineering</p><span>e.g. system engineer, machine design, CAD, production engineering</span></div>
    <div><b>Humanities</b><small>人文知識</small><p>Work requiring knowledge of law, economics, sociology and other humanities</p><span>e.g. accounting, sales planning, marketing, general affairs</span></div>
    <div><b>International Services</b><small>国際業務</small><p>Work requiring thinking or sensitivity based on foreign culture</p><span>e.g. interpreting, translation, overseas trade, language teaching, design</span></div>
  </div>
  <ul class="sysck">
    <li><b>Education / experience</b>: graduated from a university (including junior college) or a Japanese vocational school in a related field. Without a degree, 10+ years of work experience (3+ years for international services)</li>
    <li><b>Period of stay</b>: 5 years, 3 years, 1 year or 3 months. No limit on renewals</li>
    <li><b>Family</b>: spouse and children can live together with a “Dependent” visa</li>
    <li><b>Salary</b>: at least equal to what a Japanese person would receive for the same work</li>
    <li><b>Note</b>: simple work only (such as factory line work) that needs no specialized knowledge is not allowed</li>
  </ul>
  <h3 class="ctitle">Difference from Specified Skilled Worker</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">Engineer / Specialist</th><th>Specified Skilled Worker (i)</th></tr></thead>
    <tbody>
      <tr><th>Education</th><td class="hl">University or vocational school, in principle</td><td>Not required (pass skills and Japanese tests)</td></tr>
      <tr><th>Work</th><td class="hl">Professional (white-collar)</td><td>Mainly on-site work</td></tr>
      <tr><th>Period of stay</th><td class="hl">No renewal limit</td><td>5 years in total ((ii) has no limit)</td></tr>
      <tr><th>Family</th><td class="hl">Allowed</td><td>Not allowed in principle</td></tr>
      <tr><th>Support duty</th><td class="hl">None</td><td>Yes (10 items)</td></tr>
      <tr><th>Career</th><td class="hl">Can grow into managers and leaders</td><td>Core members on site</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Main job types</h2><div class="txt"><p>We assess experience, Japanese ability and expertise to propose the right person.</p></div></div>
  <div class="jobs4">
    <div><h3>IT / Systems<small>IT</small></h3><p>System engineer / Programmer / Infrastructure engineer / Web engineer</p></div>
    <div><h3>Manufacturing / Engineering<small>Engineering</small></h3><p>Machine design / CAD operator / Production engineering / Quality control / Maintenance</p></div>
    <div><h3>Office / Sales<small>Business</small></h3><p>Trade administration / Overseas sales / Sales planning / Accounting and general affairs</p></div>
    <div><h3>Interpreting / Translation<small>Language</small></h3><p>Interpreter / Translator / Coordinator for foreign staff</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_EN)}
${contactBox()}
` });

  // ---------- RECRUIT ----------
  const recruit = () => pg({ title: 'Careers: connecting foreign talent and Japanese companies | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'Join BIGLIGHT in Nagoya. We are hiring corporate sales, account sales and foreign staff support members. Any nationality is welcome, including people from Indonesia, Nepal and other countries.', body: `
${require('../opening.cjs').html(["Challenge", "Teamwork", "Innovation"],"Connect Japan and the world, together with us.")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>Challenge</b><i aria-hidden="true">×</i><b>Teamwork</b><i aria-hidden="true">×</i><b>Innovation</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">Careers: </span> <span class="ln">Connect Japan and the world,</span> <span class="ln">together with us.</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="Group photo of the BIGLIGHT team" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">We connect people who want to work in Japan with companies that need them — <span class="rc-mk">through trust</span>.</p>
    <p class="rc-in">That is what we do at BIGLIGHT.</p>
    <p class="rc-in">Vietnam, Indonesia, Myanmar, Nepal.</p>
    <p class="rc-in">The country may differ, but <span class="rc-mk">the worries of people at work</span> are the same.</p>
    <p class="rc-in">Language, systems, daily life — we overcome them together, one by one.</p>
    <p class="rc-in">We are a young company, so <span class="rc-mk">each person's ideas quickly take shape</span>.</p>
    <p class="rc-in">We help each other when things get hard, and effort and results are fairly rewarded.</p>
    <p class="rc-in">Nationality and past experience do not matter.</p>
    <p class="rc-in">If you want a challenge, join us in <span class="rc-mk">work that connects Japan and the world</span>.</p>
    <div class="rc-nat"><span><strong>Any nationality is welcome — Japanese, Vietnamese, Indonesian, Nepali and more.</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>Job description</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>Voices of our team</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">Three things our team<br>values most.</h2></div>
      <p>Our Nagoya head office and Kanto office work together every day.</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>Challenge</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>Teamwork</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>Innovation</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>Challenge</h3><p>We keep taking on new challenges without fear of change. We turn failure into learning and keep moving forward. Because we are a young company, each person’s ideas quickly become reality.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>Teamwork</h3><p>We work together to create bigger results. We win as a team, not alone. We help each other when things are hard, and effort and results are properly recognized.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>Innovation</h3><p>We are never satisfied with the status quo. Today, we build a better way than yesterday.</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">Voices of our team</h2><p>Members of BIGLIGHT talk about their work.</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nong Thanh Hung" loading="lazy"></div>
        <div class="tx"><h3>I handle proposals to companies, job introductions and follow-up after joining.</h3>
          <div class="mt"><b>4th year</b><span>Manager</span></div><div class="nm">Nong Thanh Hung</div>
          <p>What I like about this job is that I can take on a wide range of work and feel myself growing. The team is young and energetic, and we help each other when things are hard. Effort and results are properly recognized, so the work is rewarding. It is a great company for people who want to try new things and take responsibility. Let’s grow together and build the future of BIGLIGHT.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>I handle candidate proposals to companies, hiring support and follow-up after joining.</h3>
          <div class="mt"><b>6th year</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>Being thanked by both companies and job seekers is very rewarding. At BIGLIGHT, I can use my experience and also take on new work. It is easy to ask questions, and we grow by working together. This job suits people who enjoy meeting others and acting for them. Let’s gain experience together and support many people taking a new step.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Le The Quang" loading="lazy"></div>
        <div class="tx"><h3>I support the daily lives of Specified Skilled Workers and engineers, and coordinate with companies.</h3>
          <div class="mt"><b>2nd year, new graduate</b><span>Sales</span></div><div class="nm">Le The Quang</div>
          <p>When I see foreign workers working in Japan with peace of mind, I feel the meaning of this job. Senior colleagues taught me carefully, so I could learn the work without worry. There are many young members, and it is a bright workplace where it is easy to share opinions. I recommend it to people who like supporting others or want to grow using Japanese. Let’s learn together and actively take on new things.</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="Previous">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="Next">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">Career path</h2><p>After joining, you grow by taking on a wider role each year: first the basics of recruiting, then becoming the main contact for clients, then new business development and marketing.</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>Year 1</b></div><h3>Learn the basics of recruiting</h3><p>You work on recruiting talent while learning, from scratch, the documents needed for applications and onboarding.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>Year 2</b></div><h3>Become the main contact for clients</h3><p>You study business management and are entrusted with client companies as their main contact.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>Year 3</b></div><h3>New business and marketing</h3><p>You take on developing new clients and marketing.</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>BIGLIGHT in numbers</h2><small>* Community members: total across the social media communities we operate (members may overlap). Workers placed and client companies as of December 2026</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>Community members</span><b>500,000<i>+</i></b></div><div class="rc-in"><span>Workers placed</span><b>600<i>+</i></b></div><div class="rc-in"><span>Client companies</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">Job description</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>Positions</dt><dd class="pos"><span><b>① Corporate sales (B2B)</b><small>Proposing HR services to Japanese companies</small></span><span><b>② Account sales</b><small>Follow-up and relationship building with existing clients</small></span><span><b>③ Foreign staff support</b><small>Supporting the life and work of foreign staff</small></span></dd></div>
    <div><dt>Employment type</dt><dd>Full-time, permanent<br>Contract period: no fixed term</dd></div>
    <div><dt>Probation</dt><dd>3 months (same working conditions during probation)</dd></div>
    <div><dt>Workplace</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (head office)<br>(Scope of change) offices designated by the company<br>(No smoking indoors)</dd></div>
    <div><dt>Scope of change in duties</dt><dd>Duties designated by the company</dd></div>
    <div><dt>Working hours</dt><dd>9:00–18:00 (1-hour break)</dd></div>
    <div><dt>Holidays</dt><dd>Saturdays, Sundays and national holidays (2 days off per week)</dd></div>
    <div><dt>Salary</dt><dd>Monthly 210,000–350,000 JPY (based on experience and ability)<br>Bonus twice a year</dd></div>
    <div><dt>Allowances</dt><dd><ul><li>Housing allowance: 20,000 JPY per month</li><li>Sales allowance: 0–60,000 JPY per month</li><li>Sales staff: company car provided, or the company leases your own car (car allowance)</li><li>Full commuting costs (actual cost)</li><li>Company laptop and mobile phone</li></ul></dd></div>
    <div><dt>Who we are looking for</dt><dd>Any nationality<br>We welcome people from Japan, Vietnam, Indonesia, Nepal, Myanmar and other countries. People who want to use their native language (Indonesian, Nepali, etc.) at work are very welcome.</dd></div>
    <div><dt>Requirements</dt><dd><ul><li>Can use Google Workspace (Docs, Sheets, Forms, etc.)</li><li>Responsible and values teamwork</li><li>Foreign nationals: Japanese JLPT N2 or higher, graduated from a Japanese vocational school or university (or equivalent)</li></ul></dd></div>
    <div><dt>Benefits</dt><dd><ul><li>Social insurance, employment insurance and workers’ accident insurance</li><li>Chances for promotion and career development</li></ul></dd></div>
    <div><dt>How to apply</dt><dd>Please contact us by phone or the contact form.<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">+81-52-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">This is an English translation. The <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">Japanese job description</a> is the official version. Personal information you provide is used only for recruitment, in line with our <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">Privacy Policy (Japanese)</a>.</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">Selection process</h2><p>About 2–4 weeks from application to joining.</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>Apply</h3><p>Contact us by phone or form.</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>Interview</h3><p>1–2 interviews at our Nagoya office or online.</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>Offer</h3><p>We explain the conditions and agree on a start date.</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>Join</h3><p>A senior colleague teaches you the work one-on-one.</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">Recruitment video</h2><p>A 3.5-minute video about what BIGLIGHT does and a day in the life of a route sales representative. (Narration in Japanese.)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="Video introducing the work of BIGLIGHT"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">Apply / contact us</h2>
  <p>Please contact us by phone or the contact form.</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">+81-52-908-7944</a><a class="rc-btn g" href="${L('contact/index.html') + '?t=job'}"><span>Apply / contact us</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- CONTACT ----------
  const contact = () => pg({ title: 'Contact us | BIGLIGHT Co., Ltd.', desc: 'Contact BIGLIGHT about hiring foreign workers in Japan, partnerships with sending organizations, or job opportunities. You can write to us in English or Japanese.', body: `
${pageHead('Contact', 'Contact us')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">Phone</span><a class="telk" href="tel:+81529087944"><b>+81-52-908-7944</b></a><span class="hr">Mon–Fri 9:00–18:00 (Japan time)</span></div>
    You can write to us in English or Japanese. We reply within 3 business days.
    <p class="tel-sub">Foreign workers can also message us on <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> or <a href="https://m.me/biglight0812">Messenger</a>.</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">Inquiry type<small>Required</small></label><select id="cf-type" name="type"><option value="英語サイト：採用の相談（企業）">Hiring foreign workers (for companies)</option><option value="英語サイト：提携（送り出し機関・学校）">Partnership (sending organization / school)</option><option value="英語サイト：求職者・外国人材">Job seeker / foreign worker</option><option value="英語サイト：採用応募（BIGLIGHT）">Applying for a job at BIGLIGHT</option><option value="英語サイト：その他">Other</option></select>
    <label for="cf-co">Company / organization<small class="opt">Optional</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="ABC Co., Ltd."></div>
    <label for="cf-nm">Name<small>Required</small></label><div class="fld" data-err="Please fill in this field"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="Your name" required></div>
    <label for="cf-em">Email<small>Required</small></label><div class="fld" data-err="Please enter a valid email address"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.com" required></div>
    <label for="cf-tel">Phone (with country code)<small>Required</small></label><div class="fld" data-err="Please fill in this field"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 52 000 0000" required></div>
    <label for="cf-msg">Message<small>Required</small></label><div class="fld" data-err="Please fill in this field"><textarea id="cf-msg" name="message" placeholder="What would you like to discuss?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">Send<span class="circ">→</span></button></div>
    <p class="note">We handle your personal information in line with our <a href="${r}privacy/index.html" hreflang="ja">Privacy Policy (Japanese)</a>. An automatic confirmation email is sent in Japanese.</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>Thank you for your message.</b><p>We will reply within 3 business days. If it is urgent, please call +81-52-908-7944.</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'en/index.html': home(),
    'en/about/index.html': about(),
    'en/about/message/index.html': message(),
    'en/about/company/index.html': company(),
    'en/service/index.html': service(),
    'en/service/tokutei-ginou/index.html': tokutei(),
    'en/service/engineer/index.html': engineer(),
    'en/recruit/index.html': recruit(),
    'en/contact/index.html': contact(),
  };
};
