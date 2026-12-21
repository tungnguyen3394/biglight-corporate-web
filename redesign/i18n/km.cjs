// Trang tiếng Khmer /km/ (2026-12-06). Dịch từ en.cjs; bố cục + class giữ nguyên như en.cjs / vi.cjs.
// Sửa câu tiếng Nhật ở build.cjs → sửa cả en.cjs, vi.cjs và km.cjs. BIGLIGHT không có nhân viên nói tiếng Khmer: liên hệ bằng tiếng Anh hoặc tiếng Nhật.
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン (công ty HCM đã huỷ 2026-11-20).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS, isLive } = H;
  const r = '/';
  const L = (p) => '/km/' + p;           // đường dẫn trang tiếng Khmer
  const pg = (o) => page(Object.assign({ lang: 'km', root: r }, o));
  const JA = ' <small class="jao">(ភាសាជប៉ុន)</small>';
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
      <div><div class="en">Contact</div><div class="ja-lb">ពិគ្រោះយោបល់ឥតគិតថ្លៃ</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">សេវាកម្មរបស់យើង</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">សំណួរដែលសួរញឹកញាប់</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="${name} នៅលើស្មាតហ្វូន"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="${name} នៅលើកុំព្យូទ័រ"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- HOME ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | ការជ្រើសរើស និងការគាំទ្រកម្មករបរទេសនៅប្រទេសជប៉ុន (Nagoya)', desc: 'BIGLIGHT Co., Ltd. គឺជាអង្គការគាំទ្រដែលបានចុះបញ្ជី និងជាភ្នាក់ងារផ្គត់ផ្គង់ការងារដែលមានអាជ្ញាប័ណ្ណ នៅទីក្រុង Nagoya។ យើងណែនាំកម្មករជំនាញជាក់លាក់ (Tokutei Ginou) និងវិស្វករ ទៅកាន់ក្រុមហ៊ុនជប៉ុន ហើយគាំទ្រពួកគេចាប់ពីការជ្រើសរើសរហូតដល់ការតាំងលំនៅជាប់លាប់។', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>ជំរុញកំណើន<br>ប្រទេសជប៉ុន<br>ទៅកាន់សកលលោក។</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="ក្រុមការងារ BIGLIGHT កំពុងចែករំលែកផែនការអាជីវកម្មក្នុងកិច្ចប្រជុំ">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">ឯកទេសកម្មករជំនាញជាក់លាក់<span>｜</span>អង្គការគាំទ្រដែលបានចុះបញ្ជី</div>
  <p>យើងមិនត្រឹមតែណែនាំមនុស្សប៉ុណ្ណោះទេ។<br><span class="mph">ចាប់ពីការជ្រើសរើស រហូតដល់ការតាំងលំនៅជាប់លាប់</span> <span class="mph">យើងនៅក្បែរក្រុមហ៊ុនជប៉ុន</span> <span class="mph">និងកម្មករបរទេសជានិច្ច។</span></p>
  <div class="more">${pill('អំពីយើង', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'km')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">អ្វីដែលយើងធ្វើ</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>ការជ្រើសរើស និងការគាំទ្រ</small></div><div class="ds">ធនធានមនុស្សដែលអាចធ្វើការបានភ្លាមៗ សម្រាប់វិស័យដែលខ្វះកម្លាំងពលកម្ម។ ក្នុងនាមជាអង្គការគាំទ្រដែលបានចុះបញ្ជី យើងទទួលបន្ទុកទាំងអស់ ចាប់ពីការជ្រើសរើស ការសម្ភាសន៍ រហូតដល់ការគាំទ្របន្ទាប់ពីចូលធ្វើការ។</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>ការណែនាំអ្នកជំនាញ</small></div><div class="ds">វិស្វករ អ្នកបកប្រែផ្ទាល់មាត់ បុគ្គលិកពាណិជ្ជកម្ម និងអ្នកជំនាញផ្សេងទៀត ដែលមានទិដ្ឋាការ “វិស្វករ / ចំណេះដឹងមនុស្សសាស្ត្រ / សេវាអន្តរជាតិ”។</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">មើលសេវាកម្មរបស់យើង <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">BIGLIGHT តាមរយៈតួលេខ</div></div></div>
  <div class="kstats"><div><b>500,000<i>+</i></b><span>សមាជិកសហគមន៍</span></div><div><b>600<i>+</i></b><span>កម្មករដែលបានណែនាំ</span></div><div><b>80<i>+</i></b><span>ក្រុមហ៊ុនដៃគូ</span></div></div><p class="kstats-note">* សមាជិកសហគមន៍៖ ចំនួនសមាជិកសរុបនៃសហគមន៍បណ្តាញសង្គមដែលយើងគ្រប់គ្រង (មនុស្សម្នាក់អាចនៅក្នុងក្រុមច្រើន)។ ចំនួនកម្មករដែលបានណែនាំ និងក្រុមហ៊ុនដៃគូ គិតត្រឹមខែធ្នូ ឆ្នាំ 2026</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">សម្រាប់អង្គការបញ្ជូនពលករ<br>និងសាលារៀននៅបរទេស</h2><div class="txt"><p>យើងសហការជាមួយអង្គការបញ្ជូនពលករ សាលាភាសាជប៉ុន និងមជ្ឈមណ្ឌលបណ្តុះបណ្តាល ដែលរៀបចំបេក្ខជនសម្រាប់ការប្រឡងកម្មករជំនាញជាក់លាក់ (Tokutei Ginou)។ យើងណែនាំបេក្ខជនទៅកាន់ក្រុមហ៊ុនជប៉ុន ដោះស្រាយនីតិវិធីទិដ្ឋាការរួមគ្នាជាមួយនិយោជក និងគាំទ្រកម្មករម្នាក់ៗបន្ទាប់ពីមកដល់ប្រទេសជប៉ុន។</p><div style="margin-top:32px">${pill('ពិភាក្សាអំពីភាពជាដៃគូ', L('contact/index.html') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">ឱកាសការងារនៅ BIGLIGHT</div></div>
    <div class="lead"><b>មកភ្ជាប់ប្រទេសជប៉ុនជាមួយពិភពលោក ជាមួយយើង។</b>ក្រោមបេសកកម្ម “ជំរុញកំណើនប្រទេសជប៉ុនទៅកាន់សកលលោក” យើងកំពុងស្វែងរកសហការី ដែលចង់គាំទ្រមនុស្សមកពីវៀតណាម ឥណ្ឌូណេស៊ី មីយ៉ាន់ម៉ា នេប៉ាល់ និងប្រទេសជាច្រើនទៀត ព្រមទាំងក្រុមហ៊ុនដែលជួលពួកគេ។ ស្វាគមន៍គ្រប់សញ្ជាតិ។<div style="margin-top:40px">${pill('មើលមុខតំណែងដែលកំពុងជ្រើសរើស', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">ជំរុញកំណើនប្រទេសជប៉ុន<br>ទៅកាន់សកលលោក។</div></div>
</section>
${contactBox()}
` });

  // ---------- ABOUT ----------
  const about = () => pg({ title: 'អំពីយើង៖ បេសកកម្ម ចក្ខុវិស័យ និងគុណតម្លៃ | BIGLIGHT Co., Ltd.', desc: 'បេសកកម្មរបស់យើងគឺ “ជំរុញកំណើនប្រទេសជប៉ុនទៅកាន់សកលលោក”។ ពីទីក្រុង Nagoya BIGLIGHT ភ្ជាប់ធនធានមនុស្សបរទេសជាមួយក្រុមហ៊ុនជប៉ុន។ សូមអានបេសកកម្ម ចក្ខុវិស័យ និងគុណតម្លៃទាំង 5 F.I.R.S.T. ដែលយើងរួមគ្នាប្រកាន់ខ្ជាប់។', body: `
${pageHead('We are', 'អំពីយើង', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">ជំរុញកំណើនប្រទេសជប៉ុន ទៅកាន់សកលលោក។</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="រូបគំនូរព្រួញបាញ់ចំកណ្តាលគោលដៅ"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>ក្រុមហ៊ុនជប៉ុនដែលកំពុងប្រឈមនឹងការខ្វះកម្លាំងពលកម្ម<br>និងមនុស្សមកពីបរទេសដែលចង់ធ្វើការនៅប្រទេសជប៉ុន។<br>រវាងពួកគេមានឧបសគ្គផ្នែកភាសា ប្រព័ន្ធ និងជីវភាពរស់នៅ។<br>យើងដោះឧបសគ្គទាំងនោះម្តងមួយៗ។</p>
    <p>ការងាររបស់យើងមិនបញ្ចប់ត្រឹមការណែនាំទេ។<br>ចាប់ពីនីតិវិធីទិដ្ឋាការ និងលំនៅដ្ឋាន រហូតដល់ការតាំងលំនៅនៅកន្លែងធ្វើការ<br>យើងកំពុងកសាងសង្គមមួយ ដែលមនុស្ស និងក្រុមហ៊ុន<br>ទុកចិត្តគ្នាទៅវិញទៅមក លើសពីសញ្ជាតិ —<br>ពីទីក្រុង Nagoya និងតំបន់ Tokai ទៅទូទាំងប្រទេសជប៉ុន។</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>ក្លាយជាស្ពានដែលគួរឱ្យទុកចិត្តបំផុត<br>សម្រាប់ធនធានមនុស្សបរទេស<br>នៅតំបន់ Tokai។</h2>
      <div class="txt" style="margin-top:40px"><p>ពីតំបន់ Tokai ទៅទូទាំងប្រទេសជប៉ុន និងទៅកាន់ពិភពលោក។<br>យើងនឹងបន្តកសាងស្ពាននៃទំនុកចិត្ត និងការរីកចម្រើន។</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="រូបគំនូរមនុស្សពីរនាក់សម្លឹងទៅកាន់គោលដៅ"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>ធ្វើភ្លាម<br>ដោយមិនស្ទាក់ស្ទើរ។</h2><p>យើងប្តូរពេលវេលាដែលស្ទាក់ស្ទើរ ទៅជាលទ្ធផល។<br>ការឆ្លើយតបសំណួរ នីតិវិធីនានា — យើងចាប់ផ្តើមមុនជានិច្ច។<br>ល្បឿនកសាងទំនុកចិត្តពីក្រុមហ៊ុន និងកម្មករ។</p><div class="k"><b>F</b>FAST ／ ល្បឿន</div></div><div class="vslide"><h2>មើលឱ្យឃើញខ្លឹមសារ<br>ហើយផ្តោតលើវា។</h2><p>យើងមិនធ្វើអ្វីដែលមិនចាំបាច់ទេ។<br>យើងស្វែងរកអ្វីដែលក្រុមហ៊ុនពិតជាជួបការលំបាក និងអ្វីដែលកម្មករពិតជាចង់បាន<br>ហើយដាក់កម្លាំងទាំងអស់ទៅលើនោះ។</p><div class="k"><b>I</b>INSIGHT ／ ខ្លឹមសារ</div></div><div class="vslide"><h2>ធ្វើរហូត<br>ដល់ទីបញ្ចប់។</h2><p>យើងមិនឈប់ត្រឹមការណែនាំទេ។<br>ជីវភាពក្រោយចូលធ្វើការ ការតាំងលំនៅជាប់លាប់ — យើងទទួលខុសត្រូវរហូតដល់ទីបញ្ចប់។<br>នោះគឺជាការសន្យារបស់យើង ក្នុងនាមជាអង្គការគាំទ្រដែលបានចុះបញ្ជី។</p><div class="k"><b>R</b>RESPONSIBILITY ／ ការទទួលខុសត្រូវ</div></div><div class="vslide"><h2>ប្រឈមមុខនឹងបញ្ហាប្រឈម<br>ដោយមិនខ្លាច។</h2><p>ប្រព័ន្ធថ្មី។ វិស័យថ្មី។<br>ក្នុងនាមជាក្រុមហ៊ុនវ័យក្មេង យើងទទួលយកការផ្លាស់ប្តូរ ហើយបើកផ្លូវថ្មីដោយខ្លួនឯង។</p><div class="k"><b>S</b>SPIRIT ／ ការប្រឈម</div></div><div class="vslide"><h2>បង្ហាញការដឹងគុណ<br>តាមរយៈសកម្មភាព។</h2><p>យើងមិនចាត់ទុកអ្វីមួយថាជារឿងធម្មតាទេ។<br>យើងតបស្នងក្រុមហ៊ុន កម្មករ និងដៃគូ មិនមែនដោយពាក្យសម្តីទេ ប៉ុន្តែដោយសកម្មភាព។</p><div class="k"><b>T</b>THANKFUL ／ ការដឹងគុណ</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'សារពីនាយកប្រតិបត្តិ | BIGLIGHT Co., Ltd.', desc: 'សារពីលោក Nguyen Thanh Tung នាយកប្រតិបត្តិរបស់ BIGLIGHT។ កើតនៅប្រទេសវៀតណាម លោកបានបង្កើត BIGLIGHT ដើម្បីធ្វើជាស្ពានរវាងកម្មករបរទេស និងក្រុមហ៊ុនជប៉ុន ចាប់ពីការពិគ្រោះយោបល់ដំបូង រហូតដល់ការតាំងលំនៅជាប់លាប់។', body: `
${pageHead('We are', 'សារពីនាយកប្រតិបត្តិ', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="Nguyen Thanh Tung នាយកប្រតិបត្តិ"></div>
    <div class="msg-body">
      <p>សូមអរគុណសម្រាប់ការចូលមើលគេហទំព័ររបស់ BIGLIGHT Co., Ltd.។</p>
      <p>ខ្ញុំកើតនៅប្រទេសវៀតណាម។ ក្នុងពេលរស់នៅ និងធ្វើការនៅប្រទេសជប៉ុន ខ្ញុំបានឃើញបញ្ហាប្រឈមដែលកម្មករបរទេស និងក្រុមហ៊ុនជាច្រើនបានជួបប្រទះ។</p>
      <p>កម្មករបរទេសអាចមានបំណងប្រាថ្នាយ៉ាងខ្លាំងចង់ធ្វើការនៅប្រទេសជប៉ុន ប៉ុន្តែពួកគេនៅតែមានការព្រួយបារម្ភអំពីភាសា ជីវភាពរស់នៅ និងការងារ។ ក្នុងពេលជាមួយគ្នា ក្រុមហ៊ុនជប៉ុនជាច្រើនប្រឈមនឹងការខ្វះកម្លាំងពលកម្ម ប៉ុន្តែមិនដឹងថាត្រូវពិគ្រោះជាមួយនរណា ហើយព្រួយបារម្ភអំពីការគាំទ្របន្ទាប់ពីជ្រើសរើស។</p>
      <p>ខ្ញុំបានបង្កើត BIGLIGHT ដើម្បីធ្វើជាស្ពានរវាងភាគីទាំងពីរ។</p>
      <p>យើងមិនត្រឹមតែណែនាំមនុស្សប៉ុណ្ណោះទេ។ ចាប់ពីការពិគ្រោះយោបល់មុនពេលជ្រើសរើស ការគាំទ្រជីវភាពបន្ទាប់ពីចូលធ្វើការ រហូតដល់ការតាំងលំនៅនៅកន្លែងធ្វើការ យើងយកចិត្តទុកដាក់យ៉ាងម៉ឺងម៉ាត់ចំពោះមនុស្សម្នាក់ៗ និងក្រុមហ៊ុននីមួយៗ។</p>
      <p>យើងនៅតែជាក្រុមហ៊ុនវ័យក្មេង ប៉ុន្តែយើងនឹងមិនភ្លេចការដឹងគុណចំពោះអតិថិជនរបស់យើងឡើយ។ យើងធ្វើសកម្មភាពយ៉ាងរហ័ស ស្មោះត្រង់ និងប្រកបដោយការទទួលខុសត្រូវ ហើយចង់នៅតែជាដៃគូដែលអ្នកអាចទុកចិត្តបាន។</p>
      <p>យើងនឹងបន្តខិតខំប្រឹងប្រែង ដើម្បីរួមចំណែកដល់អនាគតរបស់ក្រុមហ៊ុន និងកម្មករបរទេស។</p>
      <p>សូមអរគុណចំពោះការគាំទ្រជាបន្តបន្ទាប់របស់អ្នកចំពោះ BIGLIGHT Co., Ltd.។</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">នាយកប្រតិបត្តិ　Nguyen Thanh Tung<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'ព័ត៌មានក្រុមហ៊ុន | BIGLIGHT Co., Ltd. (Nagoya ប្រទេសជប៉ុន)', desc: 'ព័ត៌មាន និងប្រវត្តិរបស់ BIGLIGHT Co., Ltd. ខណ្ឌ Kita ទីក្រុង Nagoya។ ភ្នាក់ងារផ្គត់ផ្គង់ការងារដែលមានអាជ្ញាប័ណ្ណ (23-ユ-302414) និងអង្គការគាំទ្រដែលបានចុះបញ្ជី (21登-006596) សម្រាប់កម្មករជំនាញជាក់លាក់ (Tokutei Ginou)។', body: `
${pageHead('We are', 'ព័ត៌មានក្រុមហ៊ុន', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>ឈ្មោះក្រុមហ៊ុន</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>នាយកប្រតិបត្តិ</dt><dd>Nguyen Thanh Tung</dd></div>
    <div><dt>អាសយដ្ឋាន</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, ប្រទេសជប៉ុន</dd></div>
    <div><dt>ទូរស័ព្ទ</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (Fax +81-52-908-7267)</dd></div>
    <div><dt>អ៊ីមែល</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">ទម្រង់ទំនាក់ទំនង</a><small class="bmail-n">សូមកុំផ្ញើសារលក់ ឬផ្សព្វផ្សាយពាណិជ្ជកម្ម។</small></dd></div>
    <div><dt>ថ្ងៃបង្កើត</dt><dd>ថ្ងៃទី 12 ខែសីហា ឆ្នាំ 2021</dd></div>
    <div><dt>ដើមទុន</dt><dd>5,000,000 យេន</dd></div>
    <div><dt>អាជីវកម្ម</dt><dd>ការគាំទ្រកម្មករជំនាញជាក់លាក់ (Tokutei Ginou)<br>ការណែនាំអ្នកជំនាញបរទេសកម្រិតខ្ពស់<br>កម្មវិធីគាំទ្រ (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>អាជ្ញាប័ណ្ណ</dt><dd>អាជ្ញាប័ណ្ណអាជីវកម្មផ្គត់ផ្គង់ការងារដោយគិតថ្លៃ លេខ 23-ユ-302414<br>អង្គការគាំទ្រដែលបានចុះបញ្ជី លេខ 21登-006596</dd></div>
    <div><dt>ធនាគារ</dt><dd>Sumitomo Mitsui Banking Corporation<br>The Aichi Bank<br>The Chunichi Shinkin Bank</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>បង្កើតក្រុមហ៊ុន (ខណ្ឌ Nishi ទីក្រុង Nagoya)</dd></div>
    <div><dt>2021.12</dt><dd>ទទួលបានអាជ្ញាប័ណ្ណផ្គត់ផ្គង់ការងារ និងការចុះបញ្ជីជាអង្គការគាំទ្រដែលបានចុះបញ្ជី ហើយចាប់ផ្តើមអាជីវកម្ម</dd></div>
    <div><dt>2023.12</dt><dd>ផ្លាស់ការិយាល័យទៅខណ្ឌ Kita ទីក្រុង Nagoya</dd></div>
    <div><dt>2026.3</dt><dd>បើកការិយាល័យសាខានៅតំបន់ Kanto</dd></div>
    <div><dt>2026.9</dt><dd>ដាក់ឱ្យប្រើកម្មវិធី BIGLIGHT Portal / Academy / JOB (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>បានចុះបញ្ជីជា “Aichi SDGs Partner” (ប្រព័ន្ធចុះបញ្ជី SDGs របស់ខេត្ត Aichi)</dd></div>
  </dl>
</div></section>
` });

  // ---------- SERVICE ----------
  const FIELD_KM = {
    kogyo: ['ផលិតកម្មឧស្សាហកម្ម', 'ការកែច្នៃលោហៈ ការដំឡើងគ្រឿងអគ្គិសនី និងអេឡិចត្រូនិក ការព្យាបាលផ្ទៃលោហៈ និងការងាររោងចក្រផ្សេងៗទៀត។', ''],
    kensetsu: ['សំណង់', 'វិស្វកម្មសំណង់ស៊ីវិល សំណង់អគារ និងការងារហេដ្ឋារចនាសម្ព័ន្ធ។ យើងទទួលបន្ទុកការចូលជាសមាជិក JAC ផែនការទទួលយក និងនីតិវិធីទិដ្ឋាការ។', ''],
    inshoku: ['ផលិតម្ហូបអាហារ និងភេសជ្ជៈ', 'វិស័យដែលមានកម្មករជំនាញជាក់លាក់ច្រើនជាងគេ៖ រោងចក្រម្ហូបសម្រេច នំប៉័ង ភេសជ្ជៈ និងអាហារផ្សេងៗ ដែលដំណើរការ 24 ម៉ោង។', ''],
    gaishoku: ['សេវាកម្មភោជនីយដ្ឋាន', 'ភោជនីយដ្ឋាន និងសេវាម្ហូបអាហារ។ ការទទួលយកថ្មីពីបរទេសត្រូវបានផ្អាកជាទូទៅ ចាប់ពីថ្ងៃទី 13 ខែមេសា ឆ្នាំ 2026 ដោយសារបានដល់ចំនួនកំណត់ ប៉ុន្តែការប្តូរការងារនៅក្នុងប្រទេសជប៉ុន និងការផ្លាស់ពីកម្មសិក្សាបច្ចេកទេសនៅតែអាចធ្វើបាន។', ''],
    unso: ['ដឹកជញ្ជូនតាមរថយន្ត', 'អ្នកបើកបររថយន្តដឹកទំនិញ (ផ្តោតសំខាន់) ព្រមទាំងតាក់ស៊ី និងឡានក្រុង។ បានបន្ថែមក្នុងឆ្នាំ 2024 រួមទាំងការប្តូរប័ណ្ណបើកបរទៅជាប័ណ្ណជប៉ុន។', 'បានបន្ថែមឆ្នាំ 2024'],
    soko: ['ឃ្លាំងស្តុកទំនិញ', 'ការងារក្នុងឃ្លាំងដូចជា ការទទួលទំនិញ ការរក្សាទុក និងការរើសទំនិញ។ បានបន្ថែមក្នុងខែមករា ឆ្នាំ 2026 ហើយគ្រោងនឹងទទួលយកចាប់ពីឆ្នាំសារពើពន្ធ 2027។', 'បានបន្ថែមឆ្នាំ 2026'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_KM[f.slug][0]}"></div><div class="nm"><span>${FIELD_KM[f.slug][0]}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_KM[f.slug][0]}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_KM[f.slug][2]}</small></span><b>${FIELD_KM[f.slug][0]}<small>${f.ja}${JA}</small></b><p>${FIELD_KM[f.slug][1]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${FIELD_KM[f.slug][0]}</dt><dd>${FIELD_KM[f.slug][1]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'សេវាកម្ម៖ ការណែនាំកម្មករជំនាញជាក់លាក់ និងវិស្វករ | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT ជ្រើសរើស និងគាំទ្រកម្មករជំនាញជាក់លាក់ (Tokutei Ginou) ព្រមទាំងណែនាំវិស្វករ និងអ្នកជំនាញ ទៅកាន់ក្រុមហ៊ុនជប៉ុន ដោយគិតថ្លៃតែនៅពេលជ្រើសរើសបានជោគជ័យ។ វិស័យសំខាន់ៗ៖ ផលិតកម្ម សំណង់ ផលិតម្ហូបអាហារ សេវាភោជនីយដ្ឋាន ដឹកជញ្ជូន និងឃ្លាំងស្តុកទំនិញ។', body: `
${pageHead('Service', 'សេវាកម្មរបស់យើង', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">សេវាកម្មគ្រប់ជ្រុងជ្រោយ<br>ចាប់ពីការជ្រើសរើស ដល់ការតាំងលំនៅ។<br>គិតថ្លៃតែនៅពេលជ្រើសរើសបានជោគជ័យ។</p>
  <p class="lead16">ក្នុងនាមជាអង្គការគាំទ្រដែលបានចុះបញ្ជីនៅទីក្រុង Nagoya BIGLIGHT ណែនាំកម្មករជំនាញជាក់លាក់ និងអ្នកជំនាញ “វិស្វករ / ចំណេះដឹងមនុស្សសាស្ត្រ / សេវាអន្តរជាតិ” ហើយគាំទ្រពួកគេបន្ទាប់ពីចូលធ្វើការ — ទាំងអស់ដោយក្រុមការងារផ្ទាល់របស់យើង។</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>ការជ្រើសរើស និងការគាំទ្រ</small></h2>
      <p class="ds">ធនធានមនុស្សបរទេសដែលអាចធ្វើការបានភ្លាមៗ សម្រាប់វិស័យទាំង 19 ដែលខ្វះកម្លាំងពលកម្ម។ យើងទទួលបន្ទុកការជ្រើសរើស ការសម្ភាសន៍ នីតិវិធីទិដ្ឋាការ និងការគាំទ្រជាកាតព្វកិច្ចទាំងអស់ ក្នុងនាមជាអង្គការគាំទ្រដែលបានចុះបញ្ជី។</p>
      <div class="acts"><div>ស្វែងយល់បន្ថែម${pill('កម្មករជំនាញជាក់លាក់', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="កម្មករជំនាញជាក់លាក់នៅការដ្ឋានសំណង់">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>ការណែនាំអ្នកជំនាញ</small></h2>
      <p class="ds">យើងណែនាំវិស្វករ អ្នកបកប្រែផ្ទាល់មាត់ បុគ្គលិកពាណិជ្ជកម្ម និងអ្នកជំនាញផ្សេងទៀត។ យើងស្នើបុគ្គលដែលសមស្រប ដោយផ្អែកលើបទពិសោធន៍ សមត្ថភាពភាសាជប៉ុន និងជំនាញ។</p>
      <div class="acts"><div>ស្វែងយល់បន្ថែម${pill('វិស្វករ / អ្នកជំនាញ', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="វិស្វករកំពុងគូរប្លង់ដោយប្រើ CAD">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">វិស័យសំខាន់ៗទាំង 4<br>ព្រមទាំងដឹកជញ្ជូន<br>និងឃ្លាំងស្តុកទំនិញ</h2><div class="txt"><p>យើងខ្លាំងបំផុតក្នុងវិស័យផលិតកម្ម សំណង់ ផលិតម្ហូបអាហារ និងសេវាភោជនីយដ្ឋាន។ យើងក៏បានចាប់ផ្តើមគាំទ្រអ្នកបើកបររថយន្តដឹកទំនិញ និងបុគ្គលិកឃ្លាំងស្តុកទំនិញផងដែរ។ សូមសួរយើងអំពីវិស័យផ្សេងទៀតផង។ ទំព័រព័ត៌មានលម្អិតនៃវិស័យនីមួយៗមានជាភាសាជប៉ុន។</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">5 ជំហាន<br>ពីការពិគ្រោះយោបល់<br>ដល់ការតាំងលំនៅ។</h2><div class="txt"><p>ការពិគ្រោះយោបល់គឺឥតគិតថ្លៃ ទោះបីជាមិនទាន់សម្រេចចំនួនមនុស្ស ប្រភេទការងារ ឬពេលវេលាក៏ដោយ។</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>ពិគ្រោះយោបល់</h3><p>យើងស្តាប់តម្រូវការ និងបញ្ហាប្រឈមរបស់អ្នក ដោយឥតគិតថ្លៃ។</p></div>
    <div><b>STEP 02</b><h3>សំណើ</h3><p>យើងស្នើផែនការជ្រើសរើស និងកាលវិភាគ។</p></div>
    <div><b>STEP 03</b><h3>ការផ្គូផ្គង</h3><p>យើងណែនាំបេក្ខជនដែលសមស្រប និងរៀបចំការសម្ភាសន៍។</p></div>
    <div><b>STEP 04</b><h3>ចូលធ្វើការ</h3><p>យើងដោះស្រាយនីតិវិធីស្ថានភាពស្នាក់នៅ និងទិដ្ឋាការនៅកន្លែងតែមួយ។</p></div>
    <div><b>STEP 05</b><h3>ការតាំងលំនៅ</h3><p>យើងតាមដានជីវភាព និងការងារបន្ទាប់ពីចូលធ្វើការ ដើម្បីឱ្យនៅធ្វើការបានយូរអង្វែង។</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_KM = ['ការណែនាំមុនពេលចូលប្រទេស', 'ការទទួល និងជូនដំណើរនៅព្រលានយន្តហោះ', 'ជំនួយលើលំនៅដ្ឋាន និងកិច្ចសន្យាចាំបាច់សម្រាប់ជីវភាព', 'ការណែនាំអំពីជីវភាពរស់នៅប្រទេសជប៉ុន', 'ការអមដំណើរទៅធ្វើនីតិវិធីរដ្ឋបាល', 'ឱកាសរៀនភាសាជប៉ុន', 'ការទទួលការពិគ្រោះ និងបណ្តឹង', 'ការលើកកម្ពស់ការផ្លាស់ប្តូរជាមួយជនជាតិជប៉ុន', 'ការគាំទ្រការប្តូរការងារ (ឧ. ករណីកាត់បន្ថយបុគ្គលិក)', 'ការសម្ភាសន៍ទៀងទាត់ និងរបាយការណ៍ទៅអាជ្ញាធរ'];
  const FAQ_TG_KM = [
    ['តើកម្មសិក្សាបច្ចេកទេស និងកម្មករជំនាញជាក់លាក់ ខុសគ្នាយ៉ាងដូចម្តេច?', '<p>កម្មសិក្សាបច្ចេកទេស គឺជាកម្មវិធីសម្រាប់ជនបរទេសរៀនជំនាញ និងចំណេះដឹងនៅប្រទេសជប៉ុន។ កម្មករជំនាញជាក់លាក់ គឺជាស្ថានភាពស្នាក់នៅសម្រាប់ទទួលយកធនធានមនុស្សបរទេសដែលអាចធ្វើការបានភ្លាមៗ ក្នុងវិស័យដែលខ្វះកម្លាំងពលកម្ម។</p><p>កម្មវិធីថ្មី “ការងារសម្រាប់អភិវឌ្ឍជំនាញ” (育成就労) ជំនួសកម្មសិក្សាបច្ចេកទេស ហើយកម្មករអាចឡើងទៅកម្មករជំនាញជាក់លាក់បាន។</p><div class="fpath"><span>育成就労 (រហូតដល់ 3 ឆ្នាំ)</span><i>→</i><span>ប្រភេទទី 1 (រហូតដល់ 5 ឆ្នាំ)</span><i>→</i><span class="hl">ប្រភេទទី 2 (បន្តដោយគ្មានកំណត់)</span></div><p>ជាមួយកម្មករជំនាញជាក់លាក់ប្រភេទទី 2 អាចធ្វើការរយៈពេលយូរ ហើយប្តីឬប្រពន្ធ និងកូនអាចមករស់នៅជាមួយបាន។</p>'],
    ['តើត្រូវចំណាយពេលប៉ុន្មាន ដើម្បីជ្រើសរើសកម្មករជំនាញជាក់លាក់?', 'ជាធម្មតាប្រហែល 1–3 ខែ សម្រាប់បេក្ខជនដែលរស់នៅប្រទេសជប៉ុន និងប្រហែល 3–6 ខែ នៅពេលជ្រើសរើសពីបរទេស។ វាអាស្រ័យលើការងារ និងស្ថានភាពស្នាក់នៅរបស់បេក្ខជន។'],
    ['តើភាសាជប៉ុនរបស់ពួកគេល្អកម្រិតណា?', 'កម្មករជំនាញជាក់លាក់បានប្រឡងជាប់ការប្រឡងភាសាជប៉ុន និងការប្រឡងជំនាញ ហើយអាចទំនាក់ទំនងបានតាមតម្រូវការសម្រាប់ការងារប្រចាំថ្ងៃ។'],
    ['តើឧស្សាហកម្មណាខ្លះអាចជ្រើសរើសបាន?', 'វិស័យទាំង 19 ដែលកម្មវិធីអនុញ្ញាត រួមមាន ផលិតកម្ម សំណង់ ផលិតម្ហូបអាហារ សេវាភោជនីយដ្ឋាន ដឹកជញ្ជូន (អ្នកបើកបរ) និងឃ្លាំងស្តុកទំនិញ។'],
    ['តើពួកគេអាចធ្វើការបានប៉ុន្មានឆ្នាំ?', 'កម្មករជំនាញជាក់លាក់ប្រភេទទី 1 អនុញ្ញាតឱ្យធ្វើការសរុបរហូតដល់ 5 ឆ្នាំ។ អ្នកដែលបំពេញលក្ខខណ្ឌអាចផ្លាស់ទៅប្រភេទទី 2 ដែលមិនមានកំណត់លើការបន្ត។'],
    ['តើការគាំទ្របន្ទាប់ពីជ្រើសរើស ជាកាតព្វកិច្ចឬទេ?', 'បាទ/ចាស។ ក្រុមហ៊ុនដែលទទួលយកកម្មករជំនាញជាក់លាក់ មានកាតព្វកិច្ចតាមច្បាប់ក្នុងការផ្តល់ការគាំទ្រ។ BIGLIGHT ផ្តល់ការគាំទ្រជីវភាព និងដោះស្រាយនីតិវិធីនានា។'],
    ['តើអាចជ្រើសរើសដោយផ្ទាល់ពីបរទេសបានទេ?', 'បាន។ យើងគាំទ្រគ្រប់យ៉ាង ចាប់ពីការសម្ភាសន៍ រហូតដល់នីតិវិធីចូលប្រទេស។'],
    ['តើខ្ញុំអាចសុំយោបល់ជាមុនសិនបានទេ?', 'ពិតណាស់។ សូមទាក់ទងមកយើងដោយសេរី ទោះបីអ្នកគ្រាន់តែចង់ពិភាក្សាអំពីការខ្វះកម្លាំងពលកម្ម ឬផែនការជ្រើសរើសក៏ដោយ។'],
  ];
  const tokutei = () => pg({ title: 'ការជ្រើសរើស និងការគាំទ្រកម្មករជំនាញជាក់លាក់ | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'តើកម្មករជំនាញជាក់លាក់ (特定技能) ជាអ្វី? ប្រភេទទី 1 និងទី 2 ការប្រៀបធៀបជាមួយកម្មសិក្សាបច្ចេកទេស និងកម្មវិធីថ្មី 育成就労 ព្រមទាំងការគាំទ្រជាកាតព្វកិច្ចទាំង 10 ដែល BIGLIGHT ទទួលបន្ទុក ក្នុងនាមជាអង្គការគាំទ្រដែលបានចុះបញ្ជី។', body: `
${pageHead('Specified Skilled Worker', 'កម្មករជំនាញជាក់លាក់', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'កម្មករជំនាញជាក់លាក់កំពុងធ្វើការ')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">ធនធានមនុស្សបរទេសដែលធ្វើការបានភ្លាមៗ<br>សម្រាប់កន្លែងធ្វើការដែលខ្វះបុគ្គលិក។</p>
  <p class="lead16">កម្មករជំនាញជាក់លាក់ (特定技能) គឺជាស្ថានភាពស្នាក់នៅសម្រាប់កម្មករបរទេស ដែលមានជំនាញ និងភាសាជប៉ុនកម្រិតជាក់លាក់មួយ ក្នុងវិស័យទាំង 19 ដែលកំពុងខ្វះកម្លាំងពលកម្មធ្ងន់ធ្ងរ។ BIGLIGHT ទទួលបន្ទុកគ្រប់យ៉ាង ចាប់ពីការណែនាំបេក្ខជន នីតិវិធីទិដ្ឋាការ រហូតដល់ការគាំទ្របន្ទាប់ពីចូលធ្វើការ។</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">តើកម្មករជំនាញជាក់លាក់<br>ជាអ្វី?</h2><div class="txt"><p>ស្ថានភាពស្នាក់នៅដែលបានចាប់ផ្តើមក្នុងខែមេសា ឆ្នាំ 2019 សម្រាប់កម្មករបរទេសដែលអាចធ្វើការបានភ្លាមៗ ក្នុងវិស័យដែលខ្វះកម្លាំងពលកម្ម។</p></div></div>
  <ul class="sysck">
    <li>ស្ថានភាពស្នាក់នៅសម្រាប់ធ្វើការក្នុង <b>វិស័យទាំង 19</b> ដែលខ្វះកម្លាំងពលកម្មធ្ងន់ធ្ងរ (ថែទាំ សំណង់ ផលិតកម្មឧស្សាហកម្ម ផលិតម្ហូបអាហារ សេវាភោជនីយដ្ឋាន ដឹកជញ្ជូន និងផ្សេងៗទៀត)</li>
    <li><b>កម្មករជំនាញជាក់លាក់ប្រភេទទី 1</b>៖ បានប្រឡងជាប់ការប្រឡងជំនាញ និងភាសាជប៉ុន។ សរុបរហូតដល់ 5 ឆ្នាំ</li>
    <li><b>កម្មករជំនាញជាក់លាក់ប្រភេទទី 2</b>៖ កម្មករដែលមានជំនាញខ្ពស់។ មិនមានកំណត់លើការបន្ត ហើយសមាជិកគ្រួសារអាចមករស់នៅជាមួយបាន ប្រសិនបើបំពេញលក្ខខណ្ឌ</li>
    <li>អ្នកដែលបានបញ្ចប់កម្មសិក្សាបច្ចេកទេសប្រភេទទី 2 ដោយល្អ អាចផ្លាស់ប្តូរដោយមិនចាំបាច់ប្រឡង ហើយអតីតកម្មសិក្សាការីដែលបានត្រឡប់ទៅស្រុកវិញ ក៏អាចត្រូវបានអញ្ជើញមកវិញបានដែរ</li>
    <li>ចាប់ពីខែមេសា ឆ្នាំ 2027 “ការងារសម្រាប់អភិវឌ្ឍជំនាញ” (育成就労) នឹងជំនួសកម្មសិក្សាបច្ចេកទេស ហើយអ្នកដែលបញ្ចប់វាក៏អាចផ្លាស់ទៅកម្មករជំនាញជាក់លាក់បានដែរ</li>
    <li>និយោជកមានកាតព្វកិច្ចគាំទ្រចំនួន 10 ដែលអាចប្រគល់ទាំងស្រុងទៅឱ្យអង្គការគាំទ្រដែលបានចុះបញ្ជី (BIGLIGHT)</li>
  </ul>
  <h3 class="ctitle">ការប្រៀបធៀបកម្មវិធី</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>កម្មសិក្សាបច្ចេកទេស</th><th>育成就労 (ថ្មី)</th><th class="hl">ប្រភេទទី 1</th><th class="hl2">ប្រភេទទី 2</th></tr></thead>
    <tbody>
      <tr><th>គោលបំណង</th><td>ការរួមចំណែកអន្តរជាតិ តាមរយៈការផ្ទេរជំនាញ</td><td>អភិវឌ្ឍ និងធានាធនធានមនុស្សកម្រិតប្រភេទទី 1</td><td class="hl">ធនធានមនុស្សធ្វើការបានភ្លាមៗ សម្រាប់វិស័យខ្វះបុគ្គលិក</td><td class="hl2">រក្សាធនធានមនុស្សជំនាញខ្ពស់រយៈពេលយូរ</td></tr>
      <tr><th>ចាប់ផ្តើម</th><td>1993<br><small>ផ្លាស់ទៅ 育成就労 ចាប់ពីឆ្នាំ 2027</small></td><td>ខែមេសា ឆ្នាំ 2027</td><td class="hl">ខែមេសា ឆ្នាំ 2019</td><td class="hl2">ខែមេសា ឆ្នាំ 2019<br><small>ពង្រីកវិស័យក្នុងឆ្នាំ 2023</small></td></tr>
      <tr><th>រយៈពេលស្នាក់នៅ</th><td>រហូតដល់ 5 ឆ្នាំ</td><td>ជាគោលការណ៍ 3 ឆ្នាំ</td><td class="hl">សរុប 5 ឆ្នាំ</td><td class="hl2">បន្តដោយគ្មានកំណត់</td></tr>
      <tr><th>ការប្រឡងពេលចូល</th><td>គ្មាន<br><small>តម្រូវភាសាជប៉ុនតែសម្រាប់ការថែទាំ</small></td><td>គ្មាន<br><small>តម្រូវភាសាជប៉ុនក្នុងវិស័យមួយចំនួន</small></td><td class="hl">ការប្រឡងជំនាញ និងភាសាជប៉ុន<br><small>លើកលែងក្រោយបញ្ចប់កម្មសិក្សាបច្ចេកទេសប្រភេទទី 2</small></td><td class="hl2">ការប្រឡងប្រភេទទី 2 នៃវិស័យ និងបទពិសោធន៍ការងារ</td></tr>
      <tr><th>ការប្តូរការងារ</th><td>ជាគោលការណ៍មិនអនុញ្ញាត</td><td>អាចធ្វើបានក្រោមលក្ខខណ្ឌមួយចំនួន</td><td class="hl">អាចធ្វើបានក្នុងប្រភេទការងារដូចគ្នា</td><td class="hl2">អាចធ្វើបានក្នុងប្រភេទការងារដូចគ្នា</td></tr>
      <tr><th>គ្រួសារ</th><td>មិនអនុញ្ញាត</td><td>មិនអនុញ្ញាត</td><td class="hl">ជាគោលការណ៍មិនអនុញ្ញាត</td><td class="hl2">អនុញ្ញាត<br><small>ប្តីឬប្រពន្ធ និងកូន</small></td></tr>
      <tr><th>អ្នកផ្តល់ការគាំទ្រ</th><td>អង្គការត្រួតពិនិត្យ</td><td>អង្គការគាំទ្រត្រួតពិនិត្យ</td><td class="hl">អង្គការគាំទ្រដែលបានចុះបញ្ជី</td><td class="hl2">គ្មានកាតព្វកិច្ចគាំទ្រ</td></tr>
    </tbody>
  </table></div>
  <p class="src">ប្រភព៖ ផ្អែកលើ “ទិដ្ឋភាពទូទៅនៃប្រព័ន្ធសម្រាប់កម្មករបរទេស” របស់ទីភ្នាក់ងារសេវាអន្តោប្រវេសន៍ប្រទេសជប៉ុន។ ច្បាប់អាចផ្លាស់ប្តូរ សូមពិនិត្យការផ្សព្វផ្សាយចុងក្រោយរបស់ទីភ្នាក់ងារ។</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">យើងទទួលបន្ទុកការគាំទ្រ<br>ជាកាតព្វកិច្ចទាំងអស់<br>ក្នុងនាមជាអង្គការគាំទ្រ<br>ដែលបានចុះបញ្ជី។</h2><div class="txt"><p>ការគាំទ្រទាំង 10 ដែលច្បាប់តម្រូវ ផ្តល់ជូនជាភាសាកំណើតរបស់កម្មករ (វៀតណាម ឥណ្ឌូណេស៊ី មីយ៉ាន់ម៉ា នេប៉ាល់)។</p></div></div>
  <div class="sup10">
    ${SUP10_KM.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">បណ្តាញជ្រើសរើស<br>ផ្ទាល់ខ្លួនរបស់យើង</h2><div class="txt"><p>យើងដំណើរការគេហទំព័រជាភាសាកំណើត និងសិក្ខាសាលាឥតគិតថ្លៃ សម្រាប់មនុស្សមកពីវៀតណាម និងឥណ្ឌូណេស៊ី ដោយភ្ជាប់ទំនាក់ទំនងផ្ទាល់ជាមួយកម្មករដែលមានគោលដៅទៅកម្មករជំនាញជាក់លាក់ប្រភេទទី 2។</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_KM)}
${contactBox()}
` });

  const FAQ_EN_KM = [
    ['តើវិស្វករ / អ្នកជំនាញ និងកម្មករជំនាញជាក់លាក់ ខុសគ្នាយ៉ាងដូចម្តេច?', 'ទិដ្ឋាការ “វិស្វករ / ចំណេះដឹងមនុស្សសាស្ត្រ / សេវាអន្តរជាតិ” គឺសម្រាប់អ្នកបញ្ចប់ការសិក្សាថ្នាក់សាកលវិទ្យាល័យ និងអ្នកមានចំណេះដឹងឯកទេស។ ពួកគេធ្វើការងារជំនាញ ដោយប្រើប្រាស់ជំនាញ ឬភាសារបស់ពួកគេ មិនមែនការងារសាមញ្ញទេ។ សមាជិកគ្រួសារអាចមករស់នៅជាមួយបាន ហើយអាចជ្រើសរើសពួកគេជាអ្នកគ្រប់គ្រងនាពេលអនាគត។'],
    ['តើពួកគេអាចធ្វើការងារអ្វីខ្លះ?', 'ការងារជំនាញផ្នែក IT (វិស្វករប្រព័ន្ធ អ្នកសរសេរកម្មវិធី) ផលិតកម្ម និងវិស្វកម្ម (រចនាម៉ាស៊ីន វិស្វកម្មផលិតកម្ម ការគ្រប់គ្រងគុណភាព) អាជីវកម្ម (ពាណិជ្ជកម្ម ការលក់ក្រៅប្រទេស) និងភាសា (បកប្រែផ្ទាល់មាត់ បកប្រែឯកសារ)។'],
    ['តើភាសាជប៉ុនរបស់ពួកគេល្អកម្រិតណា?', 'ភាគច្រើនមានកម្រិត JLPT N2 ឬខ្ពស់ជាងនេះ។ យើងណែនាំមនុស្សដែលអាចសន្ទនាផ្នែកអាជីវកម្ម និងទំនាក់ទំនងផ្ទៃក្នុងបាន។'],
    ['តើត្រូវការសញ្ញាបត្រឬទេ?', 'ជាគោលការណ៍ ត្រូវការសញ្ញាបត្រសាកលវិទ្យាល័យ។ យើងក៏ណែនាំអ្នកបញ្ចប់ការសិក្សាពីសាលាវិជ្ជាជីវៈជប៉ុនផងដែរ។ ទំនាក់ទំនងរវាងមុខវិជ្ជាដែលបានសិក្សា និងការងារត្រូវបានពិនិត្យ ដូច្នេះយើងជួយអ្នកកំណត់ការងារឱ្យច្បាស់មុនពេលជ្រើសរើស។'],
    ['តើថ្លៃសេវាកើតឡើងនៅពេលណា?', 'យើងគិតថ្លៃតែនៅពេលជ្រើសរើសបានជោគជ័យ។ មិនមានការចំណាយទេ រហូតដល់មានការជ្រើសរើស។'],
  ];
  const engineer = () => pg({ title: 'ការណែនាំវិស្វករ / អ្នកជំនាញ (技人国) | BIGLIGHT Co., Ltd.', desc: 'លក្ខខណ្ឌ រយៈពេលស្នាក់នៅ និងភាពខុសគ្នាពីកម្មករជំនាញជាក់លាក់ នៃទិដ្ឋាការ “វិស្វករ / ចំណេះដឹងមនុស្សសាស្ត្រ / សេវាអន្តរជាតិ” (技人国)។ BIGLIGHT ណែនាំវិស្វករ អ្នករចនា អ្នកបកប្រែ និងបុគ្គលិកពាណិជ្ជកម្ម ដោយគិតថ្លៃតែនៅពេលជ្រើសរើសបានជោគជ័យ។', body: `
${pageHead('Engineer', 'វិស្វករ / អ្នកជំនាញ', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'វិស្វករកំពុងគូរប្លង់ដោយប្រើ CAD')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">អ្នកជំនាញដែលមានចំណេះដឹងឯកទេស<br>និងគំនិតអន្តរជាតិ។</p>
  <p class="lead16">“វិស្វករ / ចំណេះដឹងមនុស្សសាស្ត្រ / សេវាអន្តរជាតិ” (技術・人文知識・国際業務 ដែលគេស្គាល់ថា 技人国 ឬ Gijinkoku) គឺជាទិដ្ឋាការការងារ សម្រាប់ប្រើប្រាស់ចំណេះដឹង និងជំនាញភាសាដែលបានរៀននៅសាកលវិទ្យាល័យ ឬសាលាវិជ្ជាជីវៈ។ អ្នកកាន់ទិដ្ឋាការនេះធ្វើការងារជំនាញ មិនមែនការងារសាមញ្ញទេ។</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">តើទិដ្ឋាការ<br>វិស្វករ / អ្នកជំនាញ ជាអ្វី?</h2><div class="txt"><p>ទិដ្ឋាការការងារដែលជនបរទេសប្រើប្រាស់ច្រើនបំផុតនៅប្រទេសជប៉ុន សម្រាប់អ្នកជំនាញដែលប្រើចំណេះដឹងឯកទេស ឬជំនាញភាសា។</p></div></div>
  <div class="vcat">
    <div><b>វិស្វកម្ម</b><small>技術</small><p>ការងារដែលតម្រូវឱ្យមានចំណេះដឹងវិទ្យាសាស្ត្រធម្មជាតិ ដូចជាវិទ្យាសាស្ត្រ និងវិស្វកម្ម</p><span>ឧ. វិស្វករប្រព័ន្ធ រចនាម៉ាស៊ីន CAD វិស្វកម្មផលិតកម្ម</span></div>
    <div><b>មនុស្សសាស្ត្រ</b><small>人文知識</small><p>ការងារដែលតម្រូវឱ្យមានចំណេះដឹងផ្នែកច្បាប់ សេដ្ឋកិច្ច សង្គមវិទ្យា និងមនុស្សសាស្ត្រផ្សេងទៀត</p><span>ឧ. គណនេយ្យ ផែនការលក់ ទីផ្សារ កិច្ចការទូទៅ</span></div>
    <div><b>សេវាអន្តរជាតិ</b><small>国際業務</small><p>ការងារដែលតម្រូវឱ្យមានការគិត ឬអារម្មណ៍ផ្អែកលើវប្បធម៌បរទេស</p><span>ឧ. បកប្រែផ្ទាល់មាត់ បកប្រែឯកសារ ពាណិជ្ជកម្មក្រៅប្រទេស បង្រៀនភាសា ការរចនា</span></div>
  </div>
  <ul class="sysck">
    <li><b>ការសិក្សា / បទពិសោធន៍</b>៖ បញ្ចប់ការសិក្សាពីសាកលវិទ្យាល័យ (រួមទាំងមហាវិទ្យាល័យរយៈពេលខ្លី) ឬសាលាវិជ្ជាជីវៈជប៉ុន ក្នុងមុខជំនាញពាក់ព័ន្ធ។ បើគ្មានសញ្ញាបត្រ ត្រូវមានបទពិសោធន៍ការងារ 10 ឆ្នាំឡើងទៅ (3 ឆ្នាំឡើងទៅសម្រាប់សេវាអន្តរជាតិ)</li>
    <li><b>រយៈពេលស្នាក់នៅ</b>៖ 5 ឆ្នាំ 3 ឆ្នាំ 1 ឆ្នាំ ឬ 3 ខែ។ មិនមានកំណត់លើការបន្ត</li>
    <li><b>គ្រួសារ</b>៖ ប្តីឬប្រពន្ធ និងកូនអាចរស់នៅជាមួយបាន ដោយទិដ្ឋាការ “អ្នកនៅក្នុងបន្ទុក” (家族滞在)</li>
    <li><b>ប្រាក់ខែ</b>៖ យ៉ាងហោចណាស់ស្មើនឹងអ្វីដែលជនជាតិជប៉ុនទទួលបាន សម្រាប់ការងារដូចគ្នា</li>
    <li><b>ចំណាំ</b>៖ មិនអនុញ្ញាតឱ្យធ្វើតែការងារសាមញ្ញ (ដូចជាការងារខ្សែសង្វាក់ផលិតកម្មក្នុងរោងចក្រ) ដែលមិនត្រូវការចំណេះដឹងឯកទេសទេ</li>
  </ul>
  <h3 class="ctitle">ភាពខុសគ្នាពីកម្មករជំនាញជាក់លាក់</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">វិស្វករ / អ្នកជំនាញ</th><th>កម្មករជំនាញជាក់លាក់ប្រភេទទី 1</th></tr></thead>
    <tbody>
      <tr><th>ការសិក្សា</th><td class="hl">ជាគោលការណ៍ សាកលវិទ្យាល័យ ឬសាលាវិជ្ជាជីវៈ</td><td>មិនតម្រូវ (ប្រឡងជាប់ការប្រឡងជំនាញ និងភាសាជប៉ុន)</td></tr>
      <tr><th>ការងារ</th><td class="hl">ការងារជំនាញ (ការិយាល័យ)</td><td>ភាគច្រើនជាការងារនៅទីតាំង</td></tr>
      <tr><th>រយៈពេលស្នាក់នៅ</th><td class="hl">បន្តដោយគ្មានកំណត់</td><td>សរុប 5 ឆ្នាំ (ប្រភេទទី 2 គ្មានកំណត់)</td></tr>
      <tr><th>គ្រួសារ</th><td class="hl">អនុញ្ញាត</td><td>ជាគោលការណ៍មិនអនុញ្ញាត</td></tr>
      <tr><th>កាតព្វកិច្ចគាំទ្រ</th><td class="hl">គ្មាន</td><td>មាន (10 ចំណុច)</td></tr>
      <tr><th>អាជីព</th><td class="hl">អាចរីកចម្រើនជាអ្នកគ្រប់គ្រង និងអ្នកដឹកនាំ</td><td>សមាជិកស្នូលនៅទីតាំងការងារ</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ប្រភេទការងារសំខាន់ៗ</h2><div class="txt"><p>យើងវាយតម្លៃបទពិសោធន៍ សមត្ថភាពភាសាជប៉ុន និងជំនាញ ដើម្បីស្នើបុគ្គលដែលសមស្រប។</p></div></div>
  <div class="jobs4">
    <div><h3>IT / ប្រព័ន្ធ<small>IT</small></h3><p>វិស្វករប្រព័ន្ធ / អ្នកសរសេរកម្មវិធី / វិស្វករហេដ្ឋារចនាសម្ព័ន្ធ / វិស្វករវេប</p></div>
    <div><h3>ផលិតកម្ម / វិស្វកម្ម<small>Engineering</small></h3><p>រចនាម៉ាស៊ីន / ប្រតិបត្តិករ CAD / វិស្វកម្មផលិតកម្ម / ការគ្រប់គ្រងគុណភាព / ការថែទាំ</p></div>
    <div><h3>ការិយាល័យ / ការលក់<small>Business</small></h3><p>រដ្ឋបាលពាណិជ្ជកម្ម / ការលក់ក្រៅប្រទេស / ផែនការលក់ / គណនេយ្យ និងកិច្ចការទូទៅ</p></div>
    <div><h3>បកប្រែផ្ទាល់មាត់ / បកប្រែឯកសារ<small>Language</small></h3><p>អ្នកបកប្រែផ្ទាល់មាត់ / អ្នកបកប្រែឯកសារ / អ្នកសម្របសម្រួលបុគ្គលិកបរទេស</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_KM)}
${contactBox()}
` });

  // ---------- RECRUIT ----------
  const recruit = () => pg({ title: 'ឱកាសការងារ៖ ភ្ជាប់ធនធានមនុស្សបរទេស និងក្រុមហ៊ុនជប៉ុន | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'មកធ្វើការជាមួយ BIGLIGHT នៅទីក្រុង Nagoya។ យើងកំពុងជ្រើសរើសបុគ្គលិកលក់សម្រាប់ក្រុមហ៊ុន បុគ្គលិកថែរក្សាអតិថិជន និងបុគ្គលិកគាំទ្របុគ្គលិកបរទេស។ ស្វាគមន៍គ្រប់សញ្ជាតិ រួមទាំងមនុស្សមកពីឥណ្ឌូណេស៊ី នេប៉ាល់ និងប្រទេសផ្សេងទៀត។', body: `
${require('../opening.cjs').html(["ការប្រឈម", "ការងារជាក្រុម", "ការច្នៃប្រឌិត"],"មកភ្ជាប់ប្រទេសជប៉ុន ជាមួយពិភពលោក ជាមួយយើង។")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>ការប្រឈម</b><i aria-hidden="true">×</i><b>ការងារជាក្រុម</b><i aria-hidden="true">×</i><b>ការច្នៃប្រឌិត</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">ឱកាសការងារ: </span> <span class="ln">មកភ្ជាប់ប្រទេសជប៉ុន</span> <span class="ln">ជាមួយពិភពលោក</span> <span class="ln">ជាមួយយើង។</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="រូបថតជាក្រុមរបស់ក្រុមការងារ BIGLIGHT" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">យើងភ្ជាប់អ្នកដែលចង់ធ្វើការនៅប្រទេសជប៉ុន ជាមួយក្រុមហ៊ុនដែលត្រូវការកម្លាំងពលកម្ម <span class="rc-mk">ដោយទំនុកចិត្ត</span>។</p>
    <p class="rc-in">នេះហើយជាការងាររបស់ BIGLIGHT។</p>
    <p class="rc-in">វៀតណាម ឥណ្ឌូនេស៊ី មីយ៉ាន់ម៉ា នេប៉ាល់។</p>
    <p class="rc-in">ទោះប្រទេសខុសគ្នា <span class="rc-mk">ក្តីកង្វល់របស់អ្នកធ្វើការ</span>គឺដូចគ្នា។</p>
    <p class="rc-in">ភាសា បែបបទ ជីវិតប្រចាំថ្ងៃ។ យើងជម្នះវាជាមួយគ្នា ម្តងមួយៗ។</p>
    <p class="rc-in">ដោយសារជាក្រុមហ៊ុនវ័យក្មេង <span class="rc-mk">សំណើរបស់ម្នាក់ៗក្លាយជាការពិតយ៉ាងឆាប់រហ័ស</span>។</p>
    <p class="rc-in">ពេលមានបញ្ហា យើងជួយគ្នាទៅវិញទៅមក ហើយការខិតខំនិងលទ្ធផលត្រូវបានវាយតម្លៃដោយយុត្តិធម៌។</p>
    <p class="rc-in">មិនគិតពីសញ្ជាតិ ឬបទពិសោធន៍ពីមុនឡើយ។</p>
    <p class="rc-in">សម្រាប់អ្នកដែលចង់ប្រឈម សូមមកធ្វើ<span class="rc-mk">ការងារដែលភ្ជាប់ប្រទេសជប៉ុននិងពិភពលោក</span>ជាមួយគ្នា។</p>
    <div class="rc-nat"><span><strong>ស្វាគមន៍គ្រប់សញ្ជាតិ — ជប៉ុន វៀតណាម ឥណ្ឌូណេស៊ី នេប៉ាល់ និងប្រទេសផ្សេងទៀត។</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>ការពិពណ៌នាការងារ</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>សំឡេងពីក្រុមការងារ</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">រឿងបីយ៉ាង<br>ដែលក្រុមការងាររបស់យើង<br>ឱ្យតម្លៃបំផុត។</h2></div>
      <p>ការិយាល័យកណ្តាលនៅ Nagoya និងការិយាល័យ Kanto ធ្វើការរួមគ្នារាល់ថ្ងៃ។</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>ការប្រឈម</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>ការងារជាក្រុម</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>ការច្នៃប្រឌិត</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>ការប្រឈម</h3><p>យើងបន្តប្រឈមមុខនឹងបញ្ហាថ្មីៗ ដោយមិនខ្លាចការផ្លាស់ប្តូរ។ យើងប្តូរការបរាជ័យទៅជាមេរៀន ហើយបន្តឈានទៅមុខ។ ដោយសារយើងជាក្រុមហ៊ុនវ័យក្មេង គំនិតរបស់មនុស្សម្នាក់ៗក្លាយជាការពិតបានយ៉ាងឆាប់រហ័ស។</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>ការងារជាក្រុម</h3><p>យើងធ្វើការរួមគ្នា ដើម្បីបង្កើតលទ្ធផលធំជាងមុន។ យើងឈ្នះជាក្រុម មិនមែនតែម្នាក់ឯងទេ។ យើងជួយគ្នាទៅវិញទៅមកនៅពេលមានការលំបាក ហើយការខិតខំ និងលទ្ធផលត្រូវបានទទួលស្គាល់យ៉ាងត្រឹមត្រូវ។</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>ការច្នៃប្រឌិត</h3><p>យើងមិនដែលពេញចិត្តនឹងស្ថានភាពបច្ចុប្បន្នទេ។ ថ្ងៃនេះ យើងបង្កើតវិធីដែលល្អជាងម្សិលមិញ។</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">សំឡេងពីក្រុមការងារ</h2><p>សមាជិក BIGLIGHT និយាយអំពីការងាររបស់ពួកគេ។</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nong Thanh Hung" loading="lazy"></div>
        <div class="tx"><h3>ខ្ញុំទទួលបន្ទុកការស្នើទៅក្រុមហ៊ុន ការណែនាំការងារ និងការតាមដានបន្ទាប់ពីចូលធ្វើការ។</h3>
          <div class="mt"><b>ឆ្នាំទី 4</b><span>Manager</span></div><div class="nm">Nong Thanh Hung</div>
          <p>អ្វីដែលខ្ញុំចូលចិត្តក្នុងការងារនេះ គឺខ្ញុំអាចធ្វើការងារជាច្រើនប្រភេទ ហើយមានអារម្មណ៍ថាខ្លួនឯងកំពុងរីកចម្រើន។ ក្រុមការងារមានវ័យក្មេង និងសកម្ម ហើយយើងជួយគ្នាទៅវិញទៅមកនៅពេលមានការលំបាក។ ការខិតខំ និងលទ្ធផលត្រូវបានទទួលស្គាល់យ៉ាងត្រឹមត្រូវ ដូច្នេះការងារមានន័យណាស់។ នេះជាក្រុមហ៊ុនដ៏ល្អសម្រាប់អ្នកដែលចង់សាកល្បងរឿងថ្មីៗ និងទទួលខុសត្រូវ។ តោះរីកចម្រើនជាមួយគ្នា និងកសាងអនាគតរបស់ BIGLIGHT។</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>ខ្ញុំទទួលបន្ទុកការស្នើបេក្ខជនទៅក្រុមហ៊ុន ការគាំទ្រការជ្រើសរើស និងការតាមដានបន្ទាប់ពីចូលធ្វើការ។</h3>
          <div class="mt"><b>ឆ្នាំទី 6</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>ការទទួលបានការអរគុណពីទាំងក្រុមហ៊ុន និងអ្នកស្វែងរកការងារ គឺជារឿងដែលមានន័យខ្លាំងណាស់។ នៅ BIGLIGHT ខ្ញុំអាចប្រើបទពិសោធន៍របស់ខ្ញុំ ហើយក៏អាចធ្វើការងារថ្មីៗផងដែរ។ វាងាយស្រួលក្នុងការសួរសំណួរ ហើយយើងរីកចម្រើនតាមរយៈការធ្វើការជាមួយគ្នា។ ការងារនេះសមស្របសម្រាប់អ្នកដែលចូលចិត្តជួបមនុស្ស និងធ្វើសកម្មភាពដើម្បីអ្នកដទៃ។ តោះប្រមូលបទពិសោធន៍ជាមួយគ្នា ហើយគាំទ្រមនុស្សជាច្រើនដែលកំពុងបោះជំហានថ្មី។</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Le The Quang" loading="lazy"></div>
        <div class="tx"><h3>ខ្ញុំគាំទ្រជីវភាពប្រចាំថ្ងៃរបស់កម្មករជំនាញជាក់លាក់ និងវិស្វករ ហើយសម្របសម្រួលជាមួយក្រុមហ៊ុន។</h3>
          <div class="mt"><b>ឆ្នាំទី 2 និស្សិតទើបបញ្ចប់ការសិក្សា</b><span>Sales</span></div><div class="nm">Le The Quang</div>
          <p>នៅពេលខ្ញុំឃើញកម្មករបរទេសធ្វើការនៅប្រទេសជប៉ុនដោយចិត្តស្ងប់ ខ្ញុំមានអារម្មណ៍ថាការងារនេះមានអត្ថន័យ។ សហការីជាន់ខ្ពស់បានបង្រៀនខ្ញុំយ៉ាងយកចិត្តទុកដាក់ ដូច្នេះខ្ញុំអាចរៀនការងារដោយមិនបារម្ភ។ មានសមាជិកវ័យក្មេងច្រើន ហើយជាកន្លែងធ្វើការដ៏រីករាយ ដែលងាយស្រួលចែករំលែកមតិ។ ខ្ញុំសូមណែនាំការងារនេះដល់អ្នកដែលចូលចិត្តគាំទ្រអ្នកដទៃ ឬចង់រីកចម្រើនដោយប្រើភាសាជប៉ុន។ តោះរៀនជាមួយគ្នា ហើយសាកល្បងរឿងថ្មីៗយ៉ាងសកម្ម។</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="មុន">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="បន្ទាប់">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">ផ្លូវអាជីព</h2><p>បន្ទាប់ពីចូលក្រុមហ៊ុន រៀងរាល់ឆ្នាំតួនាទីរបស់អ្នកនឹងកាន់តែទូលំទូលាយ៖ ចាប់ផ្តើមពីមូលដ្ឋាននៃការជ្រើសរើសបុគ្គលិក បន្ទាប់មកជាអ្នកទទួលបន្ទុកចម្បងរបស់អតិថិជន រួចបន្តទៅការស្វែងរកអតិថិជនថ្មី និងទីផ្សារ។</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>ឆ្នាំទី១</b></div><h3>រៀនមូលដ្ឋាននៃការជ្រើសរើសបុគ្គលិក</h3><p>អ្នកទទួលបន្ទុកការងារជ្រើសរើសបុគ្គលិក ព្រមទាំងរៀនពីដំបូងអំពីឯកសារដែលត្រូវការសម្រាប់ការដាក់ពាក្យ និងការចូលក្រុមហ៊ុន។</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>ឆ្នាំទី២</b></div><h3>ក្លាយជាអ្នកទទួលបន្ទុកចម្បងរបស់អតិថិជន</h3><p>អ្នករៀនអំពីការគ្រប់គ្រងអាជីវកម្ម ហើយត្រូវបានប្រគល់ឱ្យទទួលបន្ទុកចម្បងលើក្រុមហ៊ុនអតិថិជន។</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>ឆ្នាំទី៣</b></div><h3>អតិថិជនថ្មី និងទីផ្សារ</h3><p>អ្នកសាកល្បងស្វែងរកអតិថិជនថ្មី និងការងារទីផ្សារ។</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>BIGLIGHT តាមរយៈតួលេខ</h2><small>* សមាជិកសហគមន៍៖ ចំនួនសមាជិកសរុបនៃសហគមន៍បណ្តាញសង្គមដែលយើងគ្រប់គ្រង (មនុស្សម្នាក់អាចនៅក្នុងក្រុមច្រើន)។ ចំនួនកម្មករដែលបានណែនាំ និងក្រុមហ៊ុនដៃគូ គិតត្រឹមខែធ្នូ ឆ្នាំ 2026</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>សមាជិកសហគមន៍</span><b>500,000<i>+</i></b></div><div class="rc-in"><span>កម្មករដែលបានណែនាំ</span><b>600<i>+</i></b></div><div class="rc-in"><span>ក្រុមហ៊ុនដៃគូ</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">ការពិពណ៌នាការងារ</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>មុខតំណែង</dt><dd class="pos"><span><b>① បុគ្គលិកលក់សម្រាប់ក្រុមហ៊ុន (B2B)</b><small>ស្នើសេវាកម្មធនធានមនុស្សទៅក្រុមហ៊ុនជប៉ុន</small></span><span><b>② បុគ្គលិកថែរក្សាអតិថិជន</b><small>តាមដាន និងកសាងទំនាក់ទំនងជាមួយអតិថិជនបច្ចុប្បន្ន</small></span><span><b>③ បុគ្គលិកគាំទ្របុគ្គលិកបរទេស</b><small>គាំទ្រជីវភាព និងការងាររបស់បុគ្គលិកបរទេស</small></span></dd></div>
    <div><dt>ប្រភេទការងារ</dt><dd>ពេញម៉ោង បុគ្គលិកអចិន្ត្រៃយ៍<br>រយៈពេលកិច្ចសន្យា៖ គ្មានកំណត់ពេល</dd></div>
    <div><dt>រយៈពេលសាកល្បង</dt><dd>3 ខែ (លក្ខខណ្ឌការងារដូចគ្នាក្នុងរយៈពេលសាកល្បង)</dd></div>
    <div><dt>កន្លែងធ្វើការ</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (ការិយាល័យកណ្តាល)<br>(វិសាលភាពនៃការផ្លាស់ប្តូរ) ការិយាល័យដែលក្រុមហ៊ុនកំណត់<br>(ហាមជក់បារីក្នុងអគារ)</dd></div>
    <div><dt>វិសាលភាពនៃការផ្លាស់ប្តូរភារកិច្ច</dt><dd>ភារកិច្ចដែលក្រុមហ៊ុនកំណត់</dd></div>
    <div><dt>ម៉ោងធ្វើការ</dt><dd>9:00–18:00 (សម្រាក 1 ម៉ោង)</dd></div>
    <div><dt>ថ្ងៃឈប់សម្រាក</dt><dd>ថ្ងៃសៅរ៍ ថ្ងៃអាទិត្យ និងថ្ងៃបុណ្យជាតិ (ឈប់សម្រាក 2 ថ្ងៃក្នុងមួយសប្តាហ៍)</dd></div>
    <div><dt>ប្រាក់ខែ</dt><dd>ប្រចាំខែ 210,000–350,000 យេន (អាស្រ័យលើបទពិសោធន៍ និងសមត្ថភាព)<br>ប្រាក់រង្វាន់ 2 ដងក្នុងមួយឆ្នាំ</dd></div>
    <div><dt>ប្រាក់ឧបត្ថម្ភ</dt><dd><ul><li>ប្រាក់ឧបត្ថម្ភលំនៅដ្ឋាន៖ 20,000 យេនក្នុងមួយខែ</li><li>ប្រាក់ឧបត្ថម្ភផ្នែកលក់៖ 0–60,000 យេនក្នុងមួយខែ</li><li>បុគ្គលិកផ្នែកលក់៖ ក្រុមហ៊ុនផ្តល់រថយន្ត ឬក្រុមហ៊ុនជួលរថយន្តផ្ទាល់ខ្លួនរបស់អ្នក (ប្រាក់ឧបត្ថម្ភរថយន្ត)</li><li>ថ្លៃធ្វើដំណើរទាំងស្រុង (តាមការចំណាយជាក់ស្តែង)</li><li>កុំព្យូទ័រយួរដៃ និងទូរស័ព្ទដៃរបស់ក្រុមហ៊ុន</li></ul></dd></div>
    <div><dt>អ្នកដែលយើងកំពុងស្វែងរក</dt><dd>គ្រប់សញ្ជាតិ<br>យើងស្វាគមន៍មនុស្សមកពីជប៉ុន វៀតណាម ឥណ្ឌូណេស៊ី នេប៉ាល់ មីយ៉ាន់ម៉ា និងប្រទេសផ្សេងទៀត។ យើងស្វាគមន៍យ៉ាងខ្លាំងចំពោះអ្នកដែលចង់ប្រើភាសាកំណើតរបស់ខ្លួន (ឥណ្ឌូណេស៊ី នេប៉ាល់ ។ល។) នៅកន្លែងធ្វើការ។</dd></div>
    <div><dt>លក្ខខណ្ឌ</dt><dd><ul><li>អាចប្រើ Google Workspace (Docs, Sheets, Forms ។ល។)</li><li>មានការទទួលខុសត្រូវ និងឱ្យតម្លៃលើការងារជាក្រុម</li><li>ជនបរទេស៖ ភាសាជប៉ុន JLPT N2 ឬខ្ពស់ជាងនេះ បញ្ចប់ការសិក្សាពីសាលាវិជ្ជាជីវៈ ឬសាកលវិទ្យាល័យនៅប្រទេសជប៉ុន (ឬស្មើ)</li></ul></dd></div>
    <div><dt>អត្ថប្រយោជន៍</dt><dd><ul><li>ធានារ៉ាប់រងសង្គម ធានារ៉ាប់រងការងារ និងធានារ៉ាប់រងគ្រោះថ្នាក់ការងារ</li><li>ឱកាសដំឡើងតំណែង និងអភិវឌ្ឍអាជីព</li></ul></dd></div>
    <div><dt>របៀបដាក់ពាក្យ</dt><dd>សូមទាក់ទងមកយើងតាមទូរស័ព្ទ ឬទម្រង់ទំនាក់ទំនង។<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">+81-52-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">នេះគឺជាការបកប្រែជាភាសាខ្មែរ។ <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">ការពិពណ៌នាការងារជាភាសាជប៉ុន</a> គឺជាកំណែផ្លូវការ។ ព័ត៌មានផ្ទាល់ខ្លួនដែលអ្នកផ្តល់ឱ្យ ត្រូវបានប្រើសម្រាប់តែការជ្រើសរើសបុគ្គលិកប៉ុណ្ណោះ ស្របតាម <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">គោលការណ៍ឯកជនភាព (ភាសាជប៉ុន)</a> របស់យើង។</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">ដំណើរការជ្រើសរើស</h2><p>ប្រហែល 2–4 សប្តាហ៍ ចាប់ពីការដាក់ពាក្យរហូតដល់ចូលធ្វើការ។</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>ដាក់ពាក្យ</h3><p>ទាក់ទងមកយើងតាមទូរស័ព្ទ ឬទម្រង់។</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>សម្ភាសន៍</h3><p>សម្ភាសន៍ 1–2 ដង នៅការិយាល័យ Nagoya ឬតាមអនឡាញ។</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>ការផ្តល់ការងារ</h3><p>យើងពន្យល់លក្ខខណ្ឌ និងព្រមព្រៀងលើថ្ងៃចាប់ផ្តើមធ្វើការ។</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>ចូលធ្វើការ</h3><p>សហការីជាន់ខ្ពស់បង្រៀនការងារដល់អ្នកផ្ទាល់មួយទល់មួយ។</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">វីដេអូជ្រើសរើសបុគ្គលិក</h2><p>វីដេអូ ៣ នាទីកន្លះ អំពីការងាររបស់ BIGLIGHT និងមួយថ្ងៃរបស់បុគ្គលិកផ្នែកលក់។ (ជាភាសាជប៉ុន)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="វីដេអូអំពីការងាររបស់ BIGLIGHT"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">ដាក់ពាក្យ / ទាក់ទងមកយើង</h2>
  <p>សូមទាក់ទងមកយើងតាមទូរស័ព្ទ ឬទម្រង់ទំនាក់ទំនង។</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">+81-52-908-7944</a><a class="rc-btn g" href="${L('contact/index.html') + '?t=job'}"><span>ដាក់ពាក្យ / ទាក់ទងមកយើង</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- CONTACT ----------
  const contact = () => pg({ title: 'ទាក់ទងមកយើង | BIGLIGHT Co., Ltd.', desc: 'ទាក់ទង BIGLIGHT អំពីការជ្រើសរើសកម្មករបរទេសនៅប្រទេសជប៉ុន ភាពជាដៃគូជាមួយអង្គការបញ្ជូនពលករ ឬឱកាសការងារ។ អ្នកអាចសរសេរមកយើងជាភាសាអង់គ្លេស ឬភាសាជប៉ុន។', body: `
${pageHead('Contact', 'ទាក់ទងមកយើង')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">ទូរស័ព្ទ</span><a class="telk" href="tel:+81529087944"><b>+81-52-908-7944</b></a><span class="hr">ថ្ងៃចន្ទ–ថ្ងៃសុក្រ 9:00–18:00 (ម៉ោងជប៉ុន)</span></div>
    អ្នកអាចសរសេរមកយើងជាភាសាអង់គ្លេស ឬភាសាជប៉ុន។ យើងនឹងឆ្លើយតបក្នុងរយៈពេល 3 ថ្ងៃធ្វើការ។
    <p class="tel-sub">កម្មករបរទេសក៏អាចផ្ញើសារមកយើងតាម <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> ឬ <a href="https://m.me/biglight0812">Messenger</a> បានដែរ។</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, ប្រទេសជប៉ុន</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">ប្រភេទសំណួរ<small>ចាំបាច់</small></label><select id="cf-type" name="type"><option value="クメール語サイト：採用の相談（企業）">ការជ្រើសរើសកម្មករបរទេស (សម្រាប់ក្រុមហ៊ុន)</option><option value="クメール語サイト：提携（送り出し機関・学校）">ភាពជាដៃគូ (អង្គការបញ្ជូនពលករ / សាលារៀន)</option><option value="クメール語サイト：求職者・外国人材">អ្នកស្វែងរកការងារ / កម្មករបរទេស</option><option value="クメール語サイト：採用応募（BIGLIGHT）">ដាក់ពាក្យធ្វើការនៅ BIGLIGHT</option><option value="クメール語サイト：その他">ផ្សេងៗ</option></select>
    <label for="cf-co">ក្រុមហ៊ុន / អង្គការ<small class="opt">មិនចាំបាច់</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="ក្រុមហ៊ុន ABC"></div>
    <label for="cf-nm">ឈ្មោះ<small>ចាំបាច់</small></label><div class="fld" data-err="សូមបំពេញចន្លោះនេះ"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="ឈ្មោះរបស់អ្នក" required></div>
    <label for="cf-em">អ៊ីមែល<small>ចាំបាច់</small></label><div class="fld" data-err="សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលដែលត្រឹមត្រូវ"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.com" required></div>
    <label for="cf-tel">ទូរស័ព្ទ (រួមទាំងលេខកូដប្រទេស)<small>ចាំបាច់</small></label><div class="fld" data-err="សូមបំពេញចន្លោះនេះ"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 52 000 0000" required></div>
    <label for="cf-msg">សារ<small>ចាំបាច់</small></label><div class="fld" data-err="សូមបំពេញចន្លោះនេះ"><textarea id="cf-msg" name="message" placeholder="តើអ្នកចង់ពិភាក្សាអំពីអ្វី?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">ផ្ញើ<span class="circ">→</span></button></div>
    <p class="note">យើងគ្រប់គ្រងព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នក ស្របតាម <a href="${r}privacy/index.html" hreflang="ja">គោលការណ៍ឯកជនភាព (ភាសាជប៉ុន)</a> របស់យើង។ អ៊ីមែលបញ្ជាក់ស្វ័យប្រវត្តិត្រូវបានផ្ញើជាភាសាជប៉ុន។</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>សូមអរគុណសម្រាប់សាររបស់អ្នក។</b><p>យើងនឹងឆ្លើយតបក្នុងរយៈពេល 3 ថ្ងៃធ្វើការ។ ប្រសិនបើបន្ទាន់ សូមទូរស័ព្ទមកលេខ +81-52-908-7944។</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'km/index.html': home(),
    'km/about/index.html': about(),
    'km/about/message/index.html': message(),
    'km/about/company/index.html': company(),
    'km/service/index.html': service(),
    'km/service/tokutei-ginou/index.html': tokutei(),
    'km/service/engineer/index.html': engineer(),
    'km/recruit/index.html': recruit(),
    'km/contact/index.html': contact(),
  };
};
