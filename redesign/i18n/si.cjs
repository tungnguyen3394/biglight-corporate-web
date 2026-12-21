// Trang tiếng Sinhala /si/ (2026-12-06). Dịch từ en.cjs; bố cục + class giữ nguyên như bản Anh.
// Sửa câu chữ tiếng Nhật ở build.cjs → nhớ sửa câu tương ứng ở en.cjs, vi.cjs và đây.
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン. Hero h1 + h2.chars giữ tiếng Anh (hiệu ứng tách chữ làm vỡ dấu Sinhala).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS, isLive } = H;
  const r = '/';
  const L = (p) => '/si/' + p;           // đường dẫn trang tiếng Sinhala
  const pg = (o) => page(Object.assign({ lang: 'si', root: r }, o));
  const JA = ' <small class="jao">(ජපන් භාෂාවෙන්)</small>';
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
      <div><div class="en">Contact</div><div class="ja-lb">නොමිලේ උපදෙස්</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">අපගේ සේවා</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">නිතර අසන ප්‍රශ්න</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="ස්මාර්ට් දුරකථනයක ${name}"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="පරිගණකයක ${name}"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- HOME ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | ජපානයේ විදේශීය සේවකයින් බඳවා ගැනීම සහ සහාය (Nagoya)', desc: 'BIGLIGHT Co., Ltd. යනු Nagoya හි පිහිටි ලියාපදිංචි සහාය සංවිධානයක් සහ බලපත්‍රලාභී රැකියා නියෝජිතායතනයකි. අපි නිශ්චිත නිපුණ සේවකයින් (Tokutei Ginou) සහ ඉංජිනේරුවන් ජපන් සමාගම්වලට හඳුන්වා දී, බඳවා ගැනීමේ සිට ස්ථාවරව රැඳී සිටින තෙක් සහාය වෙමු.', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>ජපානයේ වර්ධනය,<br>ලොව පුරා<br>ශක්තිමත් කරමු.</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="රැස්වීමකදී ව්‍යාපාරික සැලැස්ම බෙදා ගන්නා BIGLIGHT කණ්ඩායම">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">නිශ්චිත නිපුණ සේවක (Tokutei Ginou) විශේෂඥයින්<span>｜</span>ලියාපදිංචි සහාය සංවිධානය</div>
  <p>අපි සේවකයින් හඳුන්වා දීමෙන් පමණක් නතර නොවෙමු.<br><span class="mph">බඳවා ගැනීමේ සිට ස්ථාවර වන තෙක්,</span> <span class="mph">ජපන් සමාගම් සහ විදේශීය සේවකයින්</span> <span class="mph">සමඟ අපි සැමවිටම සිටිමු.</span></p>
  <div class="more">${pill('අප ගැන', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'si')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">අප කරන දේ</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>බඳවා ගැනීම සහ සහාය</small></div><div class="ds">ශ්‍රම හිඟයකට මුහුණ දී සිටින කර්මාන්ත සඳහා වහාම වැඩ කළ හැකි සේවකයින්. ලියාපදිංචි සහාය සංවිධානයක් ලෙස, බඳවා ගැනීම සහ සම්මුඛ පරීක්ෂණවල සිට සේවයට බැඳුණු පසු සහාය දක්වා සියල්ල අපි හසුරුවමු.</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>වෘත්තිකයින් හඳුන්වා දීම</small></div><div class="ds">“ඉංජිනේරු / මානව ශාස්ත්‍ර විශේෂඥ / ජාත්‍යන්තර සේවා” වීසා සහිත ඉංජිනේරුවන්, පරිවර්තකයින්, වෙළඳ කාර්ය මණ්ඩලය සහ වෙනත් වෘත්තිකයින්.</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">අපගේ සේවා බලන්න <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">අංකවලින් BIGLIGHT</div></div></div>
  <div class="kstats"><div><b>500,000<i>+</i></b><span>ප්‍රජා සාමාජිකයින්</span></div><div><b>600<i>+</i></b><span>හඳුන්වා දුන් සේවකයින්</span></div><div><b>80<i>+</i></b><span>සේවාදායක සමාගම්</span></div></div><p class="kstats-note">* ප්‍රජා සාමාජිකයින්: අප පවත්වාගෙන යන සමාජ මාධ්‍ය ප්‍රජාවන්හි මුළු සාමාජික සංඛ්‍යාව (එක් අයෙකු කණ්ඩායම් කිහිපයක සිටිය හැක). හඳුන්වා දුන් සේවකයින් සහ සේවාදායක සමාගම් ගණන 2026 දෙසැම්බර් වන විට</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">විදේශයන්හි සේවක යවන ආයතන<br>සහ පාසල් සඳහා</h2><div class="txt"><p>නිශ්චිත නිපුණ සේවක විභාග සඳහා අපේක්ෂකයින් සූදානම් කරන සේවක යවන ආයතන, ජපන් භාෂා පාසල් සහ පුහුණු මධ්‍යස්ථාන සමඟ අපි එක්ව කටයුතු කරමු. අපි අපේක්ෂකයින් ජපන් සමාගම්වලට හඳුන්වා දී, සේවා යෝජකයා සමඟ එක්ව වීසා ක්‍රියා පටිපාටි හසුරුවා, ජපානයට පැමිණි පසු සෑම සේවකයෙකුටම සහාය වෙමු.</p><div style="margin-top:32px">${pill('හවුල්කාරිත්වය ගැන අප හා කතා කරන්න', L('contact/index.html') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">BIGLIGHT හි රැකියා අවස්ථා</div></div>
    <div class="lead"><b>අප සමඟ එක්ව ජපානය සහ ලෝකය සම්බන්ධ කරමු.</b>“Powering Japan’s Growth, Globally.” යන අපගේ මෙහෙවර යටතේ, වියට්නාමය, ඉන්දුනීසියාව, මියන්මාරය, නේපාලය සහ තවත් බොහෝ රටවලින් පැමිණෙන අයට සහ ඔවුන් බඳවා ගන්නා සමාගම්වලට සහාය වීමට කැමති සගයින් අපි සොයමු. ඕනෑම ජාතිකත්වයක අයව සාදරයෙන් පිළිගනිමු.<div style="margin-top:40px">${pill('පුරප්පාඩු බලන්න', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">ජපානයේ වර්ධනය,<br>ලොව පුරා ශක්තිමත් කරමු.</div></div>
</section>
${contactBox()}
` });

  // ---------- ABOUT ----------
  const about = () => pg({ title: 'අප ගැන: මෙහෙවර, දැක්ම සහ වටිනාකම් | BIGLIGHT Co., Ltd.', desc: 'අපගේ මෙහෙවර “Powering Japan’s Growth, Globally.” යන්නයි. Nagoya සිට BIGLIGHT විදේශීය දක්ෂයින් සහ ජපන් සමාගම් සම්බන්ධ කරයි. අපගේ මෙහෙවර, දැක්ම සහ අප සැමගේ F.I.R.S.T. වටිනාකම් පහ කියවන්න.', body: `
${pageHead('We are', 'අප ගැන', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">ජපානයේ වර්ධනය, ලොව පුරා ශක්තිමත් කරමු.</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="ඉලක්කයක මධ්‍යයට වදින ඊතලයක නිදර්ශනය"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>ශ්‍රම හිඟයකට මුහුණ දී සිටින ජපන් සමාගම්,<br>සහ ජපානයේ වැඩ කිරීමට කැමති විදේශිකයින්.<br>ඔවුන් අතර භාෂාව, ක්‍රමවේද සහ දෛනික ජීවිතය පිළිබඳ බාධක ඇත.<br>අපි ඒවා එකින් එක ඉවත් කරමු.</p>
    <p>අපගේ කාර්යය හඳුන්වා දීමෙන් අවසන් නොවේ.<br>වීසා ක්‍රියා පටිපාටි සහ නවාතැන් සිට සේවා ස්ථානයේ ස්ථාවර වීම දක්වා,<br>ජාතිකත්වයෙන් ඔබ්බට මිනිසුන් සහ සමාගම්<br>එකිනෙකා විශ්වාස කරන සමාජයක් අපි ගොඩනඟමු —<br>Nagoya සහ Tokai කලාපයේ සිට මුළු ජපානය පුරාම.</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>Tokai කලාපයේ විදේශීය දක්ෂයින් සඳහා<br>වඩාත්ම විශ්වාසවන්ත පාලම වීම.</h2>
      <div class="txt" style="margin-top:40px"><p>Tokai සිට මුළු ජපානයටම, සහ ලෝකයටම.<br>විශ්වාසයේ සහ වර්ධනයේ පාලම් අපි දිගටම ගොඩනඟමු.</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="ගමනාන්තයක් දෙස බලා සිටින පුද්ගලයින් දෙදෙනෙකුගේ නිදර්ශනය"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>පසුබට නොවී,<br>දැන්ම ක්‍රියා කරමු.</h2><p>පසුබට වන කාලය අපි ප්‍රතිඵල බවට පත් කරමු.<br>විමසීම්වලට පිළිතුරු, ක්‍රියා පටිපාටි — අපි මුලින්ම ක්‍රියාත්මක වෙමු.<br>වේගය සමාගම් සහ සේවකයින්ගේ විශ්වාසය ගොඩනඟයි.</p><div class="k"><b>F</b>FAST ／ වේගය</div></div><div class="vslide"><h2>සාරය දැක,<br>එයට අවධානය යොමු කරමු.</h2><p>අනවශ්‍ය දේ අපි මඟ හරිමු.<br>සමාගම් සැබවින්ම මුහුණ දෙන දුෂ්කරතා සහ සේවකයින් සැබවින්ම අපේක්ෂා කරන දේ සොයා,<br>අපගේ ශක්තිය එහි යොදවමු.</p><div class="k"><b>I</b>INSIGHT ／ සාරය</div></div><div class="vslide"><h2>අවසානය දක්වා<br>වගකීම ගනිමු.</h2><p>අපි හඳුන්වා දීමෙන් නතර නොවෙමු.<br>සේවයට බැඳුණු පසු ජීවිතය, ස්ථාවර වීම — අවසානය දක්වා අපි වගකීම ගනිමු.<br>එය ලියාපදිංචි සහාය සංවිධානයක් ලෙස අපගේ පොරොන්දුවයි.</p><div class="k"><b>R</b>RESPONSIBILITY ／ වගකීම</div></div><div class="vslide"><h2>බියෙන් තොරව<br>අභියෝග භාර ගනිමු.</h2><p>නව ක්‍රමවේද. නව කර්මාන්ත.<br>තරුණ සමාගමක් ලෙස, අපි වෙනස්කම් පිළිගෙන නව මාර්ග විවෘත කරමු.</p><div class="k"><b>S</b>SPIRIT ／ අභියෝගය</div></div><div class="vslide"><h2>කෘතඥතාව<br>ක්‍රියාවෙන් පෙන්වමු.</h2><p>අපි කිසිවක් සුළුවෙන් නොසලකමු.<br>සමාගම්, සේවකයින් සහ හවුල්කරුවන්ට අපි ප්‍රතිචාර දක්වන්නේ වචනවලින් නොව, ක්‍රියාවෙනි.</p><div class="k"><b>T</b>THANKFUL ／ කෘතඥතාව</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'ප්‍රධාන විධායක නිලධාරීගේ පණිවිඩය | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT හි ප්‍රධාන විධායක නිලධාරී Nguyen Thanh Tung ගේ පණිවිඩය. වියට්නාමයේ උපත ලද ඔහු, පළමු උපදේශනයේ සිට ස්ථාවර වීම දක්වා විදේශීය සේවකයින් සහ ජපන් සමාගම් අතර පාලමක් වීමට BIGLIGHT ආරම්භ කළේය.', body: `
${pageHead('We are', 'ප්‍රධාන විධායක නිලධාරීගේ පණිවිඩය', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="ප්‍රධාන විධායක නිලධාරී Nguyen Thanh Tung"></div>
    <div class="msg-body">
      <p>BIGLIGHT Co., Ltd. හි වෙබ් අඩවියට පැමිණීම ගැන ඔබට ස්තූතියි.</p>
      <p>මම වියට්නාමයේ උපත ලැබුවෙමි. ජපානයේ ජීවත් වෙමින් සහ වැඩ කරමින් සිටියදී, බොහෝ විදේශීය සේවකයින් සහ සමාගම් මුහුණ දෙන දුෂ්කරතා මම දැක ඇත්තෙමි.</p>
      <p>විදේශීය සේවකයින්ට ජපානයේ වැඩ කිරීමට දැඩි කැමැත්තක් තිබුණද, භාෂාව, දෛනික ජීවිතය සහ රැකියාව ගැන ඔවුන්ට අවිනිශ්චිතතාවක් දැනේ. ඒ අතරම, බොහෝ ජපන් සමාගම් ශ්‍රම හිඟයකට මුහුණ දුන්නද, කාගෙන් උපදෙස් ලබා ගත යුතුදැයි නොදන්නා අතර, බඳවා ගැනීමෙන් පසු සහාය ගැන කනස්සල්ලට පත් වේ.</p>
      <p>මේ දෙපාර්ශ්වය අතර පාලමක් වීමට මම BIGLIGHT ආරම්භ කළෙමි.</p>
      <p>අපි සේවකයින් හඳුන්වා දීමෙන් නතර නොවෙමු. බඳවා ගැනීමට පෙර උපදේශනයේ සිට සේවයට බැඳුණු පසු ජීවන සහාය සහ සේවා ස්ථානයේ ස්ථාවර වීම දක්වා, සෑම පුද්ගලයෙකු සහ සෑම සමාගමක් ගැනම අපි බැරෑරුම් ලෙස සලකමු.</p>
      <p>අපි තවමත් තරුණ සමාගමක් වුවද, අපගේ පාරිභෝගිකයින්ට ඇති කෘතඥතාව කිසි දිනෙක අමතක නොකරමු. අපි ඉක්මනින්, අවංකව සහ වගකීමෙන් ක්‍රියා කරන අතර, ඔබට විශ්වාස කළ හැකි හවුල්කරුවෙකු ලෙස සිටීමට අපි කැමැත්තෙමු.</p>
      <p>සමාගම්වල සහ විදේශීය සේවකයින්ගේ අනාගතයට දායක වීමට අපි දිගටම වෙහෙසෙන්නෙමු.</p>
      <p>BIGLIGHT Co., Ltd. වෙත ඔබ දක්වන අඛණ්ඩ සහයෝගයට ස්තූතියි.</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">ප්‍රධාන විධායක නිලධාරී　Nguyen Thanh Tung<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'සමාගම් තොරතුරු | BIGLIGHT Co., Ltd. (Nagoya, ජපානය)', desc: 'Nagoya හි Kita-ku හි පිහිටි BIGLIGHT Co., Ltd. හි සමාගම් තොරතුරු සහ ඉතිහාසය. නිශ්චිත නිපුණ සේවකයින් සඳහා බලපත්‍රලාභී රැකියා නියෝජිතායතනය (23-ユ-302414) සහ ලියාපදිංචි සහාය සංවිධානය (21登-006596).', body: `
${pageHead('We are', 'සමාගම් තොරතුරු', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>සමාගමේ නම</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>ප්‍රධාන විධායක නිලධාරී</dt><dd>Nguyen Thanh Tung</dd></div>
    <div><dt>ලිපිනය</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</dd></div>
    <div><dt>දුරකථන</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (ෆැක්ස් +81-52-908-7267)</dd></div>
    <div><dt>ඊමේල්</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">සම්බන්ධතා පෝරමය</a><small class="bmail-n">කරුණාකර අලෙවි හෝ ප්‍රවර්ධන පණිවිඩ එවන්න එපා.</small></dd></div>
    <div><dt>ආරම්භ කළ දිනය</dt><dd>2021 අගෝස්තු 12</dd></div>
    <div><dt>ප්‍රාග්ධනය</dt><dd>යෙන් 5,000,000</dd></div>
    <div><dt>ව්‍යාපාරය</dt><dd>නිශ්චිත නිපුණ සේවකයින් සඳහා සහාය<br>ඉහළ නිපුණතා සහිත විදේශීය වෘත්තිකයින් හඳුන්වා දීම<br>සහාය යෙදුම් (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>බලපත්‍ර</dt><dd>ගාස්තු අය කරන රැකියා ස්ථානගත කිරීමේ ව්‍යාපාර බලපත්‍ර අංක 23-ユ-302414<br>ලියාපදිංචි සහාය සංවිධාන අංක 21登-006596</dd></div>
    <div><dt>බැංකු</dt><dd>Sumitomo Mitsui Banking Corporation<br>The Aichi Bank<br>The Chunichi Shinkin Bank</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>සමාගම ආරම්භ කරන ලදී (Nishi-ku, Nagoya)</dd></div>
    <div><dt>2021.12</dt><dd>රැකියා ස්ථානගත කිරීමේ බලපත්‍රය සහ ලියාපදිංචි සහාය සංවිධානයක් ලෙස ලියාපදිංචිය ලබා ව්‍යාපාරය ආරම්භ කරන ලදී</dd></div>
    <div><dt>2023.12</dt><dd>කාර්යාලය Nagoya හි Kita-ku වෙත ගෙන යන ලදී</dd></div>
    <div><dt>2026.3</dt><dd>Kanto ප්‍රදේශයේ ශාඛා කාර්යාලයක් විවෘත කරන ලදී</dd></div>
    <div><dt>2026.9</dt><dd>BIGLIGHT Portal / Academy / JOB යෙදුම් හඳුන්වා දෙන ලදී (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>“Aichi SDGs Partner” ලෙස ලියාපදිංචි විය (Aichi ප්‍රාන්තයේ SDGs ලියාපදිංචි ක්‍රමය)</dd></div>
  </dl>
</div></section>
` });

  // ---------- SERVICE ----------
  const FIELD_SI = {
    kogyo: ['කාර්මික නිෂ්පාදන', 'ලෝහ යන්ත්‍රකරණය, විදුලි සහ ඉලෙක්ට්‍රොනික උපකරණ එකලස් කිරීම, ලෝහ මතුපිට පිරියම් කිරීම සහ වෙනත් කර්මාන්තශාලා වැඩ.', ''],
    kensetsu: ['ඉදිකිරීම්', 'සිවිල් ඉංජිනේරු, ගොඩනැගිලි සහ උපයෝගිතා/යටිතල පහසුකම් වැඩ. JAC සාමාජිකත්වය, බඳවා ගැනීමේ සැලැස්ම සහ වීසා ක්‍රියා පටිපාටි අපි හසුරුවමු.', ''],
    inshoku: ['ආහාර සහ පාන නිෂ්පාදන', 'විශාලතම නිශ්චිත නිපුණ සේවක ක්ෂේත්‍රය: පැය 24 පුරා ක්‍රියාත්මක වන සූදානම් ආහාර, පාන්, බීම වර්ග සහ වෙනත් ආහාර කර්මාන්තශාලා.', ''],
    gaishoku: ['ආහාර සේවා', 'අවන්හල් සහ ආහාර සේවා. සීමාවට ළඟා වූ බැවින් 2026 අප්‍රේල් 13 සිට විදේශයන්ගෙන් නව බඳවා ගැනීම් බොහෝ දුරට අත්හිටුවා ඇත; ජපානය තුළ රැකියා මාරු කිරීම සහ තාක්ෂණික අභ්‍යාසලාභී පුහුණුවෙන් මාරු වීම තවමත් කළ හැකිය.', ''],
    unso: ['මෝටර් රථ ප්‍රවාහනය', 'ට්‍රක් රියදුරන් (ප්‍රධාන අවධානය), මෙන්ම ටැක්සි සහ බස් රථ. 2024 දී වැඩසටහනට එක් කරන ලදී; ජපන් රියදුරු බලපත්‍රයට පරිවර්තනය කිරීම ද ඇතුළත්ය.', '2024 දී එක් කරන ලදී'],
    soko: ['ගබඩා සහ ලොජිස්ටික්ස්', 'භාණ්ඩ ලැබීම, ගබඩා කිරීම සහ තෝරා ගැනීම වැනි ලොජිස්ටික්ස් ගබඩා වැඩ. 2026 ජනවාරියේ එක් කරන ලදී; බඳවා ගැනීම් 2027 මුදල් වර්ෂයේ සිට අපේක්ෂිතය.', '2026 දී එක් කරන ලදී'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_SI[f.slug][0]}"></div><div class="nm"><span>${FIELD_SI[f.slug][0]}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_SI[f.slug][0]}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_SI[f.slug][2]}</small></span><b>${FIELD_SI[f.slug][0]}<small>${f.ja}${JA}</small></b><p>${FIELD_SI[f.slug][1]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${FIELD_SI[f.slug][0]}</dt><dd>${FIELD_SI[f.slug][1]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'අපගේ සේවා: නිශ්චිත නිපුණ සේවකයින් සහ ඉංජිනේරුවන් හඳුන්වා දීම | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT ජපන් සමාගම් සඳහා නිශ්චිත නිපුණ සේවකයින් (Tokutei Ginou) බඳවා ගෙන සහාය වන අතර, ඉංජිනේරු / විශේෂඥ වෘත්තිකයින් හඳුන්වා දෙයි; ගාස්තු අය කරන්නේ බඳවා ගැනීම සාර්ථක වූ විට පමණි. ප්‍රධාන ක්ෂේත්‍ර: නිෂ්පාදන, ඉදිකිරීම්, ආහාර නිෂ්පාදන, ආහාර සේවා, ප්‍රවාහනය සහ ලොජිස්ටික්ස්.', body: `
${pageHead('Service', 'අපගේ සේවා', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">බඳවා ගැනීමේ සිට ස්ථාවර වීම දක්වා, එකම තැනකින්.<br>ගාස්තු අය කරන්නේ බඳවා ගැනීම සාර්ථක වූ විට පමණි.</p>
  <p class="lead16">Nagoya හි ලියාපදිංචි සහාය සංවිධානයක් ලෙස, BIGLIGHT නිශ්චිත නිපුණ සේවකයින් සහ ඉංජිනේරු / විශේෂඥ වෘත්තිකයින් හඳුන්වා දී, ඔවුන් සේවයට බැඳුණු පසුවද සහාය වෙයි — සියල්ල අපගේම කණ්ඩායම විසින් හසුරුවනු ලැබේ.</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>බඳවා ගැනීම සහ සහාය</small></h2>
      <p class="ds">ශ්‍රම හිඟයක් ඇති ක්ෂේත්‍ර 19 සඳහා වහාම වැඩ කළ හැකි විදේශීය දක්ෂයින්. බඳවා ගැනීම, සම්මුඛ පරීක්ෂණ, වීසා ක්‍රියා පටිපාටි සහ ලියාපදිංචි සහාය සංවිධානයක් ලෙස සියලු අනිවාර්ය සහාය අපි හසුරුවමු.</p>
      <div class="acts"><div>තවත් දැනගන්න${pill('නිශ්චිත නිපුණ සේවක', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="ඉදිකිරීම් භූමියක සිටින නිශ්චිත නිපුණ සේවකයින්">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>වෘත්තිකයින් හඳුන්වා දීම</small></h2>
      <p class="ds">අපි ඉංජිනේරුවන්, පරිවර්තකයින්, වෙළඳ කාර්ය මණ්ඩලය සහ වෙනත් වෘත්තිකයින් හඳුන්වා දෙමු. අත්දැකීම්, ජපන් භාෂා හැකියාව සහ විශේෂඥතාව මත සුදුසුම පුද්ගලයා අපි යෝජනා කරමු.</p>
      <div class="acts"><div>තවත් දැනගන්න${pill('ඉංජිනේරු / විශේෂඥ', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="CAD භාවිතයෙන් සැලසුමක් අඳින ඉංජිනේරුවෙක්">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">අපගේ ප්‍රධාන ක්ෂේත්‍ර හතර,<br>සමඟ ප්‍රවාහනය සහ ලොජිස්ටික්ස්</h2><div class="txt"><p>නිෂ්පාදන, ඉදිකිරීම්, ආහාර නිෂ්පාදන සහ ආහාර සේවා ක්ෂේත්‍රවල අපි වඩාත් ශක්තිමත් වෙමු. ට්‍රක් රියදුරන් සහ ලොජිස්ටික්ස් ගබඩා කාර්ය මණ්ඩලය සඳහා ද අපි සහාය ආරම්භ කර ඇත්තෙමු. වෙනත් ක්ෂේත්‍ර ගැනද කරුණාකර අපෙන් විමසන්න. එක් එක් ක්ෂේත්‍රයේ සවිස්තරාත්මක පිටු ජපන් භාෂාවෙන් ඇත.</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">උපදේශනයේ සිට ස්ථාවර වීම දක්වා,<br>පියවර පහක්.</h2><div class="txt"><p>බඳවා ගන්නා සංඛ්‍යාව, රැකියා වර්ගය හෝ කාලය තවම තීරණය කර නොමැති වුවද උපදේශනය නොමිලේ.</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>උපදේශනය</h3><p>ඔබේ අවශ්‍යතා සහ අභියෝග අපි නොමිලේ සවන් දෙමු.</p></div>
    <div><b>STEP 02</b><h3>යෝජනාව</h3><p>බඳවා ගැනීමේ සැලැස්මක් සහ කාලසටහනක් අපි යෝජනා කරමු.</p></div>
    <div><b>STEP 03</b><h3>ගැලපීම</h3><p>සුදුසු අපේක්ෂකයින් හඳුන්වා දී සම්මුඛ පරීක්ෂණ සංවිධානය කරමු.</p></div>
    <div><b>STEP 04</b><h3>සේවයට බැඳීම</h3><p>පදිංචි තත්ත්වය සහ වීසා ක්‍රියා පටිපාටි එකම තැනකින් අපි හසුරුවමු.</p></div>
    <div><b>STEP 05</b><h3>ස්ථාවර කිරීම</h3><p>දිගුකාලීනව රැඳී සිටීම සඳහා, සේවයට බැඳුණු පසු ජීවිතය සහ රැකියාව අපි අඛණ්ඩව අධීක්ෂණය කරමු.</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_SI = ['ජපානයට පැමිණීමට පෙර මාර්ගෝපදේශනය', 'ගුවන් තොටුපොළෙන් රැගෙන ඒම සහ ඇරලීම', 'නවාතැන් සහ දෛනික ජීවිතයට අවශ්‍ය ගිවිසුම් සඳහා සහාය', 'ජපානයේ ජීවිතය පිළිබඳ දැනුවත් කිරීම', 'රජයේ ක්‍රියා පටිපාටි සඳහා සමඟ යාම', 'ජපන් භාෂාව ඉගෙනීමට අවස්ථා', 'උපදේශන සහ පැමිණිලි හැසිරවීම', 'ජපන් ජනතාව සමඟ සබඳතා ප්‍රවර්ධනය', 'රැකියා මාරුව සඳහා සහාය (උදා. සේවයෙන් ඉවත් කිරීම් වලදී)', 'නිතිපතා සම්මුඛ සාකච්ඡා සහ බලධාරීන්ට වාර්තා කිරීම'];
  const FAQ_TG_SI = [
    ['තාක්ෂණික අභ්‍යාසලාභී පුහුණුව සහ නිශ්චිත නිපුණ සේවක අතර වෙනස කුමක්ද?', '<p>තාක්ෂණික අභ්‍යාසලාභී පුහුණුව යනු විදේශිකයින්ට ජපානයේ කුසලතා සහ දැනුම ඉගෙන ගැනීමට ඇති වැඩසටහනකි. නිශ්චිත නිපුණ සේවක (Tokutei Ginou) යනු ශ්‍රම හිඟයක් ඇති ක්ෂේත්‍රවලට වහාම වැඩ කළ හැකි විදේශීය දක්ෂයින් බඳවා ගැනීම සඳහා වූ පදිංචි තත්ත්වයකි.</p><p>“කුසලතා සංවර්ධන රැකියා” (育成就労) නම් නව වැඩසටහන තාක්ෂණික අභ්‍යාසලාභී පුහුණුව වෙනුවට පැමිණෙන අතර, සේවකයින්ට නිශ්චිත නිපුණ සේවක දක්වා ඉදිරියට යා හැකිය.</p><div class="fpath"><span>育成就労 (උපරිම වසර 3)</span><i>→</i><span>නිශ්චිත නිපුණ සේවක (i) (උපරිම වසර 5)</span><i>→</i><span class="hl">නිශ්චිත නිපුණ සේවක (ii) (අලුත් කිරීමේ සීමාවක් නැත)</span></div><p>නිශ්චිත නිපුණ සේවක (ii) සමඟ දිගුකාලීනව වැඩ කළ හැකි අතර කලත්‍රයාට සහ දරුවන්ට ද පැමිණිය හැකිය.</p>'],
    ['නිශ්චිත නිපුණ සේවකයෙකු බඳවා ගැනීමට කොපමණ කාලයක් ගතවේද?', 'ජපානයේ ජීවත් වන අපේක්ෂකයින් සඳහා සාමාන්‍යයෙන් මාස 1–3 ක් පමණ ද, විදේශයන්ගෙන් බඳවා ගන්නා විට මාස 3–6 ක් පමණ ද ගතවේ. එය රැකියාව සහ අපේක්ෂකයාගේ වත්මන් පදිංචි තත්ත්වය මත රඳා පවතී.'],
    ['ඔවුන්ගේ ජපන් භාෂා හැකියාව කෙබඳුද?', 'නිශ්චිත නිපුණ සේවකයින් ජපන් භාෂා විභාගයක් සහ කුසලතා විභාගයක් සමත් වී ඇති අතර, දෛනික වැඩ සඳහා අවශ්‍ය පරිදි සන්නිවේදනය කළ හැකිය.'],
    ['බඳවා ගත හැක්කේ කුමන කර්මාන්තවලටද?', 'නිෂ්පාදන, ඉදිකිරීම්, ආහාර නිෂ්පාදන, ආහාර සේවා, ප්‍රවාහනය (රියදුරන්) සහ ලොජිස්ටික්ස් ගබඩා ඇතුළු වැඩසටහන යටතේ අවසර ලත් ක්ෂේත්‍ර 19.'],
    ['ඔවුන්ට වසර කීයක් වැඩ කළ හැකිද?', 'නිශ්චිත නිපුණ සේවක (i) යටතේ මුළු වසර 5 ක් දක්වා වැඩ කළ හැකිය. අවශ්‍යතා සපුරාලන අයට නිශ්චිත නිපුණ සේවක (ii) වෙත මාරු විය හැකි අතර, එහි අලුත් කිරීම් සඳහා සීමාවක් නැත.'],
    ['බඳවා ගැනීමෙන් පසු සහාය අනිවාර්යද?', 'ඔව්. නිශ්චිත නිපුණ සේවකයින් බඳවා ගන්නා සමාගම්වලට සහාය ලබා දීමේ නීතිමය වගකීමක් ඇත. BIGLIGHT ජීවන සහාය ලබා දී ක්‍රියා පටිපාටි හසුරුවයි.'],
    ['විදේශයන්ගෙන් සෘජුවම බඳවා ගත හැකිද?', 'ඔව්. සම්මුඛ පරීක්ෂණවල සිට ජපානයට ඇතුළු වීමේ ක්‍රියා පටිපාටි දක්වා සියල්ලට අපි සහාය වෙමු.'],
    ['මුලින්ම උපදෙස් පමණක් ලබා ගත හැකිද?', 'ඇත්තෙන්ම. ශ්‍රම හිඟය හෝ බඳවා ගැනීමේ සැලසුම් ගැන කතා කිරීමට පමණක් වුවද නිදහසේ අප අමතන්න.'],
  ];
  const tokutei = () => pg({ title: 'නිශ්චිත නිපුණ සේවකයින් බඳවා ගැනීම සහ සහාය | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'නිශ්චිත නිපුණ සේවක (特定技能) යනු කුමක්ද? (i) සහ (ii) වර්ග, තාක්ෂණික අභ්‍යාසලාභී පුහුණුව සහ නව 育成就労 වැඩසටහන සමඟ සංසන්දනය, සහ ලියාපදිංචි සහාය සංවිධානයක් ලෙස BIGLIGHT හසුරුවන අනිවාර්ය සහාය කරුණු 10.', body: `
${pageHead('Specified Skilled Worker', 'නිශ්චිත නිපුණ සේවක', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'වැඩ කරන නිශ්චිත නිපුණ සේවකයින්')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">කාර්ය මණ්ඩල හිඟ සේවා ස්ථාන සඳහා<br>වහාම වැඩ කළ හැකි විදේශීය දක්ෂයින්.</p>
  <p class="lead16">නිශ්චිත නිපුණ සේවක (特定技能) යනු දැඩි ශ්‍රම හිඟයකට මුහුණ දී සිටින ක්ෂේත්‍ර 19 ක, යම් මට්ටමක කුසලතා සහ ජපන් භාෂා හැකියාව ඇති විදේශීය සේවකයින් සඳහා වූ පදිංචි තත්ත්වයකි. අපේක්ෂකයින් හඳුන්වා දීමේ සිට වීසා ක්‍රියා පටිපාටි සහ සේවයට බැඳුණු පසු සහාය දක්වා සියල්ල BIGLIGHT හසුරුවයි.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">නිශ්චිත නිපුණ සේවක යනු කුමක්ද?</h2><div class="txt"><p>ශ්‍රම හිඟයක් ඇති ක්ෂේත්‍රවල වහාම වැඩ කළ හැකි විදේශීය සේවකයින් සඳහා 2019 අප්‍රේල් මාසයේ ආරම්භ කළ පදිංචි තත්ත්වයකි.</p></div></div>
  <ul class="sysck">
    <li>දැඩි ශ්‍රම හිඟයක් ඇති <b>ක්ෂේත්‍ර 19</b> ක (හෙද සත්කාර, ඉදිකිරීම්, කාර්මික නිෂ්පාදන, ආහාර නිෂ්පාදන, ආහාර සේවා, ප්‍රවාහනය සහ තවත්) වැඩ කිරීම සඳහා වූ පදිංචි තත්ත්වයකි</li>
    <li><b>නිශ්චිත නිපුණ සේවක (i)</b>: කුසලතා විභාගයක් සහ ජපන් භාෂා විභාගයක් සමත් වූ අය. මුළු උපරිම වසර 5</li>
    <li><b>නිශ්චිත නිපුණ සේවක (ii)</b>: ඉහළ නිපුණතා සහිත සේවකයින්. අලුත් කිරීම් සඳහා සීමාවක් නැත; අවශ්‍යතා සපුරාලන්නේ නම් පවුලේ සාමාජිකයින්ට පැමිණිය හැකිය</li>
    <li>තාක්ෂණික අභ්‍යාසලාභී පුහුණුව (ii) හොඳින් නිම කළ අයට විභාග නොමැතිව මාරු විය හැකිය; රටට ආපසු ගිය හිටපු අභ්‍යාසලාභීන්ට ද නැවත ආරාධනා කළ හැකිය</li>
    <li>2027 අප්‍රේල් සිට, “කුසලතා සංවර්ධන රැකියා” (育成就労) තාක්ෂණික අභ්‍යාසලාභී පුහුණුව වෙනුවට පැමිණේ; එය නිම කරන අයටද නිශ්චිත නිපුණ සේවක වෙත මාරු විය හැකිය</li>
    <li>සේවා යෝජකයින්ට අනිවාර්ය සහාය වගකීම් 10 ක් ඇති අතර, ඒවා සම්පූර්ණයෙන්ම ලියාපදිංචි සහාය සංවිධානයකට (BIGLIGHT) භාර දිය හැකිය</li>
  </ul>
  <h3 class="ctitle">වැඩසටහන් සංසන්දනය</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>තාක්ෂණික අභ්‍යාසලාභී පුහුණුව</th><th>育成就労 (නව)</th><th class="hl">නිශ්චිත නිපුණ සේවක (i)</th><th class="hl2">නිශ්චිත නිපුණ සේවක (ii)</th></tr></thead>
    <tbody>
      <tr><th>අරමුණ</th><td>කුසලතා හුවමාරුව හරහා ජාත්‍යන්තර දායකත්වය</td><td>නිශ්චිත නිපුණ සේවක (i) මට්ටමේ දක්ෂයින් සංවර්ධනය කිරීම සහ සුරක්ෂිත කිරීම</td><td class="hl">කාර්ය මණ්ඩල හිඟ ක්ෂේත්‍ර සඳහා වහාම වැඩ කළ හැකි දක්ෂයින්</td><td class="hl2">ඉහළ නිපුණතා සහිත දක්ෂයින් දිගුකාලීනව රඳවා ගැනීම</td></tr>
      <tr><th>ආරම්භය</th><td>1993<br><small>2027 සිට 育成就労 වෙත මාරු වේ</small></td><td>2027 අප්‍රේල්</td><td class="hl">2019 අප්‍රේල්</td><td class="hl2">2019 අප්‍රේල්<br><small>2023 දී ක්ෂේත්‍ර පුළුල් කරන ලදී</small></td></tr>
      <tr><th>පදිංචි කාලය</th><td>උපරිම වසර 5</td><td>මූලධර්මයක් ලෙස වසර 3</td><td class="hl">මුළු වසර 5</td><td class="hl2">අලුත් කිරීමේ සීමාවක් නැත</td></tr>
      <tr><th>ඇතුළු වීමේදී විභාග</th><td>නැත<br><small>ජපන් භාෂාව අවශ්‍ය වන්නේ හෙද සත්කාර සඳහා පමණි</small></td><td>නැත<br><small>සමහර ක්ෂේත්‍රවල ජපන් භාෂාව අවශ්‍යයි</small></td><td class="hl">කුසලතා විභාගය සහ ජපන් භාෂා විභාගය<br><small>තාක්ෂණික අභ්‍යාසලාභී පුහුණුව (ii) නිම කළ අයට නිදහස්</small></td><td class="hl2">ක්ෂේත්‍රයේ (ii) විභාගය සහ වැඩ අත්දැකීම්</td></tr>
      <tr><th>රැකියා මාරු කිරීම</th><td>මූලධර්මයක් ලෙස අවසර නැත</td><td>ඇතැම් කොන්දේසි යටතේ හැකිය</td><td class="hl">එකම රැකියා කාණ්ඩය තුළ හැකිය</td><td class="hl2">එකම රැකියා කාණ්ඩය තුළ හැකිය</td></tr>
      <tr><th>පවුල</th><td>අවසර නැත</td><td>අවසර නැත</td><td class="hl">මූලධර්මයක් ලෙස අවසර නැත</td><td class="hl2">අවසර ඇත<br><small>කලත්‍රයා සහ දරුවන්</small></td></tr>
      <tr><th>සහාය සපයන්නා</th><td>අධීක්ෂණ සංවිධානය</td><td>අධීක්ෂණ සහාය සංවිධානය</td><td class="hl">ලියාපදිංචි සහාය සංවිධානය</td><td class="hl2">සහාය වගකීමක් නැත</td></tr>
    </tbody>
  </table></div>
  <p class="src">මූලාශ්‍රය: ජපානයේ ආගමන සේවා ඒජන්සියේ “විදේශීය සේවකයින් සඳහා වූ ක්‍රමවේද පිළිබඳ දළ විශ්ලේෂණය” මත පදනම්ව. නීති වෙනස් විය හැකිය; කරුණාකර ඒජන්සියේ නවතම ප්‍රකාශන පරීක්ෂා කරන්න.</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ලියාපදිංචි සහාය සංවිධානයක් ලෙස<br>සියලු අනිවාර්ය සහාය අපි හසුරුවමු.</h2><div class="txt"><p>නීතියෙන් නියම කර ඇති සහාය කරුණු 10, සේවකයාගේ මව් භාෂාවෙන් (වියට්නාම, ඉන්දුනීසියානු, මියන්මාර, නේපාල) සපයනු ලැබේ.</p></div></div>
  <div class="sup10">
    ${SUP10_SI.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">අපගේම බඳවා ගැනීමේ මාර්ග</h2><div class="txt"><p>වියට්නාමයේ සහ ඉන්දුනීසියාවේ අය සඳහා අපි මව් භාෂා වෙබ් අඩවි සහ නොමිලේ සම්මන්ත්‍රණ පවත්වමින්, නිශ්චිත නිපුණ සේවක (ii) ඉලක්ක කරන සේවකයින් සමඟ සෘජුවම සම්බන්ධ වෙමු.</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_SI)}
${contactBox()}
` });

  const FAQ_EN_SI = [
    ['ඉංජිනේරු / විශේෂඥ සහ නිශ්චිත නිපුණ සේවක අතර වෙනස කුමක්ද?', '“ඉංජිනේරු / මානව ශාස්ත්‍ර විශේෂඥ / ජාත්‍යන්තර සේවා” වීසාව විශ්වවිද්‍යාල උපාධිධාරීන් සහ විශේෂිත දැනුම ඇති අය සඳහා වේ. ඔවුන් සරල කාර්යයන් නොව, තම විශේෂඥතාව හෝ භාෂා හැකියාව භාවිතා කරමින් වෘත්තීය භූමිකාවල වැඩ කරති. පවුලේ සාමාජිකයින්ට පැමිණිය හැකි අතර, අනාගත කළමනාකරුවන් ලෙස බඳවා ගත හැකිය.'],
    ['ඔවුන්ට කළ හැක්කේ කුමන රැකියාද?', 'IT (පද්ධති ඉංජිනේරු, ක්‍රමලේඛක), නිෂ්පාදන සහ ඉංජිනේරු (යන්ත්‍ර සැලසුම්, නිෂ්පාදන ඉංජිනේරු, තත්ත්ව පාලනය), ව්‍යාපාර (වෙළඳාම, විදේශ අලෙවිය) සහ භාෂා (භාෂණ පරිවර්තනය, ලිඛිත පරිවර්තනය) යන ක්ෂේත්‍රවල වෘත්තීය රැකියා.'],
    ['ඔවුන්ගේ ජපන් භාෂා හැකියාව කෙබඳුද?', 'ප්‍රධාන වශයෙන් JLPT N2 හෝ ඊට ඉහළ. ව්‍යාපාරික සංවාද සහ අභ්‍යන්තර සන්නිවේදනය හැසිරවිය හැකි අය අපි හඳුන්වා දෙමු.'],
    ['උපාධියක් අවශ්‍යද?', 'මූලධර්මයක් ලෙස විශ්වවිද්‍යාල උපාධියක් අවශ්‍ය වේ. ජපානයේ වෘත්තීය පාසල්වලින් උපාධි ලැබූ අයද අපි හඳුන්වා දෙමු. ඉගෙන ගත් විෂය සහ රැකියාව අතර සම්බන්ධය පරීක්ෂා කරනු ලබන බැවින්, බඳවා ගැනීමට පෙර රැකියාව පැහැදිලිව නිර්වචනය කිරීමට අපි ඔබට සහාය වෙමු.'],
    ['ගාස්තු අය කරන්නේ කවදාද?', 'අපි ගාස්තු අය කරන්නේ බඳවා ගැනීම සාර්ථක වූ විට පමණි. බඳවා ගැනීමක් සිදු වන තෙක් කිසිදු වියදමක් නැත.'],
  ];
  const engineer = () => pg({ title: 'ඉංජිනේරු / විශේෂඥ (技人国) හඳුන්වා දීම | BIGLIGHT Co., Ltd.', desc: '“ඉංජිනේරු / මානව ශාස්ත්‍ර විශේෂඥ / ජාත්‍යන්තර සේවා” වීසාවේ (技人国) අවශ්‍යතා, පදිංචි කාලය සහ නිශ්චිත නිපුණ සේවක සමඟ වෙනස්කම්. BIGLIGHT ඉංජිනේරුවන්, නිර්මාණකරුවන්, පරිවර්තකයින් සහ වෙළඳ කාර්ය මණ්ඩලය හඳුන්වා දෙන අතර, ගාස්තු අය කරන්නේ බඳවා ගැනීම සාර්ථක වූ විට පමණි.', body: `
${pageHead('Engineer', 'ඉංජිනේරු / විශේෂඥ', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'CAD භාවිතයෙන් සැලසුමක් අඳින ඉංජිනේරුවෙක්')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">විශේෂඥතාව සහ ජාත්‍යන්තර දැක්මක්<br>ඇති වෘත්තිකයින්.</p>
  <p class="lead16">“ඉංජිනේරු / මානව ශාස්ත්‍ර විශේෂඥ / ජාත්‍යන්තර සේවා” (技術・人文知識・国際業務, 技人国 ලෙස හැඳින්වේ) යනු විශ්වවිද්‍යාලයේ හෝ වෘත්තීය පාසලේ ඉගෙන ගත් දැනුම සහ භාෂා හැකියාව භාවිතා කිරීම සඳහා වූ රැකියා වීසාවකි. මෙය ඇති අය සරල කාර්යයන් නොව, වෘත්තීය භූමිකාවල වැඩ කරති.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ඉංජිනේරු / විශේෂඥ<br>වීසාව යනු කුමක්ද?</h2><div class="txt"><p>ජපානයේ විදේශිකයින් වැඩිපුරම භාවිතා කරන රැකියා වීසාව, විශේෂිත දැනුම හෝ භාෂා හැකියාව භාවිතා කරන වෘත්තිකයින් සඳහා.</p></div></div>
  <div class="vcat">
    <div><b>ඉංජිනේරු</b><small>技術</small><p>විද්‍යාව සහ ඉංජිනේරු වැනි ස්වාභාවික විද්‍යා දැනුම අවශ්‍ය වැඩ</p><span>උදා. පද්ධති ඉංජිනේරු, යන්ත්‍ර සැලසුම්, CAD, නිෂ්පාදන ඉංජිනේරු</span></div>
    <div><b>මානව ශාස්ත්‍ර</b><small>人文知識</small><p>නීතිය, ආර්ථික විද්‍යාව, සමාජ විද්‍යාව සහ වෙනත් මානව ශාස්ත්‍ර දැනුම අවශ්‍ය වැඩ</p><span>උදා. ගිණුම්කරණය, අලෙවි සැලසුම්, අලෙවිකරණය, සාමාන්‍ය කටයුතු</span></div>
    <div><b>ජාත්‍යන්තර සේවා</b><small>国際業務</small><p>විදේශීය සංස්කෘතිය මත පදනම් වූ චින්තනය හෝ සංවේදීතාව අවශ්‍ය වැඩ</p><span>උදා. භාෂණ පරිවර්තනය, ලිඛිත පරිවර්තනය, විදේශ වෙළඳාම, භාෂා ඉගැන්වීම, නිර්මාණකරණය</span></div>
  </div>
  <ul class="sysck">
    <li><b>අධ්‍යාපනය / අත්දැකීම්</b>: අදාළ ක්ෂේත්‍රයක විශ්වවිද්‍යාලයකින් (කනිෂ්ඨ විද්‍යාල ඇතුළුව) හෝ ජපන් වෘත්තීය පාසලකින් උපාධිය. උපාධියක් නොමැති නම්, වසර 10+ ක වැඩ අත්දැකීම් (ජාත්‍යන්තර සේවා සඳහා වසර 3+)</li>
    <li><b>පදිංචි කාලය</b>: වසර 5, වසර 3, වසර 1 හෝ මාස 3. අලුත් කිරීම් සඳහා සීමාවක් නැත</li>
    <li><b>පවුල</b>: කලත්‍රයාට සහ දරුවන්ට “යැපෙන්නා” (家族滞在) වීසාවෙන් එක්ව ජීවත් විය හැකිය</li>
    <li><b>වැටුප</b>: එම වැඩය සඳහා ජපන් ජාතිකයෙකුට ලැබෙන ප්‍රමාණයට අවම වශයෙන් සමාන විය යුතුය</li>
    <li><b>සටහන</b>: විශේෂිත දැනුමක් අවශ්‍ය නොවන සරල වැඩ පමණක් (කර්මාන්තශාලා නිෂ්පාදන රේඛා වැඩ වැනි) කිරීමට අවසර නැත</li>
  </ul>
  <h3 class="ctitle">නිශ්චිත නිපුණ සේවක සමඟ වෙනස</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">ඉංජිනේරු / විශේෂඥ</th><th>නිශ්චිත නිපුණ සේවක (i)</th></tr></thead>
    <tbody>
      <tr><th>අධ්‍යාපනය</th><td class="hl">මූලධර්මයක් ලෙස විශ්වවිද්‍යාලය හෝ වෘත්තීය පාසල</td><td>අවශ්‍ය නැත (කුසලතා සහ ජපන් භාෂා විභාග සමත් වීම)</td></tr>
      <tr><th>වැඩ</th><td class="hl">වෘත්තීය (කාර්යාලීය)</td><td>ප්‍රධාන වශයෙන් ක්ෂේත්‍ර වැඩ</td></tr>
      <tr><th>පදිංචි කාලය</th><td class="hl">අලුත් කිරීමේ සීමාවක් නැත</td><td>මුළු වසර 5 ((ii) සඳහා සීමාවක් නැත)</td></tr>
      <tr><th>පවුල</th><td class="hl">අවසර ඇත</td><td>මූලධර්මයක් ලෙස අවසර නැත</td></tr>
      <tr><th>සහාය වගකීම</th><td class="hl">නැත</td><td>ඇත (කරුණු 10)</td></tr>
      <tr><th>වෘත්තීය මාවත</th><td class="hl">කළමනාකරුවන් සහ නායකයින් ලෙස වර්ධනය විය හැකිය</td><td>ක්ෂේත්‍රයේ මූලික සාමාජිකයින්</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">ප්‍රධාන රැකියා වර්ග</h2><div class="txt"><p>සුදුසුම පුද්ගලයා යෝජනා කිරීමට අපි අත්දැකීම්, ජපන් භාෂා හැකියාව සහ විශේෂඥතාව ඇගයීමට ලක් කරමු.</p></div></div>
  <div class="jobs4">
    <div><h3>IT / පද්ධති<small>IT</small></h3><p>පද්ධති ඉංජිනේරු / ක්‍රමලේඛක / යටිතල පහසුකම් ඉංජිනේරු / වෙබ් ඉංජිනේරු</p></div>
    <div><h3>නිෂ්පාදන / ඉංජිනේරු<small>Engineering</small></h3><p>යන්ත්‍ර සැලසුම් / CAD ක්‍රියාකරු / නිෂ්පාදන ඉංජිනේරු / තත්ත්ව පාලනය / නඩත්තුව</p></div>
    <div><h3>කාර්යාල / අලෙවි<small>Business</small></h3><p>වෙළඳ පරිපාලනය / විදේශ අලෙවිය / අලෙවි සැලසුම් / ගිණුම් සහ සාමාන්‍ය කටයුතු</p></div>
    <div><h3>භාෂණ / ලිඛිත පරිවර්තනය<small>Language</small></h3><p>භාෂණ පරිවර්තක / ලිඛිත පරිවර්තක / විදේශීය කාර්ය මණ්ඩල සම්බන්ධීකාරක</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_SI)}
${contactBox()}
` });

  // ---------- RECRUIT ----------
  const recruit = () => pg({ title: 'රැකියා අවස්ථා: විදේශීය දක්ෂයින් සහ ජපන් සමාගම් සම්බන්ධ කිරීම | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'Nagoya හි BIGLIGHT හා එක්වන්න. අපි ආයතනික අලෙවි, පාරිභෝගික ගිණුම් අලෙවි සහ විදේශීය කාර්ය මණ්ඩල සහාය සාමාජිකයින් බඳවා ගනිමු. ඉන්දුනීසියාව, නේපාලය සහ වෙනත් රටවල අය ඇතුළුව ඕනෑම ජාතිකත්වයක අයව සාදරයෙන් පිළිගනිමු.', body: `
${require('../opening.cjs').html(["අභියෝගය", "කණ්ඩායම් හැඟීම", "නවෝත්පාදනය"],"අප සමඟ එක්ව ජපානය සහ ලෝකය සම්බන්ධ කරමු.")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>අභියෝගය</b><i aria-hidden="true">×</i><b>කණ්ඩායම් හැඟීම</b><i aria-hidden="true">×</i><b>නවෝත්පාදනය</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">රැකියා අවස්ථා: </span> <span class="ln">අප සමඟ එක්ව</span> <span class="ln">ජපානය සහ ලෝකය සම්බන්ධ කරමු.</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="BIGLIGHT කණ්ඩායමේ සමූහ ඡායාරූපය" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">ජපානයේ වැඩ කිරීමට කැමති අය සහ සේවකයින් අවශ්‍ය සමාගම් <span class="rc-mk">විශ්වාසයෙන් සම්බන්ධ කිරීම</span>.</p>
    <p class="rc-in">එය BIGLIGHT හි කාර්යයයි.</p>
    <p class="rc-in">වියට්නාමය, ඉන්දුනීසියාව, මියන්මාරය, නේපාලය.</p>
    <p class="rc-in">රට වෙනස් වුවත් <span class="rc-mk">වැඩ කරන අයගේ කනස්සල්ල</span> එක හා සමානයි.</p>
    <p class="rc-in">භාෂාව, නීති රීති, දෛනික ජීවිතය. අපි එකින් එක එකට ජය ගනිමු.</p>
    <p class="rc-in">අප තරුණ සමාගමක් නිසා <span class="rc-mk">එක් එක් අයගේ යෝජනා ඉක්මනින් ක්‍රියාත්මක වේ</span>.</p>
    <p class="rc-in">අපහසු වූ විට අපි එකිනෙකාට උදව් කරන අතර, උත්සාහය සහ ප්‍රතිඵල සාධාරණව ඇගයීමට ලක් කරමු.</p>
    <p class="rc-in">ජාතිකත්වය හෝ පෙර අත්දැකීම් අදාළ නොවේ.</p>
    <p class="rc-in">අභියෝගයට කැමති ඔබ සමඟ <span class="rc-mk">ජපානය සහ ලෝකය සම්බන්ධ කරන කාර්යය</span> එකට කරමු.</p>
    <div class="rc-nat"><span><strong>ඕනෑම ජාතිකත්වයක අයව සාදරයෙන් පිළිගනිමු — ජපන්, වියට්නාම, ඉන්දුනීසියානු, නේපාල සහ තවත් බොහෝ.</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>රැකියා විස්තරය</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>අපගේ කණ්ඩායමේ හඬ</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">අපගේ කණ්ඩායම වඩාත්ම<br>අගය කරන කරුණු තුනක්.</h2></div>
      <p>අපගේ Nagoya ප්‍රධාන කාර්යාලය සහ Kanto කාර්යාලය සෑම දිනකම එක්ව වැඩ කරයි.</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>අභියෝගය</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>කණ්ඩායම් හැඟීම</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>නවෝත්පාදනය</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>අභියෝගය</h3><p>වෙනස්වීමට බිය නොවී අපි නව අභියෝග දිගටම භාර ගනිමු. අසාර්ථකත්වය ඉගෙනීමක් බවට පත් කර ඉදිරියට යමු. අප තරුණ සමාගමක් නිසා, සෑම කෙනෙකුගේම අදහස් ඉක්මනින් යථාර්ථයක් වේ.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>කණ්ඩායම් හැඟීම</h3><p>විශාල ප්‍රතිඵල ලබා ගැනීමට අපි එක්ව වැඩ කරමු. අපි ජය ගන්නේ තනිව නොව, කණ්ඩායමක් ලෙසයි. දුෂ්කර අවස්ථාවලදී අපි එකිනෙකාට උදව් කරන අතර, උත්සාහය සහ ප්‍රතිඵල නිසි ලෙස ඇගයීමට ලක් වේ.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>නවෝත්පාදනය</h3><p>අපි කිසි විටෙකත් පවතින තත්ත්වයෙන් සෑහීමකට පත් නොවෙමු. අද, අපි ඊයේට වඩා හොඳ ක්‍රමයක් ගොඩනඟමු.</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">අපගේ කණ්ඩායමේ හඬ</h2><p>BIGLIGHT සාමාජිකයින් ඔවුන්ගේ රැකියාව ගැන කතා කරති.</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nong Thanh Hung" loading="lazy"></div>
        <div class="tx"><h3>සමාගම්වලට යෝජනා ඉදිරිපත් කිරීම, රැකියා හඳුන්වා දීම සහ සේවයට බැඳුණු පසු පසුවිපරම මා භාරයි.</h3>
          <div class="mt"><b>4 වන වසර</b><span>Manager</span></div><div class="nm">Nong Thanh Hung</div>
          <p>මෙම රැකියාවේ මා කැමතිම දෙය නම් විවිධ වැඩ රාශියක් භාර ගැනීමට සහ මගේම වර්ධනය දැනීමට හැකි වීමයි. කණ්ඩායම තරුණ හා ජවසම්පන්න වන අතර, දුෂ්කර අවස්ථාවලදී අපි එකිනෙකාට උදව් කරමු. උත්සාහය සහ ප්‍රතිඵල නිසි ලෙස ඇගයීමට ලක් වන නිසා මෙම වැඩය තෘප්තිමත් ය. නව දේ අත්හදා බැලීමට සහ වගකීම ගැනීමට කැමති අයට මෙය විශිෂ්ට සමාගමකි. අපි එක්ව වර්ධනය වී BIGLIGHT හි අනාගතය ගොඩනඟමු.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>සමාගම්වලට අපේක්ෂකයින් යෝජනා කිරීම, බඳවා ගැනීමේ සහාය සහ සේවයට බැඳුණු පසු පසුවිපරම මා භාරයි.</h3>
          <div class="mt"><b>6 වන වසර</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>සමාගම් සහ රැකියා අපේක්ෂකයින් යන දෙපාර්ශ්වයෙන්ම ස්තූතිය ලැබීම ඉතා තෘප්තිමත් ය. BIGLIGHT හිදී, මට මගේ අත්දැකීම් භාවිතා කිරීමටත් නව වැඩ භාර ගැනීමටත් හැකිය. ප්‍රශ්න ඇසීම පහසු වන අතර, එක්ව වැඩ කිරීමෙන් අපි වර්ධනය වෙමු. මිනිසුන් හමුවීමට සහ අන් අය වෙනුවෙන් ක්‍රියා කිරීමට කැමති අයට මෙම රැකියාව ගැලපේ. අපි එක්ව අත්දැකීම් ලබමින්, නව පියවරක් තබන බොහෝ දෙනෙකුට සහාය වෙමු.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Le The Quang" loading="lazy"></div>
        <div class="tx"><h3>නිශ්චිත නිපුණ සේවකයින්ගේ සහ ඉංජිනේරුවන්ගේ දෛනික ජීවිතයට සහාය වීම සහ සමාගම් සමඟ සම්බන්ධීකරණය මා භාරයි.</h3>
          <div class="mt"><b>2 වන වසර, නව උපාධිධාරී</b><span>Sales</span></div><div class="nm">Le The Quang</div>
          <p>විදේශීය සේවකයින් ජපානයේ සිත් සැනසීමෙන් වැඩ කරන අයුරු දකින විට, මෙම රැකියාවේ අර්ථය මට දැනේ. ජ්‍යෙෂ්ඨ සගයින් මට ඉතා සැලකිල්ලෙන් ඉගැන්වූ නිසා, කිසිදු කනස්සල්ලකින් තොරව වැඩ ඉගෙන ගැනීමට මට හැකි විය. තරුණ සාමාජිකයින් බොහෝ සිටින අතර, අදහස් බෙදා ගැනීමට පහසු ප්‍රසන්න සේවා ස්ථානයකි. අන් අයට සහාය වීමට කැමති හෝ ජපන් භාෂාව භාවිතයෙන් වර්ධනය වීමට කැමති අයට මම මෙය නිර්දේශ කරමි. අපි එක්ව ඉගෙන ගනිමින් නව දේ සක්‍රීයව භාර ගනිමු.</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="පෙර">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="ඊළඟ">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">වෘත්තීය මාවත</h2><p>සමාගමට එක් වූ පසු සෑම වසරකම ඔබේ කාර්යභාරය පුළුල් වේ: පළමුව බඳවා ගැනීමේ මූලික කරුණු, ඉන්පසු ගනුදෙනුකරුවන්ගේ ප්‍රධාන භාරකරු, ඉන් අනතුරුව නව ගනුදෙනුකරුවන් සොයා ගැනීම සහ අලෙවිකරණය.</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>1 වන වසර</b></div><h3>බඳවා ගැනීමේ මූලික කරුණු ඉගෙනීම</h3><p>සේවකයින් බඳවා ගැනීමේ කටයුතු භාරව කරන අතරම, අයදුම් කිරීමට සහ සමාගමට එක්වීමට අවශ්‍ය ලේඛන මුල සිට ඉගෙන ගනී.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>2 වන වසර</b></div><h3>ගනුදෙනුකරුවන්ගේ ප්‍රධාන භාරකරු</h3><p>ව්‍යාපාර කළමනාකරණය ඉගෙන ගෙන, ගනුදෙනුකාර සමාගම්වල ප්‍රධාන භාරකරු ලෙස වගකීම දරයි.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>3 වන වසර</b></div><h3>නව ගනුදෙනුකරුවන් සහ අලෙවිකරණය</h3><p>නව ගනුදෙනුකරුවන් සොයා ගැනීමට සහ අලෙවිකරණයට අභියෝග කරයි.</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>අංකවලින් BIGLIGHT</h2><small>* ප්‍රජා සාමාජිකයින්: අප පවත්වාගෙන යන සමාජ මාධ්‍ය ප්‍රජාවන්හි මුළු සාමාජික සංඛ්‍යාව (එක් අයෙකු කණ්ඩායම් කිහිපයක සිටිය හැක). හඳුන්වා දුන් සේවකයින් සහ සේවාදායක සමාගම් ගණන 2026 දෙසැම්බර් වන විට</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>ප්‍රජා සාමාජිකයින්</span><b>500,000<i>+</i></b></div><div class="rc-in"><span>හඳුන්වා දුන් සේවකයින්</span><b>600<i>+</i></b></div><div class="rc-in"><span>සේවාදායක සමාගම්</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">රැකියා විස්තරය</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>තනතුරු</dt><dd class="pos"><span><b>① ආයතනික අලෙවි (B2B)</b><small>ජපන් සමාගම්වලට මානව සම්පත් සේවා යෝජනා කිරීම</small></span><span><b>② පාරිභෝගික ගිණුම් අලෙවි</b><small>පවතින සේවාදායකයින් සමඟ පසුවිපරම සහ සබඳතා ගොඩනැගීම</small></span><span><b>③ විදේශීය කාර්ය මණ්ඩල සහාය</b><small>විදේශීය කාර්ය මණ්ඩලයේ ජීවිතයට සහ රැකියාවට සහාය වීම</small></span></dd></div>
    <div><dt>රැකියා වර්ගය</dt><dd>පූර්ණ කාලීන, ස්ථිර<br>ගිවිසුම් කාලය: නියමිත කාල සීමාවක් නැත</dd></div>
    <div><dt>පරිවාස කාලය</dt><dd>මාස 3 (පරිවාස කාලය තුළද එකම සේවා කොන්දේසි)</dd></div>
    <div><dt>සේවා ස්ථානය</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (ප්‍රධාන කාර්යාලය)<br>(වෙනස් විය හැකි පරාසය) සමාගම විසින් නියම කරන කාර්යාල<br>(ගෘහස්ථව දුම්පානය තහනම්)</dd></div>
    <div><dt>රාජකාරි වෙනස් විය හැකි පරාසය</dt><dd>සමාගම විසින් නියම කරන රාජකාරි</dd></div>
    <div><dt>වැඩ කරන වේලාවන්</dt><dd>9:00–18:00 (පැය 1 ක විවේකය)</dd></div>
    <div><dt>නිවාඩු</dt><dd>සෙනසුරාදා, ඉරිදා සහ ජාතික නිවාඩු දින (සතියකට දින 2 ක නිවාඩු)</dd></div>
    <div><dt>වැටුප</dt><dd>මාසිකව යෙන් 210,000–350,000 (අත්දැකීම් සහ හැකියාව මත)<br>වසරකට දෙවරක් ප්‍රසාද දීමනා</dd></div>
    <div><dt>දීමනා</dt><dd><ul><li>නිවාස දීමනාව: මසකට යෙන් 20,000</li><li>විකුණුම් දීමනාව: මසකට යෙන් 0–60,000</li><li>විකුණුම් කාර්ය මණ්ඩලය: සමාගම් වාහනයක් ලබා දේ, නැතහොත් ඔබේ පෞද්ගලික වාහනය සමාගම කුලියට ගනී (වාහන දීමනාව)</li><li>සම්පූර්ණ ගමන් වියදම් (සැබෑ වියදම)</li><li>සමාගම් ලැප්ටොප් පරිගණකය සහ ජංගම දුරකථනය</li></ul></dd></div>
    <div><dt>අප සොයන අය</dt><dd>ඕනෑම ජාතිකත්වයක්<br>ජපානය, වියට්නාමය, ඉන්දුනීසියාව, නේපාලය, මියන්මාරය සහ වෙනත් රටවල අයව අපි සාදරයෙන් පිළිගනිමු. තම මව් භාෂාව (ඉන්දුනීසියානු, නේපාල ආදිය) රැකියාවේදී භාවිතා කිරීමට කැමති අයව විශේෂයෙන් සාදරයෙන් පිළිගනිමු.</dd></div>
    <div><dt>අවශ්‍යතා</dt><dd><ul><li>Google Workspace (Docs, Sheets, Forms ආදිය) භාවිතා කිරීමට හැකි වීම</li><li>වගකීමෙන් යුතු වීම සහ කණ්ඩායම් වැඩ අගය කිරීම</li><li>විදේශිකයින්: ජපන් භාෂාව JLPT N2 හෝ ඊට ඉහළ, ජපන් වෘත්තීය පාසලකින් හෝ විශ්වවිද්‍යාලයකින් උපාධිය (හෝ ඊට සමාන)</li></ul></dd></div>
    <div><dt>ප්‍රතිලාභ</dt><dd><ul><li>සමාජ රක්ෂණය, රැකියා රක්ෂණය සහ සේවක අනතුරු රක්ෂණය</li><li>උසස්වීම් සහ වෘත්තීය සංවර්ධන අවස්ථා</li></ul></dd></div>
    <div><dt>අයදුම් කරන ආකාරය</dt><dd>කරුණාකර දුරකථනයෙන් හෝ සම්බන්ධතා පෝරමයෙන් අප අමතන්න.<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">+81-52-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">මෙය සිංහල පරිවර්තනයකි. <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">ජපන් භාෂාවෙන් ඇති රැකියා විස්තරය</a> නිල අනුවාදය වේ. ඔබ ලබා දෙන පුද්ගලික තොරතුරු අපගේ <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">පෞද්ගලිකත්ව ප්‍රතිපත්තියට (ජපන් භාෂාවෙන්)</a> අනුකූලව, බඳවා ගැනීම සඳහා පමණක් භාවිතා කෙරේ.</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">තේරීමේ ක්‍රියාවලිය</h2><p>අයදුම් කිරීමේ සිට සේවයට බැඳීම දක්වා සති 2–4 ක් පමණ.</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>අයදුම් කිරීම</h3><p>දුරකථනයෙන් හෝ පෝරමයෙන් අප අමතන්න.</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>සම්මුඛ පරීක්ෂණය</h3><p>අපගේ Nagoya කාර්යාලයේ හෝ මාර්ගගතව සම්මුඛ පරීක්ෂණ 1–2 ක්.</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>රැකියා පිරිනැමීම</h3><p>අපි කොන්දේසි පැහැදිලි කර ආරම්භක දිනයක් එකඟ කර ගනිමු.</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>සේවයට බැඳීම</h3><p>ජ්‍යෙෂ්ඨ සගයෙකු ඔබට එකින් එක වැඩ උගන්වයි.</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">බඳවා ගැනීමේ වීඩියෝව</h2><p>BIGLIGHT හි කාර්යය සහ විකුණුම් නිලධාරියෙකුගේ දිනයක් ගැන මිනිත්තු 3.5ක වීඩියෝවකි. (ජපන් භාෂාවෙන්)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="BIGLIGHT හි කාර්යය පිළිබඳ වීඩියෝව"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">අයදුම් කරන්න / අප අමතන්න</h2>
  <p>කරුණාකර දුරකථනයෙන් හෝ සම්බන්ධතා පෝරමයෙන් අප අමතන්න.</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">+81-52-908-7944</a><a class="rc-btn g" href="${L('contact/index.html') + '?t=job'}"><span>අයදුම් කරන්න / අප අමතන්න</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- CONTACT ----------
  const contact = () => pg({ title: 'අප අමතන්න | BIGLIGHT Co., Ltd.', desc: 'ජපානයේ විදේශීය සේවකයින් බඳවා ගැනීම, සේවක යවන ආයතන සමඟ හවුල්කාරිත්වය හෝ රැකියා අවස්ථා ගැන BIGLIGHT අමතන්න. ඔබට ඉංග්‍රීසි හෝ ජපන් භාෂාවෙන් අපට ලිවිය හැකිය.', body: `
${pageHead('Contact', 'අප අමතන්න')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">දුරකථන</span><a class="telk" href="tel:+81529087944"><b>+81-52-908-7944</b></a><span class="hr">සඳුදා–සිකුරාදා 9:00–18:00 (ජපාන වේලාව)</span></div>
    ඔබට ඉංග්‍රීසි හෝ ජපන් භාෂාවෙන් අපට ලිවිය හැකිය. අපි වැඩ කරන දින 3 ක් ඇතුළත පිළිතුරු දෙමු.
    <p class="tel-sub">විදේශීය සේවකයින්ට <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> හෝ <a href="https://m.me/biglight0812">Messenger</a> හරහාද අපට පණිවිඩ එවිය හැකිය.</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">විමසීමේ වර්ගය<small>අනිවාර්යයි</small></label><select id="cf-type" name="type"><option value="シンハラ語サイト：採用の相談（企業）">විදේශීය සේවකයින් බඳවා ගැනීම (සමාගම් සඳහා)</option><option value="シンハラ語サイト：提携（送り出し機関・学校）">හවුල්කාරිත්වය (සේවක යවන ආයතනය / පාසල)</option><option value="シンハラ語サイト：求職者・外国人材">රැකියා අපේක්ෂක / විදේශීය සේවක</option><option value="シンハラ語サイト：採用応募（BIGLIGHT）">BIGLIGHT හි රැකියාවකට අයදුම් කිරීම</option><option value="シンハラ語サイト：その他">වෙනත්</option></select>
    <label for="cf-co">සමාගම / ආයතනය<small class="opt">විකල්ප</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="ABC සමාගම"></div>
    <label for="cf-nm">නම<small>අනිවාර්යයි</small></label><div class="fld" data-err="කරුණාකර මෙම කොටස පුරවන්න"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="ඔබගේ නම" required></div>
    <label for="cf-em">ඊමේල්<small>අනිවාර්යයි</small></label><div class="fld" data-err="කරුණාකර වලංගු ඊමේල් ලිපිනයක් ඇතුළත් කරන්න"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.com" required></div>
    <label for="cf-tel">දුරකථන අංකය (රටේ කේතය සමඟ)<small>අනිවාර්යයි</small></label><div class="fld" data-err="කරුණාකර මෙම කොටස පුරවන්න"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 52 000 0000" required></div>
    <label for="cf-msg">පණිවිඩය<small>අනිවාර්යයි</small></label><div class="fld" data-err="කරුණාකර මෙම කොටස පුරවන්න"><textarea id="cf-msg" name="message" placeholder="ඔබ සාකච්ඡා කිරීමට කැමති කුමක්ද?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">යවන්න<span class="circ">→</span></button></div>
    <p class="note">ඔබගේ පුද්ගලික තොරතුරු අපගේ <a href="${r}privacy/index.html" hreflang="ja">පෞද්ගලිකත්ව ප්‍රතිපත්තියට (ජපන් භාෂාවෙන්)</a> අනුකූලව හසුරුවනු ලැබේ. ස්වයංක්‍රීය තහවුරු කිරීමේ ඊමේල් පණිවිඩය ජපන් භාෂාවෙන් යවනු ලැබේ.</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>ඔබගේ පණිවිඩයට ස්තූතියි.</b><p>අපි වැඩ කරන දින 3 ක් ඇතුළත පිළිතුරු දෙන්නෙමු. හදිසි නම්, කරුණාකර +81-52-908-7944 අමතන්න.</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'si/index.html': home(),
    'si/about/index.html': about(),
    'si/about/message/index.html': message(),
    'si/about/company/index.html': company(),
    'si/service/index.html': service(),
    'si/service/tokutei-ginou/index.html': tokutei(),
    'si/service/engineer/index.html': engineer(),
    'si/recruit/index.html': recruit(),
    'si/contact/index.html': contact(),
  };
};
