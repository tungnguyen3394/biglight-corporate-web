// Trang tiếng Việt /vi/ (2026-12-06, CEO: "tiếng Việt dịch giống tiếng Anh" = đủ 9 trang như /en/).
// Dịch từ trang Nhật cùng tên; bố cục + class giống en.cjs. Sửa câu tiếng Nhật ở build.cjs → sửa cả en.cjs và vi.cjs.
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン (công ty HCM đã huỷ 2026-11-20).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS } = H;
  const r = '/';
  const L = (p) => '/vi/' + p;
  const pg = (o) => page(Object.assign({ lang: 'vi', root: r }, o));
  const JA = ' <small class="jao">(tiếng Nhật)</small>';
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
      <div><div class="en">Contact</div><div class="ja-lb">Tư vấn miễn phí</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">Dịch vụ</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">Câu hỏi thường gặp</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="${name} trên điện thoại"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="${name} trên máy tính"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- TRANG CHỦ ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | Tuyển dụng và hỗ trợ lao động nước ngoài tại Nhật Bản (Nagoya)', desc: 'BIGLIGHT là tổ chức hỗ trợ đăng ký và doanh nghiệp giới thiệu việc làm có giấy phép tại Nagoya. Chúng tôi giới thiệu lao động Kỹ năng đặc định và kỹ sư cho doanh nghiệp Nhật, hỗ trợ từ tuyển dụng đến khi ổn định lâu dài.', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>Đưa Nhật Bản<br>vươn xa<br>toàn cầu.</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="Cuộc họp chia sẻ kế hoạch kinh doanh của BIGLIGHT">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">Chuyên tuyển dụng Kỹ năng đặc định<span>｜</span>Tổ chức hỗ trợ đăng ký</div>
  <p>Không dừng lại ở việc giới thiệu nhân sự.<br><span class="mph">Từ tuyển dụng đến khi ổn định lâu dài,</span> <span class="mph">chúng tôi luôn đồng hành</span> <span class="mph">cùng doanh nghiệp và người lao động nước ngoài.</span></p>
  <div class="more">${pill('Về chúng tôi', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'vi')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">Lĩnh vực hoạt động</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>Tuyển dụng Kỹ năng đặc định</small></div><div class="ds">Nhân lực sẵn sàng làm việc ngay cho những nơi đang thiếu người. Với tư cách tổ chức hỗ trợ đăng ký, chúng tôi đảm nhận trọn gói từ tuyển dụng, phỏng vấn đến hỗ trợ sau khi vào làm.</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>Giới thiệu nhân lực Gijinkoku</small></div><div class="ds">Kỹ sư, phiên dịch, nhân viên xuất nhập khẩu và các chuyên gia có tư cách lưu trú “Kỹ thuật, tri thức nhân văn, nghiệp vụ quốc tế”.</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">Xem dịch vụ <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">BIGLIGHT qua những con số</div></div></div>
  <div class="kstats"><div><b>2021<i></i></b><span>Năm thành lập</span></div><div><b>500<i>+</i></b><span>Người đã giới thiệu</span></div><div><b>80<i>+</i></b><span>Doanh nghiệp đối tác</span></div></div><p class="kstats-note">* Số người đã giới thiệu và số doanh nghiệp đối tác tính đến tháng 6/2026</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Dành cho công ty phái cử<br>và trường học ở nước ngoài</h2><div class="txt"><p>Chúng tôi hợp tác với các công ty phái cử, trường tiếng Nhật và trung tâm đào tạo chuẩn bị ứng viên cho kỳ thi Kỹ năng đặc định. Chúng tôi giới thiệu ứng viên cho doanh nghiệp Nhật, cùng doanh nghiệp làm thủ tục visa và hỗ trợ từng người lao động sau khi sang Nhật.</p><div style="margin-top:32px">${pill('Trao đổi về hợp tác', L('contact/') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">Tuyển dụng tại BIGLIGHT</div></div>
    <div class="lead"><b>Cùng chúng tôi kết nối Nhật Bản với thế giới.</b>Với sứ mệnh “Đưa Nhật Bản vươn xa toàn cầu”, chúng tôi tìm kiếm những đồng nghiệp muốn hỗ trợ người lao động đến từ Việt Nam, Indonesia, Myanmar, Nepal và nhiều nước khác, cùng các doanh nghiệp tuyển dụng họ. Không phân biệt quốc tịch.<div style="margin-top:40px">${pill('Xem vị trí tuyển dụng', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">Đưa Nhật Bản<br>vươn xa toàn cầu.</div></div>
</section>
${contactBox()}
` });

  // ---------- VỀ CHÚNG TÔI ----------
  const about = () => pg({ title: 'Về chúng tôi: sứ mệnh, tầm nhìn, giá trị | BIGLIGHT Co., Ltd.', desc: 'Sứ mệnh của chúng tôi là “Đưa Nhật Bản vươn xa toàn cầu”. Từ Nagoya, BIGLIGHT kết nối nhân lực nước ngoài với doanh nghiệp Nhật. Giới thiệu sứ mệnh, tầm nhìn và 5 giá trị F.I.R.S.T. mà toàn công ty cùng theo đuổi.', body: `
${pageHead('We are', 'Về chúng tôi', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">Đưa Nhật Bản vươn xa toàn cầu.</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="Hình minh hoạ mũi tên trúng hồng tâm"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>Doanh nghiệp Nhật đang đối mặt với tình trạng thiếu nhân lực,<br>và những người nước ngoài mong muốn được làm việc tại Nhật.<br>Giữa hai bên là rào cản về ngôn ngữ, chế độ và cuộc sống.<br>Chúng tôi gỡ bỏ từng rào cản một.</p>
    <p>Công việc của chúng tôi không dừng ở việc giới thiệu.<br>Từ thủ tục tư cách lưu trú, nhà ở đến khi ổn định tại nơi làm việc,<br>chúng tôi xây dựng một xã hội nơi con người và doanh nghiệp<br>tin tưởng nhau vượt qua mọi quốc tịch —<br>từ Nagoya, từ vùng Tokai, lan ra khắp Nhật Bản.</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>Trở thành nhịp cầu nhân lực nước ngoài<br>đáng tin cậy nhất vùng Tokai.</h2>
      <div class="txt" style="margin-top:40px"><p>Từ Tokai ra khắp Nhật Bản, và vươn ra thế giới.<br>Chúng tôi sẽ mãi là nhịp cầu kết nối niềm tin và sự phát triển.</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="Hình minh hoạ hai người cùng nhìn về đích đến"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>Không do dự,<br>hành động ngay.</h2><p>Chúng tôi biến thời gian do dự thành kết quả.<br>Trả lời câu hỏi, làm thủ tục — luôn bắt tay vào trước.<br>Tốc độ tạo nên niềm tin của doanh nghiệp và người lao động.</p><div class="k"><b>F</b>FAST ／ Nhanh chóng</div></div><div class="vslide"><h2>Nhìn thấu bản chất,<br>tập trung vào đó.</h2><p>Không làm điều thừa.<br>Chúng tôi nhìn ra điều doanh nghiệp thực sự gặp khó và điều người lao động thực sự mong muốn,<br>rồi dồn sức vào đó.</p><div class="k"><b>I</b>INSIGHT ／ Bản chất</div></div><div class="vslide"><h2>Làm đến nơi,<br>đến chốn.</h2><p>Không dừng ở việc giới thiệu.<br>Cuộc sống sau khi vào làm, sự ổn định lâu dài — việc đã nhận, chúng tôi chịu trách nhiệm đến cùng.<br>Đó là cam kết của một tổ chức hỗ trợ đăng ký.</p><div class="k"><b>R</b>RESPONSIBILITY ／ Trách nhiệm</div></div><div class="vslide"><h2>Không sợ thất bại,<br>dám thử thách.</h2><p>Áp dụng cách làm mới. Bước vào lĩnh vực mới.<br>Chính vì là công ty trẻ, chúng tôi không ngại thay đổi và tự mở ra con đường mới.</p><div class="k"><b>S</b>SPIRIT ／ Thử thách</div></div><div class="vslide"><h2>Thể hiện lòng biết ơn<br>bằng hành động.</h2><p>Không coi điều gì là đương nhiên.<br>Chúng tôi đáp lại doanh nghiệp, người lao động và đối tác không bằng lời nói, mà bằng hành động.</p><div class="k"><b>T</b>THANKFUL ／ Biết ơn</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'Thông điệp của Giám đốc | BIGLIGHT Co., Ltd.', desc: 'Thông điệp từ Giám đốc đại diện Nguyễn Thanh Tùng. Sinh ra tại Việt Nam, anh thành lập BIGLIGHT để làm nhịp cầu giữa người lao động nước ngoài và doanh nghiệp Nhật, đồng hành từ lúc tư vấn đến khi ổn định lâu dài.', body: `
${pageHead('We are', 'Thông điệp của Giám đốc', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="Giám đốc đại diện Nguyễn Thanh Tùng"></div>
    <div class="msg-body">
      <p>Xin chân thành cảm ơn quý vị đã ghé thăm trang web của BIGLIGHT Co., Ltd.</p>
      <p>Tôi sinh ra tại Việt Nam. Trong quá trình sống và làm việc tại Nhật, tôi đã chứng kiến những khó khăn của rất nhiều người lao động nước ngoài và doanh nghiệp.</p>
      <p>Người lao động nước ngoài dù có mong muốn mạnh mẽ được làm việc tại Nhật, vẫn mang nhiều nỗi lo về ngôn ngữ, cuộc sống và công việc. Trong khi đó, nhiều doanh nghiệp Nhật dù đang thiếu nhân lực vẫn “không biết nên hỏi ai” và “lo lắng về việc hỗ trợ sau khi tuyển dụng”.</p>
      <p>Tôi thành lập BIGLIGHT với mong muốn trở thành nhịp cầu kết nối hai bên.</p>
      <p>Chúng tôi không dừng lại ở việc giới thiệu nhân sự. Từ tư vấn trước khi tuyển dụng, hỗ trợ cuộc sống sau khi vào làm đến khi ổn định tại nơi làm việc, chúng tôi luôn tận tâm với từng người, từng doanh nghiệp.</p>
      <p>Chúng tôi vẫn còn là một công ty trẻ, nhưng sẽ không bao giờ quên lòng biết ơn với khách hàng. Chúng tôi hành động nhanh chóng, chân thành và có trách nhiệm, để luôn là đối tác đáng tin cậy.</p>
      <p>Chúng tôi sẽ tiếp tục nỗ lực để góp phần vào tương lai của doanh nghiệp và người lao động nước ngoài.</p>
      <p>Rất mong tiếp tục nhận được sự ủng hộ của quý vị dành cho BIGLIGHT Co., Ltd.</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">Giám đốc đại diện　Nguyễn Thanh Tùng<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'Thông tin công ty | BIGLIGHT Co., Ltd. (Nagoya, Nhật Bản)', desc: 'Thông tin và lịch sử của BIGLIGHT Co., Ltd., quận Kita, thành phố Nagoya. Doanh nghiệp giới thiệu việc làm có thu phí (23-ユ-302414) và tổ chức hỗ trợ đăng ký (21登-006596) cho lao động Kỹ năng đặc định.', body: `
${pageHead('We are', 'Thông tin công ty', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>Tên công ty</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>Giám đốc đại diện</dt><dd>Nguyễn Thanh Tùng</dd></div>
    <div><dt>Địa chỉ</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Nhật Bản</dd></div>
    <div><dt>Điện thoại</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (Fax +81-52-908-7267)</dd></div>
    <div><dt>Email</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">Biểu mẫu liên hệ</a><small class="bmail-n">Xin vui lòng không gửi liên hệ chào hàng, quảng cáo.</small></dd></div>
    <div><dt>Ngày thành lập</dt><dd>12/8/2021</dd></div>
    <div><dt>Vốn điều lệ</dt><dd>5.000.000 yên</dd></div>
    <div><dt>Lĩnh vực kinh doanh</dt><dd>Hỗ trợ lao động Kỹ năng đặc định<br>Giới thiệu nhân lực nước ngoài trình độ cao<br>Cung cấp ứng dụng hỗ trợ (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>Giấy phép</dt><dd>Giấy phép kinh doanh giới thiệu việc làm có thu phí số 23-ユ-302414<br>Số đăng ký tổ chức hỗ trợ đăng ký 21登-006596</dd></div>
    <div><dt>Ngân hàng giao dịch</dt><dd>Ngân hàng Sumitomo Mitsui<br>Ngân hàng Aichi<br>Ngân hàng Chunichi Shinkin</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>Thành lập công ty (quận Nishi, Nagoya)</dd></div>
    <div><dt>2021.12</dt><dd>Được cấp giấy phép giới thiệu việc làm có thu phí và đăng ký tổ chức hỗ trợ; bắt đầu kinh doanh</dd></div>
    <div><dt>2023.12</dt><dd>Chuyển văn phòng đến quận Kita, Nagoya</dd></div>
    <div><dt>2026.3</dt><dd>Mở văn phòng đại diện khu vực Kanto</dd></div>
    <div><dt>2026.9</dt><dd>Ra mắt ứng dụng BIGLIGHT Portal / Academy / JOB (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>Đăng ký “Aichi SDGs Partners” (chế độ đăng ký SDGs của tỉnh Aichi)</dd></div>
  </dl>
</div></section>
` });

  // ---------- DỊCH VỤ ----------
  const FIELD_VI = {
    kogyo: ['Chế tạo sản phẩm công nghiệp', 'Gia công cơ khí kim loại, lắp ráp thiết bị điện – điện tử, xử lý bề mặt kim loại và nhiều công việc nhà máy khác.', ''],
    kensetsu: ['Xây dựng', 'Công trình dân dụng, kiến trúc, hạ tầng – thiết bị. Chúng tôi lo việc gia nhập JAC, kế hoạch tiếp nhận và thủ tục visa.', ''],
    inshoku: ['Chế biến thực phẩm', 'Ngành tiếp nhận nhiều lao động Kỹ năng đặc định nhất: nhà máy cơm hộp, món ăn sẵn, bánh mì, đồ uống hoạt động 24 giờ.', ''],
    gaishoku: ['Nhà hàng, dịch vụ ăn uống', 'Nhà hàng, quán ăn. Từ 13/4/2026, việc tiếp nhận mới từ nước ngoài về cơ bản tạm dừng do đã đạt mức trần; chuyển việc trong Nhật và chuyển từ thực tập sinh vẫn có thể.', ''],
    unso: ['Vận tải ô tô', 'Tài xế xe tải (trọng tâm), ngoài ra có taxi và xe buýt. Được bổ sung năm 2024; có hỗ trợ đổi bằng lái sang bằng Nhật.', 'Bổ sung năm 2024'],
    soko: ['Kho vận', 'Công việc trong kho như nhập hàng, lưu kho, lấy hàng. Được bổ sung tháng 1/2026; dự kiến tiếp nhận từ năm tài chính 2027.', 'Bổ sung năm 2026'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_VI[f.slug][0]}"></div><div class="nm"><span>${FIELD_VI[f.slug][0]}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_VI[f.slug][0]}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_VI[f.slug][2]}</small></span><b>${FIELD_VI[f.slug][0]}<small>${f.ja}${JA}</small></b><p>${FIELD_VI[f.slug][1]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${FIELD_VI[f.slug][0]}</dt><dd>${FIELD_VI[f.slug][1]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'Dịch vụ: tuyển dụng Kỹ năng đặc định và giới thiệu kỹ sư | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT tuyển dụng, hỗ trợ lao động Kỹ năng đặc định và giới thiệu kỹ sư, chuyên gia (Gijinkoku) cho doanh nghiệp Nhật, thu phí khi tuyển dụng thành công. Ngành chính: chế tạo, xây dựng, chế biến thực phẩm, nhà hàng, vận tải và kho vận.', body: `
${pageHead('Service', 'Dịch vụ', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">Trọn gói từ tuyển dụng đến khi ổn định.<br>Chỉ thu phí khi tuyển dụng thành công.</p>
  <p class="lead16">Là tổ chức hỗ trợ đăng ký tại Nagoya, BIGLIGHT tự mình đảm nhận toàn bộ việc giới thiệu nhân lực Kỹ năng đặc định, Gijinkoku và hỗ trợ ổn định sau khi vào làm.</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>Tuyển dụng Kỹ năng đặc định</small></h2>
      <p class="ds">Nhân lực nước ngoài sẵn sàng làm việc ngay cho 19 ngành đang thiếu người. Chúng tôi lo từ tuyển chọn, phỏng vấn, thủ tục tư cách lưu trú đến toàn bộ hỗ trợ bắt buộc của tổ chức hỗ trợ đăng ký.</p>
      <div class="acts"><div>Tìm hiểu thêm${pill('Kỹ năng đặc định', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="Lao động Kỹ năng đặc định tại công trường xây dựng">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>Giới thiệu nhân lực Gijinkoku</small></h2>
      <p class="ds">Chúng tôi giới thiệu kỹ sư, phiên dịch, nhân viên xuất nhập khẩu và các chuyên gia khác, đề xuất người phù hợp nhất dựa trên kinh nghiệm, năng lực tiếng Nhật và chuyên môn.</p>
      <div class="acts"><div>Tìm hiểu thêm${pill('Kỹ sư, chuyên gia', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="Kỹ sư vẽ thiết kế bằng CAD">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">4 ngành thế mạnh,<br>cùng vận tải và kho vận</h2><div class="txt"><p>Thế mạnh của chúng tôi là chế tạo, xây dựng, chế biến thực phẩm và nhà hàng. Chúng tôi cũng đã bắt đầu hỗ trợ tuyển tài xế xe tải và nhân viên kho. Các ngành khác cũng xin cứ trao đổi. Trang chi tiết từng ngành hiện bằng tiếng Nhật.</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">5 bước,<br>từ tư vấn đến ổn định.</h2><div class="txt"><p>Tư vấn miễn phí, kể cả khi chưa quyết định số lượng, vị trí hay thời điểm tuyển.</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>Tư vấn</h3><p>Lắng nghe nhu cầu và khó khăn của quý doanh nghiệp, miễn phí.</p></div>
    <div><b>STEP 02</b><h3>Đề xuất</h3><p>Đưa ra kế hoạch nhân sự và lịch trình phù hợp.</p></div>
    <div><b>STEP 03</b><h3>Kết nối</h3><p>Giới thiệu ứng viên phù hợp và tổ chức phỏng vấn.</p></div>
    <div><b>STEP 04</b><h3>Vào làm</h3><p>Lo trọn gói thủ tục tư cách lưu trú, visa.</p></div>
    <div><b>STEP 05</b><h3>Hỗ trợ ổn định</h3><p>Theo sát cuộc sống và công việc sau khi vào làm để gắn bó lâu dài.</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_VI = ['Hướng dẫn trước khi nhập cảnh', 'Đưa đón tại sân bay', 'Hỗ trợ nhà ở và các hợp đồng cần cho cuộc sống', 'Hướng dẫn về cuộc sống tại Nhật', 'Đi cùng khi làm thủ tục hành chính', 'Tạo cơ hội học tiếng Nhật', 'Tiếp nhận tư vấn và khiếu nại', 'Thúc đẩy giao lưu với người Nhật', 'Hỗ trợ chuyển việc (khi bị cắt giảm nhân sự…)', 'Phỏng vấn định kỳ và báo cáo cơ quan nhà nước'];
  const FAQ_TG_VI = [
    ['Thực tập sinh kỹ năng và Kỹ năng đặc định khác nhau thế nào?', '<p>Thực tập sinh kỹ năng là chế độ để người nước ngoài học kỹ năng và kiến thức tại Nhật. Còn Kỹ năng đặc định là tư cách lưu trú để tiếp nhận nhân lực nước ngoài làm việc được ngay trong các ngành thiếu người.</p><p>Chế độ mới “Lao động phát triển kỹ năng” (育成就労) thay thế thực tập sinh, và người lao động có thể đi tiếp lên Kỹ năng đặc định.</p><div class="fpath"><span>育成就労 (tối đa 3 năm)</span><i>→</i><span>Kỹ năng đặc định số 1 (tối đa 5 năm)</span><i>→</i><span class="hl">Kỹ năng đặc định số 2 (gia hạn không giới hạn)</span></div><p>Khi lên Kỹ năng đặc định số 2, người lao động có thể làm việc lâu dài và đưa vợ/chồng, con sang sống cùng.</p>'],
    ['Tuyển một lao động Kỹ năng đặc định mất bao lâu?', 'Thường khoảng 1–3 tháng với ứng viên đang ở Nhật, khoảng 3–6 tháng khi tuyển từ nước ngoài. Tuỳ theo công việc và tư cách lưu trú hiện tại của ứng viên.'],
    ['Trình độ tiếng Nhật của họ như thế nào?', 'Lao động Kỹ năng đặc định đã đỗ kỳ thi tiếng Nhật và kỳ thi kỹ năng, có thể giao tiếp ở mức cần thiết cho công việc hằng ngày.'],
    ['Những ngành nào được tuyển?', '19 ngành được phép theo chế độ, gồm chế tạo, xây dựng, chế biến thực phẩm, nhà hàng, vận tải ô tô (tài xế) và kho vận.'],
    ['Họ được làm việc bao nhiêu năm?', 'Kỹ năng đặc định số 1 tối đa 5 năm. Người đáp ứng điều kiện có thể chuyển lên số 2, không giới hạn số lần gia hạn.'],
    ['Có bắt buộc hỗ trợ sau khi tuyển không?', 'Có. Doanh nghiệp tiếp nhận lao động Kỹ năng đặc định có nghĩa vụ hỗ trợ theo luật. BIGLIGHT hỗ trợ cuộc sống và lo các thủ tục.'],
    ['Có tuyển trực tiếp từ nước ngoài được không?', 'Được. Chúng tôi hỗ trợ từ phỏng vấn đến thủ tục nhập cảnh.'],
    ['Chỉ hỏi tư vấn trước có được không?', 'Hoàn toàn được. Xin cứ liên hệ dù chỉ muốn trao đổi về tình trạng thiếu người hay kế hoạch tuyển dụng.'],
  ];
  const tokutei = () => pg({ title: 'Tuyển dụng và hỗ trợ lao động Kỹ năng đặc định | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'Kỹ năng đặc định (特定技能) là gì? Số 1 và số 2, so sánh với thực tập sinh và chế độ mới 育成就労, cùng 10 mục hỗ trợ bắt buộc mà BIGLIGHT đảm nhận với tư cách tổ chức hỗ trợ đăng ký.', body: `
${pageHead('Specified Skilled Worker', 'Kỹ năng đặc định', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'Lao động Kỹ năng đặc định tại nơi làm việc')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">Nhân lực nước ngoài làm được ngay<br>cho nơi đang thiếu người.</p>
  <p class="lead16">Kỹ năng đặc định (特定技能) là tư cách lưu trú cho người nước ngoài có kỹ năng và tiếng Nhật ở mức nhất định, làm việc trong 19 ngành đang thiếu nhân lực trầm trọng. BIGLIGHT đảm nhận từ giới thiệu ứng viên, thủ tục tư cách lưu trú đến hỗ trợ sau khi vào làm.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Kỹ năng đặc định là gì?</h2><div class="txt"><p>Tư cách lưu trú bắt đầu từ tháng 4/2019, dành cho người nước ngoài làm việc được ngay tại những nơi thiếu nhân lực.</p></div></div>
  <ul class="sysck">
    <li>Tư cách lưu trú để làm việc trong <b>19 ngành</b> thiếu nhân lực trầm trọng (điều dưỡng, xây dựng, chế tạo sản phẩm công nghiệp, chế biến thực phẩm, nhà hàng, vận tải ô tô…)</li>
    <li><b>Kỹ năng đặc định số 1</b>: đã đỗ kỳ thi kỹ năng và tiếng Nhật, làm được ngay. Tối đa 5 năm</li>
    <li><b>Kỹ năng đặc định số 2</b>: người có tay nghề cao. Không giới hạn số lần gia hạn; đủ điều kiện thì được đưa gia đình sang</li>
    <li>Người hoàn thành tốt thực tập sinh số 2 được chuyển sang mà không cần thi; thực tập sinh đã về nước cũng có thể quay lại</li>
    <li>Từ tháng 4/2027, “Lao động phát triển kỹ năng” (育成就労) thay thế thực tập sinh; người hoàn thành cũng chuyển được sang Kỹ năng đặc định</li>
    <li>Doanh nghiệp tiếp nhận có 10 mục nghĩa vụ hỗ trợ, có thể uỷ thác toàn bộ cho tổ chức hỗ trợ đăng ký (BIGLIGHT)</li>
  </ul>
  <h3 class="ctitle">So sánh các chế độ</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>Thực tập sinh kỹ năng</th><th>育成就労 (mới)</th><th class="hl">Kỹ năng đặc định số 1</th><th class="hl2">Kỹ năng đặc định số 2</th></tr></thead>
    <tbody>
      <tr><th>Mục đích</th><td>Đóng góp quốc tế qua chuyển giao kỹ năng</td><td>Đào tạo, đảm bảo nhân lực trình độ số 1</td><td class="hl">Nhân lực làm được ngay cho ngành thiếu người</td><td class="hl2">Giữ chân lâu dài nhân lực tay nghề cao</td></tr>
      <tr><th>Bắt đầu</th><td>1993<br><small>Chuyển dần sang 育成就労 từ 2027</small></td><td>Tháng 4/2027</td><td class="hl">Tháng 4/2019</td><td class="hl2">Tháng 4/2019<br><small>Mở rộng ngành năm 2023</small></td></tr>
      <tr><th>Thời gian lưu trú</th><td>Tối đa 5 năm</td><td>Nguyên tắc 3 năm</td><td class="hl">Tổng cộng 5 năm</td><td class="hl2">Gia hạn không giới hạn</td></tr>
      <tr><th>Thi khi nhập cảnh</th><td>Không<br><small>Chỉ điều dưỡng yêu cầu tiếng Nhật</small></td><td>Không<br><small>Một số ngành yêu cầu tiếng Nhật</small></td><td class="hl">Thi kỹ năng và tiếng Nhật<br><small>Miễn nếu đã xong thực tập sinh số 2</small></td><td class="hl2">Thi số 2 của ngành và kinh nghiệm thực tế</td></tr>
      <tr><th>Chuyển việc</th><td>Về nguyên tắc không được</td><td>Được nếu đủ điều kiện</td><td class="hl">Được trong cùng nhóm công việc</td><td class="hl2">Được trong cùng nhóm công việc</td></tr>
      <tr><th>Gia đình</th><td>Không</td><td>Không</td><td class="hl">Về nguyên tắc không</td><td class="hl2">Được<br><small>Vợ/chồng và con</small></td></tr>
      <tr><th>Đơn vị hỗ trợ</th><td>Nghiệp đoàn quản lý</td><td>Tổ chức hỗ trợ giám sát</td><td class="hl">Tổ chức hỗ trợ đăng ký</td><td class="hl2">Không có nghĩa vụ hỗ trợ</td></tr>
    </tbody>
  </table></div>
  <p class="src">Nguồn: biên soạn dựa trên “Tổng quan các chế độ về lao động nước ngoài” của Cục Quản lý Xuất nhập cảnh và Lưu trú Nhật Bản. Chế độ có thể thay đổi, xin xem tài liệu mới nhất của Cục.</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Đảm nhận toàn bộ hỗ trợ bắt buộc<br>với tư cách tổ chức hỗ trợ đăng ký.</h2><div class="txt"><p>10 mục hỗ trợ theo luật, thực hiện bằng tiếng mẹ đẻ của người lao động (Việt, Indonesia, Myanmar, Nepal).</p></div></div>
  <div class="sup10">
    ${SUP10_VI.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Kênh tuyển dụng riêng</h2><div class="txt"><p>Chúng tôi vận hành trang web bằng tiếng mẹ đẻ và hội thảo miễn phí cho người Việt Nam và Indonesia, kết nối trực tiếp với những người đang hướng tới Kỹ năng đặc định số 2.</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_VI)}
${contactBox()}
` });

  const FAQ_EN_VI = [
    ['Gijinkoku và Kỹ năng đặc định khác nhau thế nào?', 'Visa “Kỹ thuật, tri thức nhân văn, nghiệp vụ quốc tế” dành cho người tốt nghiệp đại học hoặc có kiến thức chuyên môn. Họ làm công việc chuyên môn, sử dụng chuyên môn hoặc ngoại ngữ, không phải công việc đơn giản. Được đưa gia đình sang, và có thể tuyển để đào tạo thành quản lý trong tương lai.'],
    ['Có thể tuyển cho những công việc nào?', 'Các công việc chuyên môn về IT (kỹ sư hệ thống, lập trình viên), chế tạo – kỹ thuật (thiết kế máy, kỹ thuật sản xuất, quản lý chất lượng), văn phòng – kinh doanh (xuất nhập khẩu, kinh doanh nước ngoài) và ngôn ngữ (phiên dịch, biên dịch).'],
    ['Tiếng Nhật của họ ở mức nào?', 'Chủ yếu từ N2 trở lên. Chúng tôi giới thiệu người có thể hội thoại công việc và giao tiếp nội bộ.'],
    ['Có yêu cầu bằng cấp không?', 'Về nguyên tắc cần tốt nghiệp đại học. Chúng tôi cũng giới thiệu người tốt nghiệp trường chuyên môn tại Nhật. Mối liên quan giữa chuyên ngành và công việc sẽ bị xét, nên chúng tôi cùng doanh nghiệp xác định rõ công việc trước khi tuyển.'],
    ['Khi nào phát sinh chi phí?', 'Chúng tôi thu phí khi tuyển dụng thành công. Chưa tuyển được thì không mất chi phí nào.'],
  ];
  const engineer = () => pg({ title: 'Giới thiệu kỹ sư, chuyên gia (Gijinkoku) | BIGLIGHT Co., Ltd.', desc: 'Điều kiện, thời gian lưu trú và điểm khác với Kỹ năng đặc định của visa Kỹ thuật, tri thức nhân văn, nghiệp vụ quốc tế (技人国). BIGLIGHT giới thiệu kỹ sư, thiết kế, phiên dịch, xuất nhập khẩu, thu phí khi tuyển dụng thành công.', body: `
${pageHead('Engineer', 'Kỹ sư, chuyên gia', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'Kỹ sư vẽ thiết kế bằng CAD')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">Nhân lực trình độ cao, có chuyên môn<br>và tư duy quốc tế.</p>
  <p class="lead16">“Kỹ thuật, tri thức nhân văn, nghiệp vụ quốc tế” (技術・人文知識・国際業務, thường gọi là Gijinkoku) là visa lao động để sử dụng kiến thức và ngoại ngữ đã học ở đại học, trường chuyên môn. Người có visa này làm công việc chuyên môn, không phải công việc đơn giản.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Visa Kỹ thuật, tri thức nhân văn,<br>nghiệp vụ quốc tế là gì?</h2><div class="txt"><p>Visa lao động được người nước ngoài sử dụng nhiều nhất tại Nhật, dành cho người làm công việc chuyên môn bằng kiến thức hoặc ngoại ngữ.</p></div></div>
  <div class="vcat">
    <div><b>Kỹ thuật</b><small>技術</small><p>Công việc cần kiến thức khoa học tự nhiên như khoa học, kỹ thuật</p><span>Ví dụ: kỹ sư hệ thống, thiết kế máy, CAD, kỹ thuật sản xuất</span></div>
    <div><b>Tri thức nhân văn</b><small>人文知識</small><p>Công việc cần kiến thức về luật, kinh tế, xã hội học và khoa học nhân văn</p><span>Ví dụ: kế toán, kế hoạch kinh doanh, marketing, hành chính</span></div>
    <div><b>Nghiệp vụ quốc tế</b><small>国際業務</small><p>Công việc cần tư duy, cảm quan dựa trên văn hoá nước ngoài</p><span>Ví dụ: phiên dịch, biên dịch, giao dịch nước ngoài, dạy ngoại ngữ, thiết kế</span></div>
  </div>
  <ul class="sysck">
    <li><b>Học vấn, kinh nghiệm</b>: tốt nghiệp đại học (kể cả cao đẳng) hoặc trường chuyên môn tại Nhật, ngành liên quan. Không có bằng thì cần từ 10 năm kinh nghiệm (nghiệp vụ quốc tế từ 3 năm)</li>
    <li><b>Thời gian lưu trú</b>: 5 năm, 3 năm, 1 năm hoặc 3 tháng. Không giới hạn số lần gia hạn</li>
    <li><b>Gia đình</b>: vợ/chồng và con được sống cùng bằng visa “Gia đình” (家族滞在)</li>
    <li><b>Lương</b>: ít nhất bằng người Nhật làm cùng công việc</li>
    <li><b>Lưu ý</b>: không được làm riêng công việc đơn giản không cần chuyên môn (như dây chuyền nhà máy)</li>
  </ul>
  <h3 class="ctitle">Khác biệt với Kỹ năng đặc định</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">Kỹ thuật, tri thức nhân văn, nghiệp vụ quốc tế</th><th>Kỹ năng đặc định số 1</th></tr></thead>
    <tbody>
      <tr><th>Học vấn</th><td class="hl">Về nguyên tắc tốt nghiệp đại học, trường chuyên môn</td><td>Không yêu cầu (đỗ thi kỹ năng, tiếng Nhật)</td></tr>
      <tr><th>Công việc</th><td class="hl">Chuyên môn (văn phòng)</td><td>Chủ yếu công việc tại hiện trường</td></tr>
      <tr><th>Thời gian lưu trú</th><td class="hl">Gia hạn không giới hạn</td><td>Tổng cộng 5 năm (số 2 không giới hạn)</td></tr>
      <tr><th>Gia đình</th><td class="hl">Được</td><td>Về nguyên tắc không</td></tr>
      <tr><th>Nghĩa vụ hỗ trợ</th><td class="hl">Không</td><td>Có (10 mục)</td></tr>
      <tr><th>Phát triển sự nghiệp</th><td class="hl">Có thể đào tạo thành quản lý, cán bộ chủ chốt</td><td>Nhân lực nòng cốt tại hiện trường</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Các vị trí chính</h2><div class="txt"><p>Chúng tôi đánh giá kinh nghiệm, tiếng Nhật và chuyên môn để đề xuất người phù hợp nhất.</p></div></div>
  <div class="jobs4">
    <div><h3>IT, hệ thống<small>IT</small></h3><p>Kỹ sư hệ thống / Lập trình viên / Kỹ sư hạ tầng / Kỹ sư web</p></div>
    <div><h3>Chế tạo, kỹ thuật<small>Engineering</small></h3><p>Thiết kế máy / Vận hành CAD / Kỹ thuật sản xuất / Quản lý chất lượng / Bảo trì thiết bị</p></div>
    <div><h3>Văn phòng, kinh doanh<small>Business</small></h3><p>Xuất nhập khẩu / Kinh doanh nước ngoài / Kế hoạch kinh doanh / Kế toán, hành chính</p></div>
    <div><h3>Phiên dịch, biên dịch<small>Language</small></h3><p>Phiên dịch / Biên dịch / Điều phối nhân viên nước ngoài</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_VI)}
${contactBox()}
` });

  // ---------- TUYỂN DỤNG ----------
  const recruit = () => pg({ title: 'Tuyển dụng: công việc kết nối nhân lực nước ngoài và doanh nghiệp Nhật | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'Làm việc tại BIGLIGHT ở Nagoya. Chúng tôi tuyển nhân viên kinh doanh doanh nghiệp, kinh doanh chăm sóc khách hàng và nhân viên hỗ trợ người nước ngoài. Không phân biệt quốc tịch, chào đón người Indonesia, Nepal và các nước khác.', body: `
${require('../opening.cjs').html(["Thử thách", "Tinh thần đồng đội", "Đổi mới"],"Cùng chúng tôi kết nối Nhật Bản với thế giới.")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>Thử thách</b><i aria-hidden="true">×</i><b>Tinh thần đồng đội</b><i aria-hidden="true">×</i><b>Đổi mới</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">Tuyển dụng: </span> <span class="ln">Cùng chúng tôi kết nối</span> <span class="ln">Nhật Bản với thế giới.</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="Ảnh tập thể đội ngũ BIGLIGHT" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">Kết nối người muốn làm việc tại Nhật với doanh nghiệp đang cần người, <span class="rc-mk">bằng sự tin cậy</span>.</p>
    <p class="rc-in">Đó là công việc của BIGLIGHT.</p>
    <p class="rc-in">Việt Nam, Indonesia, Myanmar, Nepal.</p>
    <p class="rc-in">Dù đến từ nước nào, <span class="rc-mk">nỗi lo của người lao động</span> đều giống nhau.</p>
    <p class="rc-in">Ngôn ngữ, thủ tục, cuộc sống. Chúng tôi cùng họ vượt qua từng điều một.</p>
    <p class="rc-in">Vì là công ty trẻ, <span class="rc-mk">đề xuất của mỗi người nhanh chóng thành hiện thực</span>.</p>
    <p class="rc-in">Khó khăn thì giúp nhau, nỗ lực và thành quả được ghi nhận xứng đáng.</p>
    <p class="rc-in">Không phân biệt quốc tịch hay kinh nghiệm trước đây.</p>
    <p class="rc-in">Nếu bạn muốn thử thách, hãy cùng chúng tôi làm <span class="rc-mk">công việc kết nối Nhật Bản và thế giới</span>.</p>
    <div class="rc-nat"><span><strong>Không phân biệt quốc tịch — chào đón người Nhật, Việt Nam, Indonesia, Nepal và nhiều nước khác.</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>Xem thông tin tuyển dụng</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>Chia sẻ của nhân viên</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">3 điều đội ngũ BIGLIGHT<br>luôn coi trọng.</h2></div>
      <p>Trụ sở Nagoya và văn phòng Kanto kết nối, làm việc cùng nhau mỗi ngày.</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>Thử thách</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>Tinh thần đồng đội</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>Đổi mới</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>Thử thách</h3><p>Không ngại thay đổi, luôn tiếp tục thử thách mới. Biến thất bại thành bài học và không ngừng tiến lên. Vì là công ty trẻ, đề xuất của mỗi người đều nhanh chóng trở thành hiện thực.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>Tinh thần đồng đội</h3><p>Hợp sức cùng đồng nghiệp để tạo ra kết quả lớn hơn. Chúng tôi chiến thắng như một đội, không phải một mình. Khi gặp khó, mọi người giúp đỡ nhau; nỗ lực và kết quả luôn được ghi nhận xứng đáng.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>Đổi mới</h3><p>Không bằng lòng với hiện tại, luôn tìm cách cải tiến. Hôm nay làm ra cách làm tốt hơn hôm qua.</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">Chia sẻ của nhân viên</h2><p>Các thành viên BIGLIGHT kể về công việc của mình.</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nông Thanh Hùng" loading="lazy"></div>
        <div class="tx"><h3>Tôi phụ trách đề xuất cho doanh nghiệp, giới thiệu nhân sự và theo dõi sau khi vào làm.</h3>
          <div class="mt"><b>Năm thứ 4</b><span>Manager</span></div><div class="nm">Nông Thanh Hùng</div>
          <p>Điều hấp dẫn của công việc này là được thử sức với nhiều việc khác nhau và cảm nhận rõ sự trưởng thành của bản thân. Công ty trẻ và năng động, khi gặp khó mọi người luôn giúp đỡ nhau. Nỗ lực và kết quả được đánh giá đúng nên tôi làm việc với nhiều động lực. Đây là nơi rất phù hợp với người muốn thử thách điều mới và làm việc có trách nhiệm. Hãy cùng chúng tôi phát triển và xây dựng tương lai của BIGLIGHT.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>Tôi phụ trách đề xuất nhân sự cho doanh nghiệp, hỗ trợ tuyển dụng và theo dõi sau khi vào làm.</h3>
          <div class="mt"><b>Năm thứ 6</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>Được cả doanh nghiệp lẫn người tìm việc cảm ơn là niềm vui lớn nhất. Ở BIGLIGHT, tôi vừa phát huy được kinh nghiệm vừa được thử sức với việc mới. Có điều gì chưa hiểu cũng dễ hỏi, mọi người cùng nhau tiến bộ. Công việc này hợp với người thích tiếp xúc và biết hành động vì người khác. Hãy cùng tích luỹ kinh nghiệm và nâng đỡ bước đi mới của thật nhiều người.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Lê Thế Quang" loading="lazy"></div>
        <div class="tx"><h3>Tôi hỗ trợ cuộc sống cho lao động Kỹ năng đặc định và kỹ sư, đồng thời liên lạc, điều phối với doanh nghiệp.</h3>
          <div class="mt"><b>Năm thứ 2, tuyển mới tốt nghiệp</b><span>Sales</span></div><div class="nm">Lê Thế Quang</div>
          <p>Nhìn thấy người nước ngoài yên tâm làm việc tại Nhật, tôi cảm nhận được ý nghĩa của công việc này. Sau khi vào công ty, các anh chị hướng dẫn rất tận tình nên tôi yên tâm học việc. Nhiều nhân viên trẻ, môi trường vui vẻ, dễ chia sẻ ý kiến. Tôi giới thiệu công việc này cho người thích hỗ trợ người khác hoặc muốn phát triển bằng tiếng Nhật. Hãy cùng học hỏi và chủ động thử thách những điều mới.</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="Người trước">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="Người tiếp theo">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">Lộ trình nghề nghiệp</h2><p>Sau khi vào công ty, mỗi năm bạn đảm nhận vai trò rộng hơn: bắt đầu từ nền tảng tuyển dụng, tiếp đến phụ trách chính khách hàng, rồi mở khách hàng mới và marketing.</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>Năm thứ 1</b></div><h3>Học nền tảng tuyển dụng</h3><p>Bạn phụ trách công việc tuyển dụng nhân sự, đồng thời học từ đầu các hồ sơ cần cho thủ tục đăng ký và vào công ty.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>Năm thứ 2</b></div><h3>Phụ trách chính khách hàng</h3><p>Bạn học quản trị kinh doanh và được giao làm người phụ trách chính của doanh nghiệp khách hàng.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>Năm thứ 3</b></div><h3>Mở khách hàng mới, marketing</h3><p>Bạn thử sức với việc mở khách hàng mới và marketing.</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>BIGLIGHT qua những con số</h2><small>* Số người đã giới thiệu và số doanh nghiệp đối tác tính đến tháng 6/2026</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>Năm thành lập</span><b>2021<i></i></b></div><div class="rc-in"><span>Người đã giới thiệu</span><b>500<i>+</i></b></div><div class="rc-in"><span>Doanh nghiệp đối tác</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">Thông tin tuyển dụng</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>Vị trí tuyển</dt><dd class="pos"><span><b>① Kinh doanh doanh nghiệp (B2B)</b><small>Đề xuất dịch vụ nhân sự cho doanh nghiệp Nhật</small></span><span><b>② Kinh doanh chăm sóc khách hàng</b><small>Theo dõi, xây dựng quan hệ với khách hàng hiện có</small></span><span><b>③ Nhân viên quản lý, hỗ trợ người nước ngoài</b><small>Hỗ trợ cuộc sống và công việc của nhân viên nước ngoài</small></span></dd></div>
    <div><dt>Hình thức</dt><dd>Nhân viên chính thức (toàn thời gian)<br>Thời hạn hợp đồng: không xác định thời hạn</dd></div>
    <div><dt>Thử việc</dt><dd>3 tháng (điều kiện làm việc không thay đổi trong thời gian thử việc)</dd></div>
    <div><dt>Nơi làm việc</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (trụ sở chính)<br>(Phạm vi thay đổi) văn phòng do công ty chỉ định<br>(Cấm hút thuốc trong nhà)</dd></div>
    <div><dt>Phạm vi thay đổi công việc</dt><dd>Công việc do công ty chỉ định</dd></div>
    <div><dt>Giờ làm việc</dt><dd>9:00–18:00 (nghỉ trưa 1 tiếng)</dd></div>
    <div><dt>Ngày nghỉ</dt><dd>Nghỉ thứ Bảy, Chủ nhật, ngày lễ (nghỉ 2 ngày/tuần)</dd></div>
    <div><dt>Lương</dt><dd>Lương tháng 210.000–350.000 yên (theo kinh nghiệm, năng lực)<br>Thưởng 2 lần/năm</dd></div>
    <div><dt>Phụ cấp</dt><dd><ul><li>Phụ cấp nhà ở: 20.000 yên/tháng</li><li>Phụ cấp kinh doanh: 0–60.000 yên/tháng</li><li>Nhân viên kinh doanh: được cấp xe công ty, hoặc công ty thuê lại xe cá nhân (phụ cấp xe)</li><li>Hỗ trợ toàn bộ chi phí đi lại (theo thực tế)</li><li>Công ty cấp máy tính xách tay, điện thoại</li></ul></dd></div>
    <div><dt>Đối tượng tuyển</dt><dd>Không phân biệt quốc tịch<br>Chào đón người Nhật, Việt Nam, Indonesia, Nepal, Myanmar và nhiều nước khác. Rất hoan nghênh người muốn làm việc bằng tiếng mẹ đẻ (tiếng Indonesia, tiếng Nepal…).</dd></div>
    <div><dt>Điều kiện ứng tuyển</dt><dd><ul><li>Sử dụng được Google Workspace (Docs, Sheets, Forms…)</li><li>Có tinh thần trách nhiệm, coi trọng làm việc nhóm</li><li>Người nước ngoài: tiếng Nhật N2 trở lên, tốt nghiệp trường chuyên môn hoặc đại học tại Nhật (hoặc tương đương)</li></ul></dd></div>
    <div><dt>Phúc lợi</dt><dd><ul><li>Đầy đủ bảo hiểm xã hội, bảo hiểm thất nghiệp, bảo hiểm tai nạn lao động</li><li>Cơ hội thăng tiến, phát triển sự nghiệp</li></ul></dd></div>
    <div><dt>Cách ứng tuyển</dt><dd>Vui lòng liên hệ qua điện thoại hoặc biểu mẫu liên hệ.<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">052-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">Đây là bản dịch tiếng Việt. <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">Thông tin tuyển dụng tiếng Nhật</a> là bản chính thức. Thông tin cá nhân bạn cung cấp chỉ dùng cho việc tuyển dụng, theo <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">Chính sách bảo mật (tiếng Nhật)</a>.</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">Quy trình tuyển chọn</h2><p>Từ khi ứng tuyển đến khi vào làm mất khoảng 2–4 tuần.</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>Ứng tuyển</h3><p>Liên hệ qua điện thoại hoặc biểu mẫu.</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>Phỏng vấn</h3><p>1–2 lần tại trụ sở Nagoya hoặc trực tuyến.</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>Nhận việc</h3><p>Thông báo điều kiện và trao đổi ngày vào làm.</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>Vào làm</h3><p>Anh chị đi trước kèm cặp một – một.</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">Video giới thiệu công việc</h2><p>Video 3 phút rưỡi giới thiệu công việc của BIGLIGHT và một ngày của nhân viên kinh doanh. (Thuyết minh bằng tiếng Nhật.)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="Video giới thiệu công việc của BIGLIGHT"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">Ứng tuyển / liên hệ</h2>
  <p>Vui lòng liên hệ qua điện thoại hoặc biểu mẫu liên hệ.</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">052-908-7944</a><a class="rc-btn g" href="${L('contact/') + '?t=job'}"><span>Ứng tuyển / liên hệ</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- LIÊN HỆ ----------
  const contact = () => pg({ title: 'Liên hệ | BIGLIGHT Co., Ltd.', desc: 'Liên hệ BIGLIGHT về tuyển dụng lao động nước ngoài tại Nhật, hợp tác với công ty phái cử hoặc cơ hội việc làm. Có thể liên hệ bằng tiếng Việt hoặc tiếng Nhật.', body: `
${pageHead('Contact', 'Liên hệ')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">Điện thoại</span><a class="telk" href="tel:+81529087944"><b>052-908-7944</b></a><span class="hr">Thứ Hai–Thứ Sáu 9:00–18:00 (giờ Nhật)</span></div>
    Có thể liên hệ bằng tiếng Việt hoặc tiếng Nhật. Chúng tôi trả lời trong vòng 3 ngày làm việc.
    <p class="tel-sub">Người lao động có thể nhắn tin qua <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> hoặc <a href="https://m.me/biglight0812">Messenger</a>.</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Nhật Bản</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">Nội dung liên hệ<small>Bắt buộc</small></label><select id="cf-type" name="type"><option value="ベトナム語サイト：採用の相談（企業）">Tuyển dụng lao động nước ngoài (doanh nghiệp)</option><option value="ベトナム語サイト：提携（送り出し機関・学校）">Hợp tác (công ty phái cử, trường học)</option><option value="ベトナム語サイト：求職者・外国人材">Người tìm việc, người lao động</option><option value="ベトナム語サイト：採用応募（BIGLIGHT）">Ứng tuyển vào BIGLIGHT</option><option value="ベトナム語サイト：その他">Khác</option></select>
    <label for="cf-co">Công ty / tổ chức<small class="opt">Không bắt buộc</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="Công ty ABC"></div>
    <label for="cf-nm">Họ tên<small>Bắt buộc</small></label><div class="fld" data-err="Vui lòng nhập mục này"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="Nguyễn Văn A" required></div>
    <label for="cf-em">Email<small>Bắt buộc</small></label><div class="fld" data-err="Vui lòng nhập đúng địa chỉ email"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@gmail.com" required></div>
    <label for="cf-tel">Số điện thoại / WhatsApp<small>Bắt buộc</small></label><div class="fld" data-err="Vui lòng nhập mục này"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="090-0000-0000 / +84 …" required></div>
    <label for="cf-msg">Nội dung<small>Bắt buộc</small></label><div class="fld" data-err="Vui lòng nhập mục này"><textarea id="cf-msg" name="message" placeholder="Bạn muốn trao đổi điều gì?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">Gửi<span class="circ">→</span></button></div>
    <p class="note">Thông tin cá nhân của bạn được xử lý theo <a href="${r}privacy/index.html" hreflang="ja">Chính sách bảo mật (tiếng Nhật)</a>. Email xác nhận tự động được gửi bằng tiếng Nhật.</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>Cảm ơn bạn đã liên hệ.</b><p>Chúng tôi sẽ trả lời trong vòng 3 ngày làm việc. Nếu cần gấp, vui lòng gọi 052-908-7944.</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'vi/index.html': home(),
    'vi/about/index.html': about(),
    'vi/about/message/index.html': message(),
    'vi/about/company/index.html': company(),
    'vi/service/index.html': service(),
    'vi/service/tokutei-ginou/index.html': tokutei(),
    'vi/service/engineer/index.html': engineer(),
    'vi/recruit/index.html': recruit(),
    'vi/contact/index.html': contact(),
  };
};
