// Trang tiếng Nepal /ne/ (2026-12-06). Dịch từ en.cjs; bố cục + class giữ nguyên như bản Anh/Nhật.
// Sửa câu chữ tiếng Nhật ở build.cjs → nhớ sửa câu tương ứng ở en.cjs, vi.cjs và ne.cjs.
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン (công ty HCM đã huỷ 2026-11-20).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS, isLive } = H;
  const r = '/';
  const L = (p) => '/ne/' + p;           // đường dẫn trang tiếng Nepal
  const pg = (o) => page(Object.assign({ lang: 'ne', root: r }, o));
  const JA = ' <small class="jao">(जापानी भाषामा)</small>';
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
      <div><div class="en">Contact</div><div class="ja-lb">निःशुल्क परामर्श</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">हाम्रा सेवाहरू</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">बारम्बार सोधिने प्रश्नहरू</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="स्मार्टफोनमा ${name}"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="कम्प्युटरमा ${name}"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- HOME ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | जापानमा विदेशी कामदारको भर्ना र सहयोग (नागोया)', desc: 'BIGLIGHT Co., Ltd. नागोयामा रहेको दर्ता भएको सहयोग संस्था तथा इजाजतप्राप्त रोजगार एजेन्सी हो। हामी विशिष्ट सीपयुक्त कामदार (Tokutei Ginou) र इन्जिनियरहरूलाई जापानी कम्पनीसँग परिचय गराउँछौं र भर्नादेखि स्थिर रूपमा बसोबास नगरेसम्म सहयोग गर्छौं।', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>जापानको विकासलाई<br>विश्वभरि<br>अगाडि बढाऔँ।</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="बैठकमा व्यापार योजना साझा गर्दै BIGLIGHT टोली">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">विशिष्ट सीपयुक्त कामदार विशेषज्ञ<span>｜</span>दर्ता भएको सहयोग संस्था</div>
  <p>हामी मानिसको परिचय गराएर मात्र रोकिँदैनौं।<br><span class="mph">भर्नादेखि स्थिर नभएसम्म,</span> <span class="mph">हामी जापानी कम्पनी</span> <span class="mph">र विदेशी कामदारको साथमा रहन्छौं।</span></p>
  <div class="more">${pill('हाम्रो बारेमा', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'ne')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">हामी के गर्छौं</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>भर्ना र सहयोग</small></div><div class="ds">कामदारको अभाव भएका उद्योगहरूका लागि तुरुन्तै काम गर्न सक्ने जनशक्ति। दर्ता भएको सहयोग संस्थाको रूपमा, हामी भर्ना र अन्तर्वार्तादेखि काममा लागेपछिको सहयोगसम्म सबै सम्हाल्छौं।</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>विशेषज्ञ जनशक्तिको परिचय</small></div><div class="ds">“प्रविधि, मानविकी ज्ञान र अन्तर्राष्ट्रिय सेवा” भिसा भएका इन्जिनियर, दोभाषे, व्यापार कर्मचारी र अन्य विशेषज्ञहरू।</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">हाम्रा सेवाहरू हेर्नुहोस् <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">अंकमा BIGLIGHT</div></div></div>
  <div class="kstats"><div><b>500,000<i>+</i></b><span>समुदायका सदस्य</span></div><div><b>600<i>+</i></b><span>परिचय गराइएका कामदार</span></div><div><b>80<i>+</i></b><span>ग्राहक कम्पनी</span></div></div><p class="kstats-note">* समुदायका सदस्य: हामीले सञ्चालन गर्ने सामाजिक सञ्जाल समुदायहरूको कुल सदस्य संख्या (एउटै व्यक्ति धेरै समूहमा हुन सक्छ)। परिचय गराइएका कामदार र ग्राहक कम्पनीको संख्या डिसेम्बर 2026 सम्मको</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">विदेशका पठाउने संस्था<br>र विद्यालयहरूका लागि</h2><div class="txt"><p>हामी विशिष्ट सीपयुक्त कामदार परीक्षाका लागि उम्मेदवार तयार गर्ने पठाउने संस्था (म्यानपावर कम्पनी), जापानी भाषा विद्यालय र तालिम केन्द्रहरूसँग सहकार्य गर्छौं। हामी उम्मेदवारलाई जापानी कम्पनीसँग परिचय गराउँछौं, रोजगारदातासँग मिलेर भिसा प्रक्रिया सम्हाल्छौं र जापान आइपुगेपछि प्रत्येक कामदारलाई सहयोग गर्छौं।</p><div style="margin-top:32px">${pill('साझेदारीबारे कुरा गर्नुहोस्', L('contact/index.html') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">BIGLIGHT मा रोजगारी</div></div>
    <div class="lead"><b>हामीसँगै जापान र विश्वलाई जोडौं।</b>“Powering Japan’s Growth, Globally.” भन्ने हाम्रो लक्ष्यअन्तर्गत, भियतनाम, इन्डोनेसिया, म्यानमार, नेपाल र अन्य धेरै देशका मानिसहरू तथा उनीहरूलाई रोजगारी दिने कम्पनीहरूलाई सहयोग गर्न चाहने सहकर्मीहरू हामी खोजिरहेका छौं। जुनसुकै राष्ट्रियताका मानिसलाई स्वागत छ।<div style="margin-top:40px">${pill('खुला पदहरू हेर्नुहोस्', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">जापानको विकासलाई विश्वभरि<br>अगाडि बढाऔँ।</div></div>
</section>
${contactBox()}
` });

  // ---------- ABOUT ----------
  const about = () => pg({ title: 'हाम्रो बारेमा: लक्ष्य, दृष्टि र मूल्यहरू | BIGLIGHT Co., Ltd.', desc: 'हाम्रो लक्ष्य “Powering Japan’s Growth, Globally.” हो। नागोयाबाट BIGLIGHT ले विदेशी जनशक्ति र जापानी कम्पनीलाई जोड्छ। हाम्रो लक्ष्य, दृष्टि र हामीले साझा गर्ने पाँच मूल्य F.I.R.S.T. पढ्नुहोस्।', body: `
${pageHead('We are', 'हाम्रो बारेमा', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">जापानको विकासलाई विश्वभरि अगाडि बढाऔँ।</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="निशानाको बीचमा लागेको तीरको चित्र"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>कामदारको अभाव झेलिरहेका जापानी कम्पनीहरू,<br>र जापानमा काम गर्न चाहने विदेशका मानिसहरू।<br>उनीहरूबीच भाषा, प्रणाली र दैनिक जीवनका अवरोधहरू छन्।<br>हामी ती अवरोधहरू एक-एक गरी हटाउँछौं।</p>
    <p>हाम्रो काम परिचय गराएर मात्र सकिँदैन।<br>भिसा प्रक्रिया र आवासदेखि कार्यस्थलमा स्थिर हुनेसम्म,<br>हामी राष्ट्रियताभन्दा माथि उठेर मानिस र कम्पनीले<br>एकअर्कालाई विश्वास गर्ने समाज निर्माण गर्दैछौं —<br>नागोया र तोकाई क्षेत्रबाट सम्पूर्ण जापानसम्म।</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>तोकाई क्षेत्रमा विदेशी जनशक्तिको<br>सबैभन्दा भरपर्दो पुल बन्ने।</h2>
      <div class="txt" style="margin-top:40px"><p>तोकाईबाट सम्पूर्ण जापान, र विश्वसम्म।<br>हामी विश्वास र प्रगतिका पुलहरू निर्माण गरिरहनेछौं।</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="गन्तव्यतर्फ हेरिरहेका दुई जना मानिसको चित्र"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>हिचकिचाहट नगरी,<br>अहिले नै काम गरौं।</h2><p>हिचकिचाउनमा बित्ने समयलाई हामी नतिजामा बदल्छौं।<br>सोधपुछको जवाफ, प्रक्रियाहरू — हामी पहिले कदम चाल्छौं।<br>गतिले कम्पनी र कामदारको विश्वास जित्छ।</p><div class="k"><b>F</b>FAST</div></div><div class="vslide"><h2>सारलाई बुझौं,<br>र त्यसमै ध्यान दिऔं।</h2><p>अनावश्यक कुरा हामी छोड्छौं।<br>कम्पनीको वास्तविक समस्या र कामदारको वास्तविक चाहना पत्ता लगाएर,<br>हामी आफ्नो शक्ति त्यहीँ लगाउँछौं।</p><div class="k"><b>I</b>INSIGHT</div></div><div class="vslide"><h2>अन्त्यसम्म<br>पूरा गरौं।</h2><p>हामी परिचय गराएर मात्र रोकिँदैनौं।<br>काममा लागेपछिको जीवन, स्थिर हुने कुरा — हामी अन्त्यसम्म जिम्मेवारी लिन्छौं।<br>यो दर्ता भएको सहयोग संस्थाको रूपमा हाम्रो प्रतिबद्धता हो।</p><div class="k"><b>R</b>RESPONSIBILITY</div></div><div class="vslide"><h2>डर नमानी<br>चुनौती स्वीकारौं।</h2><p>नयाँ प्रणाली। नयाँ उद्योग।<br>युवा कम्पनीको रूपमा, हामी परिवर्तनलाई अँगाल्छौं र नयाँ बाटो खोल्छौं।</p><div class="k"><b>S</b>SPIRIT</div></div><div class="vslide"><h2>कृतज्ञता<br>कामबाट देखाऔं।</h2><p>हामी कुनै पनि कुरालाई स्वाभाविक ठान्दैनौं।<br>कम्पनी, कामदार र साझेदारहरूको गुन हामी शब्दले होइन, कामले तिर्छौं।</p><div class="k"><b>T</b>THANKFUL</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'प्रमुख कार्यकारी अधिकृतको सन्देश | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT का प्रमुख कार्यकारी अधिकृत Nguyen Thanh Tung को सन्देश। भियतनाममा जन्मनुभएका उहाँले पहिलो परामर्शदेखि स्थिर नहुन्जेलसम्म विदेशी कामदार र जापानी कम्पनीबीच पुल बन्न BIGLIGHT स्थापना गर्नुभयो।', body: `
${pageHead('We are', 'प्रमुख कार्यकारी अधिकृतको सन्देश', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="प्रमुख कार्यकारी अधिकृत Nguyen Thanh Tung"></div>
    <div class="msg-body">
      <p>BIGLIGHT Co., Ltd. को वेबसाइट हेर्नुभएकोमा हार्दिक धन्यवाद।</p>
      <p>म भियतनाममा जन्मिएँ। जापानमा बस्दै र काम गर्दै गर्दा, मैले धेरै विदेशी कामदार र कम्पनीहरूले भोग्ने चुनौतीहरू देखेको छु।</p>
      <p>विदेशी कामदारमा जापानमा काम गर्ने बलियो चाहना भए पनि, भाषा, दैनिक जीवन र कामबारे उनीहरूमा अनिश्चितता हुन्छ। त्यस्तै, धेरै जापानी कम्पनीहरू कामदारको अभाव झेलिरहे पनि कोसँग सल्लाह लिने थाहा पाउँदैनन्, र भर्नापछिको सहयोगबारे चिन्तित हुन्छन्।</p>
      <p>यी दुईबीच पुल बन्नका लागि मैले BIGLIGHT स्थापना गरें।</p>
      <p>हामी मानिसको परिचय गराएर मात्र रोकिँदैनौं। भर्नाअघिको परामर्शदेखि काममा लागेपछिको जीवन सहयोग र कार्यस्थलमा स्थिर हुनेसम्म, हामी हरेक व्यक्ति र हरेक कम्पनीलाई गम्भीरतापूर्वक लिन्छौं।</p>
      <p>हामी अझै युवा कम्पनी हौं, तर ग्राहकप्रतिको कृतज्ञता कहिल्यै बिर्सने छैनौं। हामी छिटो, इमानदारीपूर्वक र जिम्मेवारीका साथ काम गर्छौं, र तपाईंले विश्वास गर्न सक्ने साझेदार बनिरहन चाहन्छौं।</p>
      <p>कम्पनी र विदेशी कामदारहरूको भविष्यमा योगदान दिन हामी निरन्तर प्रयास गरिरहनेछौं।</p>
      <p>BIGLIGHT Co., Ltd. प्रति तपाईंको निरन्तर साथ र सहयोगका लागि धन्यवाद।</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">प्रमुख कार्यकारी अधिकृत　Nguyen Thanh Tung<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'कम्पनी परिचय | BIGLIGHT Co., Ltd. (नागोया, जापान)', desc: 'किता-कु, नागोयामा रहेको BIGLIGHT Co., Ltd. को कम्पनी परिचय र इतिहास। इजाजतप्राप्त रोजगार एजेन्सी (23-ユ-302414) र विशिष्ट सीपयुक्त कामदारका लागि दर्ता भएको सहयोग संस्था (21登-006596)।', body: `
${pageHead('We are', 'कम्पनी परिचय', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>कम्पनीको नाम</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>प्रमुख कार्यकारी अधिकृत</dt><dd>Nguyen Thanh Tung</dd></div>
    <div><dt>ठेगाना</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</dd></div>
    <div><dt>फोन</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (Fax +81-52-908-7267)</dd></div>
    <div><dt>इमेल</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">सम्पर्क फारम</a><small class="bmail-n">कृपया बिक्री वा विज्ञापन सम्बन्धी सन्देश नपठाउनुहोस्।</small></dd></div>
    <div><dt>स्थापना</dt><dd>अगस्ट 12, 2021</dd></div>
    <div><dt>पुँजी</dt><dd>5,000,000 येन</dd></div>
    <div><dt>व्यवसाय</dt><dd>विशिष्ट सीपयुक्त कामदारलाई सहयोग<br>उच्च सीपयुक्त विदेशी विशेषज्ञको परिचय<br>सहयोग एपहरू (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>इजाजतपत्र</dt><dd>शुल्क लिने रोजगार परिचय व्यवसाय इजाजतपत्र नं. 23-ユ-302414<br>दर्ता भएको सहयोग संस्था नं. 21登-006596</dd></div>
    <div><dt>बैंक</dt><dd>Sumitomo Mitsui Banking Corporation<br>The Aichi Bank<br>The Chunichi Shinkin Bank</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>कम्पनी स्थापना (निशि-कु, नागोया)</dd></div>
    <div><dt>2021.12</dt><dd>रोजगार परिचय इजाजतपत्र र दर्ता भएको सहयोग संस्थाको दर्ता प्राप्त; व्यवसाय सुरु</dd></div>
    <div><dt>2023.12</dt><dd>कार्यालय किता-कु, नागोयामा सारियो</dd></div>
    <div><dt>2026.3</dt><dd>कान्तो क्षेत्रमा शाखा कार्यालय खोलियो</dd></div>
    <div><dt>2026.9</dt><dd>BIGLIGHT Portal / Academy / JOB एपहरू सार्वजनिक (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>“Aichi SDGs Partner” को रूपमा दर्ता (आइची प्रिफेक्चरको SDGs दर्ता प्रणाली)</dd></div>
  </dl>
</div></section>
` });

  // ---------- SERVICE ----------
  const FIELD_NE = {
    kogyo: ['औद्योगिक उत्पादन', 'धातु मेसिनिङ, विद्युतीय तथा इलेक्ट्रोनिक एसेम्बली, धातुको सतह प्रशोधन र अन्य कारखानाका काम।', ''],
    kensetsu: ['निर्माण', 'सिभिल इन्जिनियरिङ, भवन निर्माण र पूर्वाधार/उपयोगिता सम्बन्धी काम। JAC सदस्यता, स्वीकृति योजना र भिसा प्रक्रिया हामी सम्हाल्छौं।', ''],
    inshoku: ['खाद्य उत्पादन', 'विशिष्ट सीपयुक्त कामदारको सबैभन्दा ठूलो क्षेत्र: तयारी खाना, पाउरोटी, पेय पदार्थ र 24 घण्टा चल्ने अन्य खाद्य कारखानाहरू।', ''],
    gaishoku: ['खाद्य सेवा (रेस्टुरेन्ट)', 'रेस्टुरेन्ट र खाद्य सेवा। सीमा पुगेकाले 13 अप्रिल 2026 देखि विदेशबाट नयाँ भर्ना धेरैजसो रोकिएको छ; जापानभित्रै जागिर परिवर्तन र प्राविधिक प्रशिक्षार्थीबाट सर्ने बाटो भने अझै खुला छ।', ''],
    unso: ['सवारी यातायात', 'ट्रक चालक (मुख्य), साथै ट्याक्सी र बस। 2024 मा कार्यक्रममा थपिएको; जापानी ड्राइभिङ लाइसेन्समा रूपान्तरण पनि समावेश।', '2024 मा थपिएको'],
    soko: ['गोदाम व्यवस्थापन', 'सामान प्राप्ति, भण्डारण र पिकिङ जस्ता लजिस्टिक गोदामका काम। जनवरी 2026 मा थपिएको; आर्थिक वर्ष 2027 देखि भर्ना सुरु हुने अपेक्षा।', '2026 मा थपिएको'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_NE[f.slug][0]}"></div><div class="nm"><span>${FIELD_NE[f.slug][0]}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_NE[f.slug][0]}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_NE[f.slug][2]}</small></span><b>${FIELD_NE[f.slug][0]}<small>${f.ja}${JA}</small></b><p>${FIELD_NE[f.slug][1]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${FIELD_NE[f.slug][0]}</dt><dd>${FIELD_NE[f.slug][1]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'हाम्रा सेवाहरू: विशिष्ट सीपयुक्त कामदार र इन्जिनियरको परिचय | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT ले जापानी कम्पनीहरूका लागि विशिष्ट सीपयुक्त कामदार (Tokutei Ginou) को भर्ना र सहयोग गर्छ र इन्जिनियर / विशेषज्ञको परिचय गराउँछ, भर्ना सफल भएपछि मात्र शुल्क लिन्छ। मुख्य क्षेत्र: औद्योगिक उत्पादन, निर्माण, खाद्य उत्पादन, खाद्य सेवा, यातायात र गोदाम।', body: `
${pageHead('Service', 'हाम्रा सेवाहरू', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">भर्नादेखि स्थिर हुनेसम्म, एकै ठाउँबाट।<br>भर्ना सफल भएपछि मात्र शुल्क।</p>
  <p class="lead16">नागोयामा रहेको दर्ता भएको सहयोग संस्थाको रूपमा, BIGLIGHT ले विशिष्ट सीपयुक्त कामदार र इन्जिनियर / विशेषज्ञहरूको परिचय गराउँछ, र काममा लागेपछि पनि सहयोग गर्छ — सबै काम हाम्रो आफ्नै टोलीले सम्हाल्छ।</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>भर्ना र सहयोग</small></h2>
      <p class="ds">कामदारको अभाव भएका 19 क्षेत्रका लागि तुरुन्तै काम गर्न सक्ने विदेशी जनशक्ति। भर्ना, अन्तर्वार्ता, भिसा प्रक्रिया र दर्ता भएको सहयोग संस्थाको रूपमा सबै अनिवार्य सहयोग हामी सम्हाल्छौं।</p>
      <div class="acts"><div>थप जानकारी${pill('विशिष्ट सीपयुक्त कामदार', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="निर्माण स्थलमा विशिष्ट सीपयुक्त कामदारहरू">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>विशेषज्ञ जनशक्तिको परिचय</small></h2>
      <p class="ds">हामी इन्जिनियर, दोभाषे, व्यापार कर्मचारी र अन्य विशेषज्ञहरूको परिचय गराउँछौं। अनुभव, जापानी भाषाको क्षमता र विशेषज्ञताका आधारमा उपयुक्त व्यक्ति प्रस्ताव गर्छौं।</p>
      <div class="acts"><div>थप जानकारी${pill('इन्जिनियर / विशेषज्ञ', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="CAD मा डिजाइन कोर्दै इन्जिनियर">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">हाम्रा चार मुख्य क्षेत्र,<br>साथै यातायात र गोदाम</h2><div class="txt"><p>औद्योगिक उत्पादन, निर्माण, खाद्य उत्पादन र खाद्य सेवामा हामी सबैभन्दा बलियो छौं। ट्रक चालक र लजिस्टिक गोदामका कर्मचारीको सहयोग पनि सुरु गरेका छौं। अन्य क्षेत्रबारे पनि सोध्नुहोस्। क्षेत्रगत विस्तृत पृष्ठहरू जापानी भाषामा छन्।</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">परामर्शदेखि स्थिर हुनेसम्म,<br>पाँच चरण।</h2><div class="txt"><p>भर्ना गर्ने संख्या, कामको प्रकार वा समय निश्चित नभए पनि परामर्श निःशुल्क छ।</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>परामर्श</h3><p>तपाईंको आवश्यकता र चुनौतीहरू निःशुल्क सुन्छौं।</p></div>
    <div><b>STEP 02</b><h3>प्रस्ताव</h3><p>भर्ना योजना र समयतालिका प्रस्ताव गर्छौं।</p></div>
    <div><b>STEP 03</b><h3>मिलान</h3><p>उपयुक्त उम्मेदवारको परिचय गराई अन्तर्वार्ता मिलाउँछौं।</p></div>
    <div><b>STEP 04</b><h3>काममा प्रवेश</h3><p>बसोबासको हैसियत र भिसा प्रक्रिया एकै ठाउँबाट सम्हाल्छौं।</p></div>
    <div><b>STEP 05</b><h3>स्थिरता</h3><p>दीर्घकालीन स्थिरताका लागि काममा लागेपछिको जीवन र कामको निरन्तर फलोअप गर्छौं।</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_NE = ['जापान आउनुअघिको मार्गदर्शन', 'एयरपोर्टमा लिन जाने र पुर्‍याउने', 'आवास र दैनिक जीवनका लागि आवश्यक सम्झौतामा सहयोग', 'जापानको जीवनबारे अभिमुखीकरण', 'सरकारी प्रक्रियामा साथमा जाने', 'जापानी भाषा सिक्ने अवसर', 'परामर्श र गुनासोको सुनुवाइ', 'जापानी मानिसहरूसँग अन्तरक्रियाको प्रवर्द्धन', 'जागिर परिवर्तनमा सहयोग (जस्तै कामबाट निकालिएमा)', 'नियमित अन्तर्वार्ता र सरकारी निकायमा प्रतिवेदन'];
  const FAQ_TG_NE = [
    ['प्राविधिक प्रशिक्षार्थी तालिम र विशिष्ट सीपयुक्त कामदारमा के फरक छ?', '<p>प्राविधिक प्रशिक्षार्थी तालिम (技能実習) विदेशी नागरिकले जापानमा सीप र ज्ञान सिक्ने कार्यक्रम हो। विशिष्ट सीपयुक्त कामदार (特定技能) भने कामदारको अभाव भएका क्षेत्रमा तुरुन्तै काम गर्न सक्ने विदेशी जनशक्ति स्वीकार गर्ने बसोबासको हैसियत हो।</p><p>नयाँ कार्यक्रम “सीप विकास रोजगार” (育成就労) ले प्राविधिक प्रशिक्षार्थी तालिमलाई प्रतिस्थापन गर्छ, र कामदारहरू विशिष्ट सीपयुक्त कामदारमा अघि बढ्न सक्छन्।</p><div class="fpath"><span>育成就労 (बढीमा 3 वर्ष)</span><i>→</i><span>SSW (i) (बढीमा 5 वर्ष)</span><i>→</i><span class="hl">SSW (ii) (नवीकरणको सीमा छैन)</span></div><p>विशिष्ट सीपयुक्त कामदार (ii) मा दीर्घकालीन काम सम्भव छ र श्रीमान्/श्रीमती तथा छोराछोरी पनि साथमा बस्न सक्छन्।</p>'],
    ['विशिष्ट सीपयुक्त कामदार भर्ना गर्न कति समय लाग्छ?', 'जापानमै बसिरहेका उम्मेदवारका लागि सामान्यतया 1–3 महिना, र विदेशबाट भर्ना गर्दा करिब 3–6 महिना लाग्छ। यो काम र उम्मेदवारको बसोबासको हैसियतमा निर्भर गर्छ।'],
    ['उनीहरूको जापानी भाषा कस्तो हुन्छ?', 'विशिष्ट सीपयुक्त कामदारहरूले जापानी भाषा परीक्षा र सीप परीक्षा उत्तीर्ण गरेका हुन्छन्, र दैनिक कामका लागि आवश्यक कुराकानी गर्न सक्छन्।'],
    ['कुन उद्योगहरूले भर्ना गर्न सक्छन्?', 'कार्यक्रमअन्तर्गत अनुमति प्राप्त 19 क्षेत्र, जसमा औद्योगिक उत्पादन, निर्माण, खाद्य उत्पादन, खाद्य सेवा, यातायात (चालक) र लजिस्टिक गोदाम पर्छन्।'],
    ['उनीहरूले कति वर्ष काम गर्न सक्छन्?', 'विशिष्ट सीपयुक्त कामदार (i) मा जम्मा बढीमा 5 वर्ष काम गर्न पाइन्छ। सर्त पूरा गर्नेहरू विशिष्ट सीपयुक्त कामदार (ii) मा जान सक्छन्, जसमा नवीकरणको कुनै सीमा छैन।'],
    ['भर्नापछि सहयोग अनिवार्य हो?', 'हो। विशिष्ट सीपयुक्त कामदार स्वीकार गर्ने कम्पनीहरूलाई सहयोग गर्ने कानुनी दायित्व हुन्छ। BIGLIGHT ले जीवन सहयोग गर्छ र प्रक्रियाहरू सम्हाल्छ।'],
    ['विदेशबाट सिधै भर्ना गर्न सकिन्छ?', 'सकिन्छ। अन्तर्वार्तादेखि जापान प्रवेश प्रक्रियासम्म हामी सबै कुरामा सहयोग गर्छौं।'],
    ['पहिले सल्लाह मात्र लिन सकिन्छ?', 'अवश्य। कामदारको अभाव वा भर्ना योजनाबारे कुरा मात्र गर्न चाहनुहुन्छ भने पनि निर्धक्क सम्पर्क गर्नुहोस्।'],
  ];
  const tokutei = () => pg({ title: 'विशिष्ट सीपयुक्त कामदारको भर्ना र सहयोग | BIGLIGHT Co., Ltd. (नागोया)', desc: 'विशिष्ट सीपयुक्त कामदार (Tokutei Ginou, 特定技能) भनेको के हो? प्रकार (i) र (ii), प्राविधिक प्रशिक्षार्थी तालिम र नयाँ 育成就労 कार्यक्रमसँग तुलना, र दर्ता भएको सहयोग संस्थाको रूपमा BIGLIGHT ले सम्हाल्ने 10 अनिवार्य सहयोगहरू।', body: `
${pageHead('Specified Skilled Worker', 'विशिष्ट सीपयुक्त कामदार', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'काम गरिरहेका विशिष्ट सीपयुक्त कामदारहरू')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">कर्मचारी अभाव भएका कार्यस्थलका लागि<br>तुरुन्तै काम गर्न सक्ने विदेशी जनशक्ति।</p>
  <p class="lead16">विशिष्ट सीपयुक्त कामदार (Tokutei Ginou, 特定技能) कामदारको गम्भीर अभाव भएका 19 क्षेत्रमा निश्चित स्तरको सीप र जापानी भाषा भएका विदेशी कामदारका लागि बसोबासको हैसियत हो। उम्मेदवारको परिचयदेखि भिसा प्रक्रिया र काममा लागेपछिको सहयोगसम्म BIGLIGHT ले सबै सम्हाल्छ।</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">विशिष्ट सीपयुक्त कामदार भनेको के हो?</h2><div class="txt"><p>कामदारको अभाव भएका क्षेत्रमा तुरुन्तै काम गर्न सक्ने विदेशी कामदारका लागि अप्रिल 2019 मा सुरु भएको बसोबासको हैसियत।</p></div></div>
  <ul class="sysck">
    <li>कामदारको गम्भीर अभाव भएका <b>19 क्षेत्र</b>मा काम गर्ने बसोबासको हैसियत (हेरचाह सेवा, निर्माण, औद्योगिक उत्पादन, खाद्य उत्पादन, खाद्य सेवा, यातायात र अन्य)</li>
    <li><b>विशिष्ट सीपयुक्त कामदार (i)</b>: सीप परीक्षा र जापानी भाषा परीक्षा उत्तीर्ण। जम्मा बढीमा 5 वर्ष</li>
    <li><b>विशिष्ट सीपयुक्त कामदार (ii)</b>: उच्च सीप भएका कामदार। नवीकरणको सीमा छैन; सर्त पूरा भए परिवार पनि साथमा बस्न सक्छ</li>
    <li>प्राविधिक प्रशिक्षार्थी तालिम (ii) राम्रोसँग पूरा गरेकाहरू परीक्षाबिना सर्न सक्छन्; स्वदेश फर्किसकेका पूर्व प्रशिक्षार्थीलाई पनि फेरि बोलाउन सकिन्छ</li>
    <li>अप्रिल 2027 देखि “सीप विकास रोजगार” (育成就労) ले प्राविधिक प्रशिक्षार्थी तालिमलाई प्रतिस्थापन गर्छ; यसलाई पूरा गर्नेहरू पनि विशिष्ट सीपयुक्त कामदारमा जान सक्छन्</li>
    <li>रोजगारदातासँग 10 वटा अनिवार्य सहयोग दायित्व हुन्छन्, जुन पूर्ण रूपमा दर्ता भएको सहयोग संस्था (BIGLIGHT) लाई सुम्पन सकिन्छ</li>
  </ul>
  <h3 class="ctitle">कार्यक्रमहरूको तुलना</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>प्राविधिक प्रशिक्षार्थी तालिम</th><th>育成就労 (नयाँ)</th><th class="hl">SSW (i)</th><th class="hl2">SSW (ii)</th></tr></thead>
    <tbody>
      <tr><th>उद्देश्य</th><td>सीप हस्तान्तरणमार्फत अन्तर्राष्ट्रिय योगदान</td><td>SSW (i) स्तरको जनशक्ति विकास र सुनिश्चितता</td><td class="hl">कर्मचारी अभाव भएका क्षेत्रका लागि तुरुन्तै काम गर्न सक्ने जनशक्ति</td><td class="hl2">उच्च सीपयुक्त जनशक्तिको दीर्घकालीन स्थिरता</td></tr>
      <tr><th>सुरु</th><td>1993<br><small>2027 देखि 育成就労 मा सर्दै</small></td><td>अप्रिल 2027</td><td class="hl">अप्रिल 2019</td><td class="hl2">अप्रिल 2019<br><small>2023 मा क्षेत्र विस्तार</small></td></tr>
      <tr><th>बसाइ अवधि</th><td>बढीमा 5 वर्ष</td><td>सिद्धान्ततः 3 वर्ष</td><td class="hl">जम्मा 5 वर्ष</td><td class="hl2">नवीकरणको सीमा छैन</td></tr>
      <tr><th>प्रवेशमा परीक्षा</th><td>छैन<br><small>हेरचाह सेवामा मात्र जापानी भाषा आवश्यक</small></td><td>छैन<br><small>केही क्षेत्रमा जापानी भाषा आवश्यक</small></td><td class="hl">सीप परीक्षा र जापानी भाषा परीक्षा<br><small>प्राविधिक प्रशिक्षार्थी तालिम (ii) पछि छुट</small></td><td class="hl2">क्षेत्रको (ii) परीक्षा र कार्य अनुभव</td></tr>
      <tr><th>जागिर परिवर्तन</th><td>सिद्धान्ततः अनुमति छैन</td><td>निश्चित सर्तमा सम्भव</td><td class="hl">एउटै कामको वर्गभित्र सम्भव</td><td class="hl2">एउटै कामको वर्गभित्र सम्भव</td></tr>
      <tr><th>परिवार</th><td>अनुमति छैन</td><td>अनुमति छैन</td><td class="hl">सिद्धान्ततः अनुमति छैन</td><td class="hl2">अनुमति छ<br><small>श्रीमान्/श्रीमती र छोराछोरी</small></td></tr>
      <tr><th>सहयोग प्रदायक</th><td>सुपरिवेक्षण संस्था</td><td>सुपरिवेक्षण सहयोग संस्था</td><td class="hl">दर्ता भएको सहयोग संस्था</td><td class="hl2">सहयोग दायित्व छैन</td></tr>
    </tbody>
  </table></div>
  <p class="src">स्रोत: जापानको अध्यागमन सेवा एजेन्सीको “विदेशी कामदारसम्बन्धी प्रणालीहरूको सिंहावलोकन” मा आधारित। नियमहरू परिवर्तन हुन सक्छन्; कृपया एजेन्सीको पछिल्लो प्रकाशन हेर्नुहोस्।</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">दर्ता भएको सहयोग संस्थाको रूपमा<br>सबै अनिवार्य सहयोग हामी सम्हाल्छौं।</h2><div class="txt"><p>कानुनले तोकेका 10 सहयोगहरू, कामदारको मातृभाषा (भियतनामी, इन्डोनेसियाली, म्यानमार, नेपाली) मा।</p></div></div>
  <div class="sup10">
    ${SUP10_NE.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">हाम्रा आफ्नै भर्ना माध्यमहरू</h2><div class="txt"><p>भियतनाम र इन्डोनेसियाका मानिसहरूका लागि हामी मातृभाषामा वेबसाइट र निःशुल्क सेमिनार सञ्चालन गर्छौं, र विशिष्ट सीपयुक्त कामदार (ii) को लक्ष्य राख्ने कामदारहरूसँग सिधै जोडिन्छौं।</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_NE)}
${contactBox()}
` });

  const FAQ_EN_NE = [
    ['इन्जिनियर / विशेषज्ञ र विशिष्ट सीपयुक्त कामदारमा के फरक छ?', '“प्रविधि, मानविकी ज्ञान र अन्तर्राष्ट्रिय सेवा” भिसा विश्वविद्यालयका स्नातक र विशेष ज्ञान भएका मानिसहरूका लागि हो। उनीहरू साधारण काम होइन, आफ्नो विशेषज्ञता वा भाषा सीप प्रयोग गर्ने व्यावसायिक भूमिकामा काम गर्छन्। परिवार पनि साथमा बस्न सक्छ, र भविष्यका प्रबन्धकको रूपमा भर्ना गर्न सकिन्छ।'],
    ['उनीहरूले कस्ता काम गर्न सक्छन्?', 'IT (सिस्टम इन्जिनियर, प्रोग्रामर), उत्पादन र इन्जिनियरिङ (मेसिन डिजाइन, उत्पादन इन्जिनियरिङ, गुणस्तर नियन्त्रण), व्यवसाय (व्यापार, विदेशी बिक्री) र भाषा (दोभाषे, अनुवाद) सम्बन्धी व्यावसायिक काम।'],
    ['उनीहरूको जापानी भाषा कस्तो हुन्छ?', 'मुख्यतया JLPT N2 वा सोभन्दा माथि। व्यावसायिक कुराकानी र कम्पनीभित्रको सञ्चार गर्न सक्ने व्यक्तिहरूको हामी परिचय गराउँछौं।'],
    ['डिग्री आवश्यक हुन्छ?', 'सिद्धान्ततः विश्वविद्यालयको डिग्री आवश्यक हुन्छ। जापानी व्यावसायिक विद्यालयका स्नातकहरूको पनि हामी परिचय गराउँछौं। पढेको विषय र कामबीचको सम्बन्ध जाँच गरिन्छ, त्यसैले भर्नाअघि कामको विवरण स्पष्ट पार्न हामी सहयोग गर्छौं।'],
    ['शुल्क कहिले लाग्छ?', 'हामी सफलतामा आधारित शुल्क प्रणालीमा काम गर्छौं। भर्ना नभएसम्म कुनै खर्च लाग्दैन।'],
  ];
  const engineer = () => pg({ title: 'इन्जिनियर / विशेषज्ञ (技人国) को परिचय | BIGLIGHT Co., Ltd.', desc: '“प्रविधि, मानविकी ज्ञान र अन्तर्राष्ट्रिय सेवा” भिसा (技人国) का सर्तहरू, बसाइ अवधि र विशिष्ट सीपयुक्त कामदारसँगको फरक। BIGLIGHT ले सफलतामा आधारित शुल्कमा इन्जिनियर, डिजाइनर, दोभाषे र व्यापार कर्मचारीको परिचय गराउँछ।', body: `
${pageHead('Engineer', 'इन्जिनियर / विशेषज्ञ', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'CAD मा डिजाइन कोर्दै इन्जिनियर')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">विशेषज्ञता र अन्तर्राष्ट्रिय सोच<br>भएका पेशेवरहरू।</p>
  <p class="lead16">“प्रविधि, मानविकी ज्ञान र अन्तर्राष्ट्रिय सेवा” (技術・人文知識・国際業務, 技人国 भनेर चिनिने) विश्वविद्यालय वा व्यावसायिक विद्यालयमा सिकेको ज्ञान र भाषा सीप प्रयोग गर्ने कार्य भिसा हो। यो भिसा भएकाहरू साधारण काम होइन, व्यावसायिक भूमिकामा काम गर्छन्।</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">इन्जिनियर / विशेषज्ञ<br>भिसा भनेको के हो?</h2><div class="txt"><p>जापानमा विदेशी नागरिकले सबैभन्दा धेरै प्रयोग गर्ने कार्य भिसा, विशेष ज्ञान वा भाषा सीप प्रयोग गर्ने पेशेवरहरूका लागि।</p></div></div>
  <div class="vcat">
    <div><b>प्रविधि</b><small>技術</small><p>विज्ञान र इन्जिनियरिङ जस्ता प्राकृतिक विज्ञानको ज्ञान चाहिने काम</p><span>उदाहरण: सिस्टम इन्जिनियर, मेसिन डिजाइन, CAD, उत्पादन इन्जिनियरिङ</span></div>
    <div><b>मानविकी ज्ञान</b><small>人文知識</small><p>कानुन, अर्थशास्त्र, समाजशास्त्र र अन्य मानविकीको ज्ञान चाहिने काम</p><span>उदाहरण: लेखा, बिक्री योजना, मार्केटिङ, सामान्य प्रशासन</span></div>
    <div><b>अन्तर्राष्ट्रिय सेवा</b><small>国際業務</small><p>विदेशी संस्कृतिमा आधारित सोच वा संवेदनशीलता चाहिने काम</p><span>उदाहरण: दोभाषे, अनुवाद, विदेशी व्यापार, भाषा शिक्षण, डिजाइन</span></div>
  </div>
  <ul class="sysck">
    <li><b>शिक्षा / अनुभव</b>: सम्बन्धित विषयमा विश्वविद्यालय (जुनियर कलेजसहित) वा जापानी व्यावसायिक विद्यालयबाट स्नातक। डिग्री नभए 10 वर्षभन्दा बढी कार्य अनुभव (अन्तर्राष्ट्रिय सेवाका लागि 3 वर्षभन्दा बढी)</li>
    <li><b>बसाइ अवधि</b>: 5 वर्ष, 3 वर्ष, 1 वर्ष वा 3 महिना। नवीकरणको सीमा छैन</li>
    <li><b>परिवार</b>: श्रीमान्/श्रीमती र छोराछोरी “आश्रित” (家族滞在) भिसामा साथमा बस्न सक्छन्</li>
    <li><b>तलब</b>: उही कामका लागि जापानी व्यक्तिले पाउने तलबभन्दा कम नहुने</li>
    <li><b>ध्यान दिनुहोस्</b>: विशेष ज्ञान नचाहिने साधारण काम मात्र (जस्तै कारखानाको लाइनको काम) गर्न पाइँदैन</li>
  </ul>
  <h3 class="ctitle">विशिष्ट सीपयुक्त कामदारसँगको फरक</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">इन्जिनियर / विशेषज्ञ</th><th>विशिष्ट सीपयुक्त कामदार (i)</th></tr></thead>
    <tbody>
      <tr><th>शिक्षा</th><td class="hl">सिद्धान्ततः विश्वविद्यालय वा व्यावसायिक विद्यालय</td><td>आवश्यक छैन (सीप र जापानी भाषा परीक्षा उत्तीर्ण)</td></tr>
      <tr><th>काम</th><td class="hl">व्यावसायिक (कार्यालयको काम)</td><td>मुख्यतया कार्यस्थलको काम</td></tr>
      <tr><th>बसाइ अवधि</th><td class="hl">नवीकरणको सीमा छैन</td><td>जम्मा 5 वर्ष ((ii) मा सीमा छैन)</td></tr>
      <tr><th>परिवार</th><td class="hl">अनुमति छ</td><td>सिद्धान्ततः अनुमति छैन</td></tr>
      <tr><th>सहयोग दायित्व</th><td class="hl">छैन</td><td>छ (10 वटा)</td></tr>
      <tr><th>करियर</th><td class="hl">प्रबन्धक र नेतृत्वमा विकास हुन सक्छ</td><td>कार्यस्थलका मुख्य सदस्य</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">मुख्य कामका प्रकार</h2><div class="txt"><p>उपयुक्त व्यक्ति प्रस्ताव गर्न हामी अनुभव, जापानी भाषाको क्षमता र विशेषज्ञताको मूल्यांकन गर्छौं।</p></div></div>
  <div class="jobs4">
    <div><h3>IT / प्रणाली<small>IT</small></h3><p>सिस्टम इन्जिनियर / प्रोग्रामर / इन्फ्रास्ट्रक्चर इन्जिनियर / वेब इन्जिनियर</p></div>
    <div><h3>उत्पादन / इन्जिनियरिङ<small>Engineering</small></h3><p>मेसिन डिजाइन / CAD अपरेटर / उत्पादन इन्जिनियरिङ / गुणस्तर नियन्त्रण / मर्मत सम्भार</p></div>
    <div><h3>कार्यालय / बिक्री<small>Business</small></h3><p>व्यापार प्रशासन / विदेशी बिक्री / बिक्री योजना / लेखा र सामान्य प्रशासन</p></div>
    <div><h3>दोभाषे / अनुवाद<small>Language</small></h3><p>दोभाषे / अनुवादक / विदेशी कर्मचारीका संयोजक</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_NE)}
${contactBox()}
` });

  // ---------- RECRUIT ----------
  const recruit = () => pg({ title: 'रोजगारी: विदेशी जनशक्ति र जापानी कम्पनीलाई जोड्ने काम | BIGLIGHT Co., Ltd. (नागोया)', desc: 'नागोयामा BIGLIGHT मा सामेल हुनुहोस्। हामी कर्पोरेट बिक्री, ग्राहक बिक्री र विदेशी कर्मचारी सहयोगका सदस्यहरू भर्ना गर्दैछौं। इन्डोनेसिया, नेपाल र अन्य देशका मानिससहित जुनसुकै राष्ट्रियताका मानिसलाई स्वागत छ।', body: `
${require('../opening.cjs').html(["चुनौती", "टोली भावना", "नवप्रवर्तन"],"हामीसँगै जापान र विश्वलाई जोडौं।")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>चुनौती</b><i aria-hidden="true">×</i><b>टोली भावना</b><i aria-hidden="true">×</i><b>नवप्रवर्तन</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">रोजगारी: </span> <span class="ln">हामीसँगै जापान र विश्वलाई</span> <span class="ln">जोडौं।</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="BIGLIGHT टोलीको सामूहिक तस्बिर" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">जापानमा काम गर्न चाहने मानिस र जनशक्ति चाहिने कम्पनीलाई हामी <span class="rc-mk">विश्वासले जोड्छौं</span>।</p>
    <p class="rc-in">यही BIGLIGHT को काम हो।</p>
    <p class="rc-in">भियतनाम, इन्डोनेसिया, म्यानमार, नेपाल।</p>
    <p class="rc-in">देश फरक भए पनि <span class="rc-mk">काम गर्ने मानिसको चिन्ता</span> उस्तै हुन्छ।</p>
    <p class="rc-in">भाषा, नियम, दैनिक जीवन। हामी एक-एक गरी सँगै पार गर्छौं।</p>
    <p class="rc-in">हाम्रो कम्पनी नयाँ भएकाले <span class="rc-mk">प्रत्येक व्यक्तिको प्रस्ताव छिट्टै लागू हुन्छ</span>।</p>
    <p class="rc-in">अप्ठ्यारो पर्दा हामी एकअर्कालाई सघाउँछौं, र मेहनत र नतिजाको उचित मूल्याङ्कन गर्छौं।</p>
    <p class="rc-in">राष्ट्रियता र अघिल्लो अनुभवले फरक पार्दैन।</p>
    <p class="rc-in">चुनौती लिन चाहने तपाईंसँग, <span class="rc-mk">जापान र विश्वलाई जोड्ने काम</span> सँगै गरौं।</p>
    <div class="rc-nat"><span><strong>जुनसुकै राष्ट्रियतालाई स्वागत छ — जापानी, भियतनामी, इन्डोनेसियाली, नेपाली र अन्य।</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>कामको विवरण</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>हाम्रो टोलीका आवाज</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">हाम्रो टोलीले सबैभन्दा<br>महत्त्व दिने तीन कुरा।</h2></div>
      <p>नागोयाको मुख्य कार्यालय र कान्तो कार्यालय हरेक दिन मिलेर काम गर्छन्।</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>चुनौती</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>टोली भावना</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>नवप्रवर्तन</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>चुनौती</h3><p>परिवर्तनसँग नडराई हामी निरन्तर नयाँ चुनौती लिन्छौं। असफलतालाई सिकाइमा बदलेर अघि बढिरहन्छौं। युवा कम्पनी भएकाले, हरेक व्यक्तिको विचार छिट्टै वास्तविकतामा बदलिन्छ।</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>टोली भावना</h3><p>ठूलो नतिजा ल्याउन हामी मिलेर काम गर्छौं। हामी एक्लै होइन, टोलीको रूपमा जित्छौं। कठिन बेलामा एकअर्कालाई सहयोग गर्छौं, र मेहनत तथा नतिजाको उचित कदर हुन्छ।</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>नवप्रवर्तन</h3><p>हामी वर्तमान अवस्थामा कहिल्यै सन्तुष्ट हुँदैनौं। आज, हामी हिजोभन्दा राम्रो तरिका बनाउँछौं।</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">हाम्रो टोलीका आवाज</h2><p>BIGLIGHT का सदस्यहरू आफ्नो कामबारे बताउँछन्।</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nong Thanh Hung" loading="lazy"></div>
        <div class="tx"><h3>म कम्पनीहरूलाई प्रस्ताव, रोजगारी परिचय र काममा लागेपछिको फलोअप सम्हाल्छु।</h3>
          <div class="mt"><b>4 औं वर्ष</b><span>Manager</span></div><div class="nm">Nong Thanh Hung</div>
          <p>यो कामको मलाई मन पर्ने कुरा भनेको विभिन्न प्रकारका काम गर्न पाइन्छ र आफू अघि बढेको महसुस हुन्छ। टोली युवा र ऊर्जावान छ, र कठिन बेलामा हामी एकअर्कालाई सहयोग गर्छौं। मेहनत र नतिजाको उचित कदर हुने भएकाले काम सन्तोषजनक छ। नयाँ कुरा गर्न र जिम्मेवारी लिन चाहनेहरूका लागि यो उत्कृष्ट कम्पनी हो। सँगै अघि बढौं र BIGLIGHT को भविष्य निर्माण गरौं।</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>म कम्पनीहरूलाई उम्मेदवारको प्रस्ताव, भर्ना सहयोग र काममा लागेपछिको फलोअप सम्हाल्छु।</h3>
          <div class="mt"><b>6 औं वर्ष</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>कम्पनी र रोजगार खोज्ने दुवैबाट धन्यवाद पाउँदा निकै सन्तोष लाग्छ। BIGLIGHT मा, म आफ्नो अनुभव प्रयोग गर्न र नयाँ काम पनि गर्न पाउँछु। प्रश्न सोध्न सजिलो छ, र मिलेर काम गर्दै हामी अघि बढ्छौं। मानिसहरूलाई भेट्न र उनीहरूका लागि काम गर्न रमाउनेहरूलाई यो काम उपयुक्त छ। सँगै अनुभव बटुलौं र नयाँ कदम चाल्ने धेरै मानिसहरूलाई सहयोग गरौं।</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Le The Quang" loading="lazy"></div>
        <div class="tx"><h3>म विशिष्ट सीपयुक्त कामदार र इन्जिनियरहरूको दैनिक जीवनमा सहयोग गर्छु, र कम्पनीहरूसँग समन्वय गर्छु।</h3>
          <div class="mt"><b>2 औं वर्ष, नयाँ स्नातक</b><span>Sales</span></div><div class="nm">Le The Quang</div>
          <p>विदेशी कामदारहरू ढुक्कसँग जापानमा काम गरिरहेको देख्दा, मलाई यो कामको अर्थ महसुस हुन्छ। वरिष्ठ सहकर्मीहरूले ध्यान दिएर सिकाउनुभयो, त्यसैले मैले चिन्ता नगरी काम सिक्न सकें। धेरै युवा सदस्यहरू छन्, र विचार राख्न सजिलो हुने उज्यालो कार्यस्थल हो। अरूलाई सहयोग गर्न मन पराउने वा जापानी भाषा प्रयोग गरेर अघि बढ्न चाहनेहरूलाई म यो सिफारिस गर्छु। सँगै सिकौं र सक्रिय रूपमा नयाँ कुरा गरौं।</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="अघिल्लो">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="अर्को">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">करियर मार्ग</h2><p>कम्पनीमा आएपछि हरेक वर्ष तपाईंको भूमिका फराकिलो हुँदै जान्छ: सुरुमा भर्नाको आधारभूत कुरा, त्यसपछि ग्राहकको मुख्य जिम्मेवार, अनि नयाँ ग्राहक विस्तार र मार्केटिङ।</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>पहिलो वर्ष</b></div><h3>भर्नाको आधार सिक्ने</h3><p>कर्मचारी भर्नाको काम सम्हाल्दै आवेदन र कम्पनी प्रवेशका लागि चाहिने कागजात सुरुदेखि सिक्नुहुन्छ।</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>दोस्रो वर्ष</b></div><h3>ग्राहकको मुख्य जिम्मेवार</h3><p>व्यवसाय व्यवस्थापन सिकेर ग्राहक कम्पनीको मुख्य जिम्मेवारका रूपमा काम सम्हाल्नुहुन्छ।</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>तेस्रो वर्ष</b></div><h3>नयाँ ग्राहक र मार्केटिङ</h3><p>नयाँ ग्राहक विस्तार र मार्केटिङमा चुनौती लिनुहुन्छ।</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>अंकमा BIGLIGHT</h2><small>* समुदायका सदस्य: हामीले सञ्चालन गर्ने सामाजिक सञ्जाल समुदायहरूको कुल सदस्य संख्या (एउटै व्यक्ति धेरै समूहमा हुन सक्छ)। परिचय गराइएका कामदार र ग्राहक कम्पनीको संख्या डिसेम्बर 2026 सम्मको</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>समुदायका सदस्य</span><b>500,000<i>+</i></b></div><div class="rc-in"><span>परिचय गराइएका कामदार</span><b>600<i>+</i></b></div><div class="rc-in"><span>ग्राहक कम्पनी</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">कामको विवरण</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>पदहरू</dt><dd class="pos"><span><b>① कर्पोरेट बिक्री (B2B)</b><small>जापानी कम्पनीहरूलाई मानव संसाधन सेवाको प्रस्ताव</small></span><span><b>② ग्राहक बिक्री</b><small>हालका ग्राहकहरूसँग फलोअप र सम्बन्ध निर्माण</small></span><span><b>③ विदेशी कर्मचारी सहयोग</b><small>विदेशी कर्मचारीको जीवन र काममा सहयोग</small></span></dd></div>
    <div><dt>रोजगारीको प्रकार</dt><dd>पूर्णकालीन, स्थायी<br>सम्झौता अवधि: निश्चित अवधि छैन</dd></div>
    <div><dt>परीक्षणकाल</dt><dd>3 महिना (परीक्षणकालमा पनि कामका सर्त उही)</dd></div>
    <div><dt>कार्यस्थल</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (मुख्य कार्यालय)<br>(परिवर्तनको दायरा) कम्पनीले तोकेको कार्यालय<br>(भित्र धूम्रपान निषेध)</dd></div>
    <div><dt>कामको परिवर्तनको दायरा</dt><dd>कम्पनीले तोकेको काम</dd></div>
    <div><dt>काम गर्ने समय</dt><dd>9:00–18:00 (1 घण्टा विश्राम)</dd></div>
    <div><dt>बिदा</dt><dd>शनिबार, आइतबार र राष्ट्रिय बिदा (हप्तामा 2 दिन बिदा)</dd></div>
    <div><dt>तलब</dt><dd>मासिक 210,000–350,000 येन (अनुभव र क्षमताअनुसार)<br>वर्षमा दुई पटक बोनस</dd></div>
    <div><dt>भत्ताहरू</dt><dd><ul><li>आवास भत्ता: मासिक 20,000 येन</li><li>बिक्री भत्ता: मासिक 0–60,000 येन</li><li>बिक्री कर्मचारी: कम्पनीको गाडी उपलब्ध, वा आफ्नो गाडी कम्पनीले भाडामा लिने (गाडी भत्ता)</li><li>आवतजावतको पूरा खर्च (वास्तविक खर्च)</li><li>कम्पनीको ल्यापटप र मोबाइल फोन</li></ul></dd></div>
    <div><dt>हामी खोजिरहेका व्यक्ति</dt><dd>जुनसुकै राष्ट्रियता<br>जापान, भियतनाम, इन्डोनेसिया, नेपाल, म्यानमार र अन्य देशका मानिसलाई स्वागत छ। काममा आफ्नो मातृभाषा (इन्डोनेसियाली, नेपाली आदि) प्रयोग गर्न चाहनेहरूलाई विशेष स्वागत छ।</dd></div>
    <div><dt>योग्यता</dt><dd><ul><li>Google Workspace (Docs, Sheets, Forms आदि) प्रयोग गर्न सक्ने</li><li>जिम्मेवार र टोली कार्यलाई महत्त्व दिने</li><li>विदेशी नागरिक: जापानी भाषा JLPT N2 वा सोभन्दा माथि, जापानी व्यावसायिक विद्यालय वा विश्वविद्यालयबाट स्नातक (वा सो सरह)</li></ul></dd></div>
    <div><dt>सुविधाहरू</dt><dd><ul><li>सामाजिक बीमा, रोजगार बीमा र कामदार दुर्घटना बीमा</li><li>पदोन्नति र करियर विकासका अवसर</li></ul></dd></div>
    <div><dt>आवेदन कसरी दिने</dt><dd>कृपया फोन वा सम्पर्क फारममार्फत सम्पर्क गर्नुहोस्।<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">+81-52-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">यो नेपाली अनुवाद हो। <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">जापानी भाषाको कामको विवरण</a> नै आधिकारिक संस्करण हो। तपाईंले दिनुभएको व्यक्तिगत जानकारी हाम्रो <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">गोपनीयता नीति (जापानी भाषामा)</a> अनुसार भर्नाका लागि मात्र प्रयोग गरिन्छ।</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">छनोट प्रक्रिया</h2><p>आवेदनदेखि काममा प्रवेशसम्म करिब 2–4 हप्ता।</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>आवेदन</h3><p>फोन वा फारममार्फत सम्पर्क गर्नुहोस्।</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>अन्तर्वार्ता</h3><p>नागोया कार्यालयमा वा अनलाइन 1–2 पटक अन्तर्वार्ता।</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>नियुक्ति प्रस्ताव</h3><p>सर्तहरू बताई काम सुरु गर्ने मिति तय गर्छौं।</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>काममा प्रवेश</h3><p>एक जना वरिष्ठ सहकर्मीले तपाईंलाई व्यक्तिगत रूपमा काम सिकाउनुहुन्छ।</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">भर्ती भिडियो</h2><p>BIGLIGHT को काम र रुट सेल्सको एक दिनबारे साढे ३ मिनेटको भिडियो। (जापानी भाषामा)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="BIGLIGHT को कामबारे भिडियो"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">आवेदन / सम्पर्क</h2>
  <p>कृपया फोन वा सम्पर्क फारममार्फत सम्पर्क गर्नुहोस्।</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">+81-52-908-7944</a><a class="rc-btn g" href="${L('contact/index.html') + '?t=job'}"><span>आवेदन / सम्पर्क</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- CONTACT ----------
  const contact = () => pg({ title: 'सम्पर्क | BIGLIGHT Co., Ltd.', desc: 'जापानमा विदेशी कामदार भर्ना, पठाउने संस्थासँग साझेदारी वा रोजगारीका अवसरबारे BIGLIGHT लाई सम्पर्क गर्नुहोस्। तपाईं नेपाली वा जापानी भाषामा लेख्न सक्नुहुन्छ।', body: `
${pageHead('Contact', 'सम्पर्क')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">फोन</span><a class="telk" href="tel:+81529087944"><b>+81-52-908-7944</b></a><span class="hr">सोमबार–शुक्रबार 9:00–18:00 (जापानी समय)</span></div>
    तपाईं नेपाली वा जापानी भाषामा लेख्न सक्नुहुन्छ। हामी 3 कार्य दिनभित्र जवाफ दिन्छौं।
    <p class="tel-sub">विदेशी कामदारहरूले <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> वा <a href="https://m.me/biglight0812">Messenger</a> मार्फत पनि सन्देश पठाउन सक्नुहुन्छ।</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">सोधपुछको प्रकार<small>अनिवार्य</small></label><select id="cf-type" name="type"><option value="ネパール語サイト：採用の相談（企業）">विदेशी कामदार भर्ना (कम्पनीहरूका लागि)</option><option value="ネパール語サイト：提携（送り出し機関・学校）">साझेदारी (पठाउने संस्था / विद्यालय)</option><option value="ネパール語サイト：求職者・外国人材">रोजगार खोज्ने / विदेशी कामदार</option><option value="ネパール語サイト：採用応募（BIGLIGHT）">BIGLIGHT मा जागिरका लागि आवेदन</option><option value="ネパール語サイト：その他">अन्य</option></select>
    <label for="cf-co">कम्पनी / संस्था<small class="opt">ऐच्छिक</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="ABC Co., Ltd."></div>
    <label for="cf-nm">नाम<small>अनिवार्य</small></label><div class="fld" data-err="कृपया यो भाग भर्नुहोस्"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="तपाईंको नाम" required></div>
    <label for="cf-em">इमेल<small>अनिवार्य</small></label><div class="fld" data-err="कृपया सही इमेल ठेगाना लेख्नुहोस्"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.com" required></div>
    <label for="cf-tel">फोन (देशको कोडसहित)<small>अनिवार्य</small></label><div class="fld" data-err="कृपया यो भाग भर्नुहोस्"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 52 000 0000" required></div>
    <label for="cf-msg">सन्देश<small>अनिवार्य</small></label><div class="fld" data-err="कृपया यो भाग भर्नुहोस्"><textarea id="cf-msg" name="message" placeholder="तपाईं केबारे कुरा गर्न चाहनुहुन्छ?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">पठाउनुहोस्<span class="circ">→</span></button></div>
    <p class="note">हामी तपाईंको व्यक्तिगत जानकारी हाम्रो <a href="${r}privacy/index.html" hreflang="ja">गोपनीयता नीति (जापानी भाषामा)</a> अनुसार व्यवस्थापन गर्छौं। स्वचालित पुष्टि इमेल जापानी भाषामा पठाइन्छ।</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>तपाईंको सन्देशका लागि धन्यवाद।</b><p>हामी 3 कार्य दिनभित्र जवाफ दिनेछौं। जरुरी भएमा, कृपया +81-52-908-7944 मा फोन गर्नुहोस्।</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'ne/index.html': home(),
    'ne/about/index.html': about(),
    'ne/about/message/index.html': message(),
    'ne/about/company/index.html': company(),
    'ne/service/index.html': service(),
    'ne/service/tokutei-ginou/index.html': tokutei(),
    'ne/service/engineer/index.html': engineer(),
    'ne/recruit/index.html': recruit(),
    'ne/contact/index.html': contact(),
  };
};
