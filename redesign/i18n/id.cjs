// Trang tiếng Indonesia /id/ (2026-12-06). Dịch từ en.cjs; bố cục + class giữ nguyên như bản Nhật / en.cjs.
// Sửa câu chữ tiếng Nhật ở build.cjs → nhớ sửa câu tương ứng ở en.cjs, vi.cjs và ở đây.
// KHÔNG có: tin tức, 導入事例, 資料請求, trang ホーチミン (công ty HCM đã huỷ 2026-11-20).
module.exports = (H) => {
  const { page, pageHead, pill, circ, slant, faq, heroSlide, HERO_FIT, FIELDS, fieldImg, GLB, LANGS, isLive } = H;
  const r = '/';
  const L = (p) => '/id/' + p;           // đường dẫn trang tiếng Indonesia
  const pg = (o) => page(Object.assign({ lang: 'id', root: r }, o));
  const JA = ' <small class="jao">(bahasa Jepang)</small>';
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
      <div><div class="en">Contact</div><div class="ja-lb">Konsultasi gratis</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${L('service/index.html')}">
      <div><div class="en">Service</div><div class="ja-lb">Layanan kami</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
  const faqSec = (list) => `<section class="blk faq-sec" id="faq"><div class="wrap side" style="margin-top:0">
  <h2 class="en">FAQ<small class="ja-sub">Pertanyaan yang sering diajukan</small></h2>
  ${faq(list)}
</div></section>`;
  const heroDev = (lap, ph, name) => `<div class="hd2"><div class="ph2"><div class="pf"><img src="${r}img/${ph}" alt="${name} di ponsel"></div></div><div class="lp2"><div class="sc2"><img src="${r}img/${lap}" alt="${name} di komputer"></div></div><div class="bs2"><i class="sh"></i><i class="nt"></i><i class="ud"></i><i class="pt"><b></b><b></b><b></b></i></div></div>`;

  // ---------- HOME ----------
  const home = () => pg({ home: true, title: 'BIGLIGHT Co., Ltd. | Rekrutmen dan dukungan tenaga kerja asing di Jepang (Nagoya)', desc: 'BIGLIGHT Co., Ltd. adalah Lembaga Pendukung Terdaftar dan agen penempatan kerja berizin di Nagoya. Kami memperkenalkan Pekerja Berketerampilan Spesifik (Tokutei Ginou) dan insinyur kepada perusahaan Jepang, serta mendampingi mereka sejak rekrutmen hingga menetap dengan nyaman.', body: `
<div class="opening" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<section class="hero">
  <div class="tx">
    <h1>Membawa Jepang<br>tumbuh<br>mendunia.</h1>
    <p class="sub">Powering Japan’s Growth, Globally.</p>
    <div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="vis">
    ${heroSlide('<img class="mt" src="' + r + 'img/hero-meeting5.jpg" width="1600" height="892" alt="Tim BIGLIGHT membahas rencana bisnis dalam rapat">', true)}
    ${heroSlide(heroDev('desk-job2.jpg', 'shot-job2.jpg', 'BIGLIGHT JOB'), false, 'devs')}
    ${heroSlide(heroDev('desk-academy.jpg', 'shot-academy.jpg', 'BIGLIGHT Academy'), false, 'devs')}
  </div>
  <div class="scrl"></div>
  ${HERO_FIT}
</section>

<section class="message"><div class="wrap">
  <div class="t tag">Spesialis Tokutei Ginou<span>｜</span>Lembaga Pendukung Terdaftar</div>
  <p>Kami tidak berhenti pada memperkenalkan tenaga kerja.<br><span class="mph">Sejak rekrutmen hingga menetap dengan nyaman,</span> <span class="mph">kami selalu mendampingi perusahaan Jepang</span> <span class="mph">dan pekerja asing.</span></p>
  <div class="more">${pill('Tentang kami', L('about/index.html'))}</div>
</div></section>
${require('../partners.cjs').html(r,'id')}

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Service</h2><div class="ja-lb">Bidang usaha kami</div></div></div>
  <div class="rows">
    <a class="row" href="${L('service/tokutei-ginou/index.html')}"><div class="nm"><span class="nm-en">Specified Skilled Worker</span><small>Rekrutmen dan dukungan</small></div><div class="ds">Tenaga kerja siap pakai untuk industri yang kekurangan pekerja. Sebagai Lembaga Pendukung Terdaftar, kami menangani semuanya, mulai dari rekrutmen dan wawancara hingga dukungan setelah mulai bekerja.</div>${circ()}</a>
    <a class="row" href="${L('service/engineer/index.html')}"><div class="nm"><span class="nm-en">Engineer / Specialist</span><small>Penempatan tenaga profesional</small></div><div class="ds">Insinyur, penerjemah, staf perdagangan internasional, dan tenaga profesional lain dengan visa “Engineer / Spesialis Humaniora / Layanan Internasional”.</div>${circ()}</a>
  </div>
  <div class="more-r"><a href="${L('service/index.html')}">Lihat layanan kami <span class="ar">→</span></a></div>
</div></section>

<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">BIGLIGHT dalam angka</div></div></div>
  <div class="kstats"><div><b>500.000<i>+</i></b><span>Anggota komunitas</span></div><div><b>600<i>+</i></b><span>Pekerja yang ditempatkan</span></div><div><b>80<i>+</i></b><span>Perusahaan klien</span></div></div><p class="kstats-note">* Anggota komunitas: total anggota komunitas media sosial yang kami kelola (satu orang bisa tergabung di beberapa grup). Jumlah pekerja yang ditempatkan dan perusahaan klien per Desember 2026</p>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Partners</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Untuk lembaga pengirim<br>dan sekolah di luar negeri</h2><div class="txt"><p>Kami bekerja sama dengan lembaga pengirim, sekolah bahasa Jepang, dan pusat pelatihan yang mempersiapkan kandidat untuk ujian Tokutei Ginou. Kami memperkenalkan kandidat kepada perusahaan Jepang, mengurus prosedur visa bersama pihak pemberi kerja, dan mendampingi setiap pekerja setelah tiba di Jepang.</p><div style="margin-top:32px">${pill('Diskusikan kerja sama', L('contact/index.html') + '?t=partner')}</div></div></div>
</div></section>


<section class="sec recruit"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Recruit</h2><div class="ja-lb">Karier di BIGLIGHT</div></div>
    <div class="lead"><b>Mari hubungkan Jepang dan dunia bersama kami.</b>Dengan misi “Powering Japan’s Growth, Globally.”, kami mencari rekan kerja yang ingin mendukung orang-orang dari Vietnam, Indonesia, Myanmar, Nepal, dan berbagai negara lain, serta perusahaan yang mempekerjakan mereka. Semua kewarganegaraan dipersilakan.<div style="margin-top:40px">${pill('Lihat lowongan', L('recruit/index.html'))}</div></div></div>
</div></section>

<section class="band">
  <svg class="wave" viewBox="0 0 900 520" aria-hidden="true"></svg>
  <div class="wrap"><div class="big">Powering<br>Japan’s Growth,<br>Globally.</div><div class="tag">Membawa Jepang tumbuh<br>mendunia.</div></div>
</section>
${contactBox()}
` });

  // ---------- ABOUT ----------
  const about = () => pg({ title: 'Tentang kami: misi, visi, dan nilai | BIGLIGHT Co., Ltd.', desc: 'Misi kami adalah “Powering Japan’s Growth, Globally.” Dari Nagoya, BIGLIGHT menghubungkan tenaga kerja asing dengan perusahaan Jepang. Kenali misi, visi, dan lima nilai F.I.R.S.T. yang kami pegang bersama.', body: `
${pageHead('We are', 'Tentang kami', aboutTabs('mission'))}
<section class="blk" id="mission"><div class="wrap">
  <div class="lbl">Mission</div>
  <div class="two">
    <div><h2 class="chars">Membawa Jepang tumbuh mendunia.</h2><div class="sub-en">Powering Japan’s Growth, Globally.</div>
      <div class="illu"><img src="${r}img/illu-mission.svg" alt="Ilustrasi anak panah yang mengenai tengah sasaran"><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i><i class="fl d"></i></div></div>
    <div class="txt"><p>Perusahaan Jepang yang menghadapi kekurangan tenaga kerja,<br>dan orang-orang dari luar negeri yang ingin bekerja di Jepang.<br>Di antara keduanya ada hambatan bahasa, sistem, dan kehidupan sehari-hari.<br>Kami menghapus hambatan itu, satu per satu.</p>
    <p>Pekerjaan kami tidak berakhir pada perkenalan.<br>Mulai dari prosedur visa dan tempat tinggal hingga beradaptasi di tempat kerja,<br>kami membangun masyarakat di mana manusia dan perusahaan<br>saling percaya, melampaui batas kewarganegaraan —<br>dari Nagoya dan wilayah Tokai ke seluruh Jepang.</p></div>
  </div>
</div></section>
<section class="blk" id="vision"><div class="wrap">
  <div class="lbl">Vision</div>
  <div class="two">
    <div><h2>Menjadi jembatan paling tepercaya<br>bagi tenaga kerja asing di wilayah Tokai.</h2>
      <div class="txt" style="margin-top:40px"><p>Dari Tokai ke seluruh Jepang, dan ke dunia.<br>Kami akan terus membangun jembatan kepercayaan dan pertumbuhan.</p></div></div>
    <div class="illu" style="margin-top:0"><img src="${r}img/illu-vision.svg" alt="Ilustrasi dua orang memandang ke arah tujuan"><i class="fl a"></i><i class="fl b"></i><i class="fl d"></i></div>
  </div>
</div></section>
<section id="value" class="vscroll"><div class="vsticky">
  <div class="vband" aria-hidden="true"></div>
  <div class="vmarks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wrap vin">
    <div class="lbl vlbl">Value <span class="n">1/5</span></div>
    <div class="vstage"><div class="vslide on"><h2>Bertindak sekarang,<br>tanpa ragu.</h2><p>Kami mengubah waktu ragu-ragu menjadi hasil.<br>Membalas pertanyaan, mengurus prosedur — kami bergerak lebih dulu.<br>Kecepatan membangun kepercayaan perusahaan dan pekerja.</p><div class="k"><b>F</b>FAST</div></div><div class="vslide"><h2>Melihat inti masalah,<br>lalu fokus.</h2><p>Kami tidak melakukan hal yang tidak perlu.<br>Kami menemukan apa yang benar-benar menjadi kesulitan perusahaan dan apa yang benar-benar diinginkan pekerja,<br>lalu mencurahkan tenaga di sana.</p><div class="k"><b>I</b>INSIGHT</div></div><div class="vslide"><h2>Menuntaskan<br>sampai akhir.</h2><p>Kami tidak berhenti pada perkenalan.<br>Kehidupan setelah mulai bekerja, menetap dengan nyaman — kami bertanggung jawab sampai akhir.<br>Itulah janji kami sebagai Lembaga Pendukung Terdaftar.</p><div class="k"><b>R</b>RESPONSIBILITY</div></div><div class="vslide"><h2>Berani menghadapi<br>tantangan.</h2><p>Sistem baru. Industri baru.<br>Sebagai perusahaan muda, kami menyambut perubahan dan membuka jalan baru.</p><div class="k"><b>S</b>SPIRIT</div></div><div class="vslide"><h2>Menunjukkan rasa terima kasih<br>melalui tindakan.</h2><p>Kami tidak pernah menganggap apa pun sebagai hal yang biasa.<br>Kami membalas perusahaan, pekerja, dan mitra bukan dengan kata-kata, melainkan dengan tindakan.</p><div class="k"><b>T</b>THANKFUL</div></div></div>
    <div class="vdots"><button class="on" aria-label="1"></button><button aria-label="2"></button><button aria-label="3"></button><button aria-label="4"></button><button aria-label="5"></button></div>
  </div>
</div></section>
` });

  const message = () => pg({ title: 'Pesan dari CEO | BIGLIGHT Co., Ltd.', desc: 'Pesan dari Nguyen Thanh Tung, CEO BIGLIGHT. Lahir di Vietnam, ia mendirikan BIGLIGHT untuk menjadi jembatan antara pekerja asing dan perusahaan Jepang, sejak konsultasi pertama hingga menetap dengan nyaman.', body: `
${pageHead('We are', 'Pesan dari CEO', aboutTabs('message'))}
<section><div class="wrap side">
  <h2 class="en">Message</h2>
  <div>
    <div class="msg-ph"><img class="msg-photo" data-par="0.08" src="${r}img/ceo.jpg" alt="Nguyen Thanh Tung, CEO"></div>
    <div class="msg-body">
      <p>Terima kasih telah mengunjungi situs web BIGLIGHT Co., Ltd.</p>
      <p>Saya lahir di Vietnam. Selama tinggal dan bekerja di Jepang, saya melihat berbagai kesulitan yang dihadapi banyak pekerja asing dan perusahaan.</p>
      <p>Pekerja asing mungkin memiliki keinginan kuat untuk bekerja di Jepang, tetapi merasa cemas tentang bahasa, kehidupan sehari-hari, dan pekerjaan. Di sisi lain, banyak perusahaan Jepang kekurangan tenaga kerja tetapi tidak tahu harus berkonsultasi kepada siapa, dan khawatir tentang dukungan setelah perekrutan.</p>
      <p>Saya mendirikan BIGLIGHT untuk menjadi jembatan di antara keduanya.</p>
      <p>Kami tidak berhenti pada memperkenalkan tenaga kerja. Mulai dari konsultasi sebelum perekrutan, dukungan kehidupan setelah mulai bekerja, hingga beradaptasi di tempat kerja, kami menangani setiap orang dan setiap perusahaan dengan sungguh-sungguh.</p>
      <p>Kami masih perusahaan muda, tetapi kami tidak akan pernah melupakan rasa terima kasih kepada pelanggan. Kami bertindak cepat, tulus, dan bertanggung jawab, dan ingin selalu menjadi mitra yang dapat Anda percaya.</p>
      <p>Kami akan terus berupaya berkontribusi bagi masa depan perusahaan dan pekerja asing.</p>
      <p>Terima kasih atas dukungan Anda yang berkelanjutan kepada BIGLIGHT Co., Ltd.</p>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap&text=NguyenThanhTung%20"><div class="msg-sign">CEO　Nguyen Thanh Tung<span class="sig">Nguyen Thanh Tung</span></div>
    </div>
  </div>
</div></section>
` });

  const company = () => pg({ title: 'Profil perusahaan | BIGLIGHT Co., Ltd. (Nagoya, Jepang)', desc: 'Profil dan sejarah BIGLIGHT Co., Ltd., Kita-ku, Nagoya. Agen penempatan kerja berizin (23-ユ-302414) dan Lembaga Pendukung Terdaftar (21登-006596) untuk Pekerja Berketerampilan Spesifik (Tokutei Ginou).', body: `
${pageHead('We are', 'Profil perusahaan', aboutTabs('company'))}
<section><div class="wrap side">
  <h2 class="en">Company</h2>
  <dl class="dl">
    <div><dt>Nama perusahaan</dt><dd>BIGLIGHT Co., Ltd.（BIGLIGHT株式会社）</dd></div>
    <div><dt>CEO</dt><dd>Nguyen Thanh Tung</dd></div>
    <div><dt>Alamat</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Jepang</dd></div>
    <div><dt>Telepon</dt><dd><a class="telk" href="tel:+81529087944">+81-52-908-7944</a> (Faks +81-52-908-7267)</dd></div>
    <div><dt>Email</dt><dd><a class="bmail" data-u="ofni" data-d="pj.thgilgib" href="${L('contact/index.html')}">Formulir kontak</a><small class="bmail-n">Mohon tidak mengirim pesan penjualan atau penawaran.</small></dd></div>
    <div><dt>Didirikan</dt><dd>12 Agustus 2021</dd></div>
    <div><dt>Modal</dt><dd>5.000.000 JPY</dd></div>
    <div><dt>Nomor Badan Hukum (法人番号)</dt><dd>1180001147458</dd></div>
    <div><dt>Bidang usaha</dt><dd>Dukungan bagi Pekerja Berketerampilan Spesifik (Tokutei Ginou)<br>Penempatan tenaga profesional asing berkeahlian tinggi<br>Aplikasi pendukung (BIGLIGHT Portal / Academy / JOB)</dd></div>
    <div><dt>Izin</dt><dd>Izin usaha penempatan kerja berbayar No. 23-ユ-302414<br>Lembaga Pendukung Terdaftar No. 21登-006596</dd></div>
    <div><dt>Bank</dt><dd>Sumitomo Mitsui Banking Corporation<br>The Aichi Bank<br>The Chunichi Shinkin Bank</dd></div>
  </dl>
</div></section>
<section class="blk"><div class="wrap side" style="margin-top:0">
  <h2 class="en">History</h2>
  <dl class="dl">
    <div><dt>2021.8</dt><dd>Perusahaan didirikan (Nishi-ku, Nagoya)</dd></div>
    <div><dt>2021.12</dt><dd>Memperoleh izin penempatan kerja dan registrasi sebagai Lembaga Pendukung Terdaftar; mulai beroperasi</dd></div>
    <div><dt>2023.12</dt><dd>Memindahkan kantor ke Kita-ku, Nagoya</dd></div>
    <div><dt>2026.3</dt><dd>Membuka kantor cabang di wilayah Kanto</dd></div>
    <div><dt>2026.9</dt><dd>Meluncurkan aplikasi BIGLIGHT Portal / Academy / JOB (App Store, Google Play)</dd></div>
    <div><dt>2026.10</dt><dd>Terdaftar sebagai “Aichi SDGs Partner” (sistem registrasi SDGs Prefektur Aichi)</dd></div>
  </dl>
</div></section>
` });

  // ---------- SERVICE ----------
  const FIELD_ID = {
    kogyo: ['Manufaktur produk industri', 'Pengerjaan logam, perakitan peralatan listrik dan elektronik, perawatan permukaan logam, dan pekerjaan pabrik lainnya.', ''],
    kensetsu: ['Konstruksi', 'Pekerjaan teknik sipil, bangunan, serta infrastruktur dan utilitas. Kami mengurus keanggotaan JAC, rencana penerimaan, dan prosedur visa.', ''],
    inshoku: ['Manufaktur makanan dan minuman', 'Bidang Tokutei Ginou terbesar: pabrik makanan siap saji, roti, minuman, dan makanan lain yang beroperasi 24 jam.', ''],
    gaishoku: ['Jasa makanan (restoran)', 'Restoran dan layanan makanan. Penerimaan baru dari luar negeri pada dasarnya dihentikan sejak 13 April 2026 karena kuota sudah tercapai; pindah kerja di dalam Jepang dan peralihan dari pemagangan teknis masih dimungkinkan.', ''],
    unso: ['Transportasi kendaraan bermotor', 'Pengemudi truk (fokus utama), juga taksi dan bus. Ditambahkan ke program pada 2024; termasuk konversi SIM ke SIM Jepang.', 'Ditambahkan 2024'],
    soko: ['Pergudangan logistik', 'Pekerjaan gudang logistik seperti penerimaan, penyimpanan, dan pengambilan barang. Ditambahkan pada Januari 2026; penerimaan diperkirakan mulai tahun fiskal 2027.', 'Ditambahkan 2026'],
  };
  const fieldTiles = () => {
    const tile = (f) => `<a class="ftile" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_ID[f.slug][0]}"></div><div class="nm"><span>${FIELD_ID[f.slug][0]}</span><small>${f.ja}${JA}</small></div>${circ()}</a>`;
    const nw = FIELDS.filter((f) => f.isNew);
    return `<div class="ftiles">${FIELDS.filter((f) => !f.isNew).map(tile).join('')}</div>`
      + `<div class="fnews">${nw.map((f) => `<a class="fnew" href="${r}service/field/${f.slug}/index.html" hreflang="ja"><div class="im"><img src="${fieldImg(r, f)}" alt="${FIELD_ID[f.slug][0]}"></div><div class="tx"><span class="lb">NEW FIELD<small>${FIELD_ID[f.slug][2]}</small></span><b>${FIELD_ID[f.slug][0]}<small>${f.ja}${JA}</small></b><p>${FIELD_ID[f.slug][1]}</p></div>${circ()}</a>`).join('')}</div>`
      + `<dl class="dl" style="margin-top:48px">${FIELDS.filter((f) => !f.isNew).map((f) => `<div><dt>${FIELD_ID[f.slug][0]}</dt><dd>${FIELD_ID[f.slug][1]}</dd></div>`).join('')}</dl>`;
  };
  const service = () => pg({ title: 'Layanan kami: penempatan Tokutei Ginou dan Engineer | BIGLIGHT Co., Ltd.', desc: 'BIGLIGHT merekrut dan mendukung Pekerja Berketerampilan Spesifik (Tokutei Ginou) serta menempatkan tenaga profesional Engineer / Spesialis untuk perusahaan Jepang, dengan biaya hanya saat perekrutan berhasil. Bidang utama: manufaktur, konstruksi, manufaktur makanan, jasa makanan, transportasi, dan logistik.', body: `
${pageHead('Service', 'Layanan kami', serviceTabs('overview'))}
<section><div class="wrap lead-end">
  <p class="lead28">Satu pintu, dari rekrutmen hingga menetap.<br>Biaya hanya jika perekrutan berhasil.</p>
  <p class="lead16">Sebagai Lembaga Pendukung Terdaftar di Nagoya, BIGLIGHT memperkenalkan Pekerja Berketerampilan Spesifik (Tokutei Ginou) dan tenaga profesional Engineer / Spesialis, serta mendukung mereka setelah mulai bekerja — semuanya ditangani oleh tim kami sendiri.</p>
</div></section>
<section class="svc" id="s1"><div class="wrap">
  <div class="num">SERVICE-01</div>
  <div class="g">
    <div><h2><span class="nm-en">Specified Skilled Worker</span><small>Rekrutmen dan dukungan</small></h2>
      <p class="ds">Tenaga kerja asing siap pakai untuk 19 bidang yang kekurangan pekerja. Kami menangani rekrutmen, wawancara, prosedur visa, dan seluruh dukungan wajib sebagai Lembaga Pendukung Terdaftar.</p>
      <div class="acts"><div>Selengkapnya${pill('Tokutei Ginou', L('service/tokutei-ginou/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/svc-ssw2.jpg" alt="Pekerja Tokutei Ginou di lokasi konstruksi">
  </div>
</div></section>
<section class="svc" id="s2"><div class="wrap">
  <div class="num">SERVICE-02</div>
  <div class="g">
    <div><h2><span class="nm-en">Engineer / Specialist</span><small>Penempatan tenaga profesional</small></h2>
      <p class="ds">Kami memperkenalkan insinyur, penerjemah, staf perdagangan internasional, dan tenaga profesional lainnya. Kami mengusulkan orang yang tepat berdasarkan pengalaman, kemampuan bahasa Jepang, dan keahlian.</p>
      <div class="acts"><div>Selengkapnya${pill('Engineer / Spesialis', L('service/engineer/index.html'))}</div></div></div>
    <img class="photo" src="${r}img/engineer-cad.jpg" alt="Insinyur membuat desain dengan CAD">
  </div>
</div></section>
<section class="blk" id="fields"><div class="wrap">
  <div class="lbl">Fields</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Empat bidang utama kami,<br>ditambah transportasi dan logistik</h2><div class="txt"><p>Keunggulan kami ada di manufaktur, konstruksi, manufaktur makanan, dan jasa makanan. Kami juga mulai mendukung perekrutan pengemudi truk dan staf gudang logistik. Silakan tanyakan juga bidang lainnya. Halaman detail tiap bidang tersedia dalam bahasa Jepang.</p></div></div>
  ${fieldTiles()}
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Flow</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Lima langkah,<br>dari konsultasi hingga menetap.</h2><div class="txt"><p>Konsultasi gratis, meskipun jumlah perekrutan, jenis pekerjaan, atau waktunya belum ditentukan.</p></div></div>
  <div class="flow">
    <div><b>STEP 01</b><h3>Konsultasi</h3><p>Kami mendengarkan kebutuhan dan kendala Anda, tanpa biaya.</p></div>
    <div><b>STEP 02</b><h3>Proposal</h3><p>Kami mengusulkan rencana perekrutan dan jadwal.</p></div>
    <div><b>STEP 03</b><h3>Pencocokan</h3><p>Kami memperkenalkan kandidat yang sesuai dan mengatur wawancara.</p></div>
    <div><b>STEP 04</b><h3>Mulai bekerja</h3><p>Kami mengurus status izin tinggal dan prosedur visa dalam satu pintu.</p></div>
    <div><b>STEP 05</b><h3>Retensi</h3><p>Kami memantau kehidupan dan pekerjaan setelah mulai bekerja, agar dapat bertahan jangka panjang.</p></div>
  </div>
</div></section>
${contactBox()}
` });

  const SUP10_ID = ['Panduan sebelum keberangkatan', 'Penjemputan dan pengantaran di bandara', 'Bantuan tempat tinggal dan kontrak yang diperlukan untuk kehidupan sehari-hari', 'Orientasi kehidupan di Jepang', 'Pendampingan dalam prosedur administrasi publik', 'Kesempatan belajar bahasa Jepang', 'Penanganan konsultasi dan keluhan', 'Mendorong interaksi dengan masyarakat Jepang', 'Dukungan pindah kerja (misalnya saat terjadi PHK)', 'Wawancara berkala dan laporan kepada instansi pemerintah'];
  const FAQ_TG_ID = [
    ['Apa perbedaan antara Pemagangan Teknis dan Tokutei Ginou?', '<p>Pemagangan Teknis (Technical Intern Training) adalah program bagi warga asing untuk mempelajari keterampilan dan pengetahuan di Jepang. Tokutei Ginou adalah status izin tinggal untuk menerima tenaga kerja asing siap pakai di bidang yang kekurangan pekerja.</p><p>Program baru “Pengembangan Keterampilan Kerja” (育成就労) menggantikan Pemagangan Teknis, dan pekerja dapat melanjutkan ke Tokutei Ginou.</p><div class="fpath"><span>育成就労 (maks. 3 tahun)</span><i>→</i><span>Tokutei Ginou No. 1 (maks. 5 tahun)</span><i>→</i><span class="hl">Tokutei Ginou No. 2 (perpanjangan tanpa batas)</span></div><p>Dengan Tokutei Ginou No. 2, pekerja dapat bekerja jangka panjang serta membawa pasangan dan anak.</p>'],
    ['Berapa lama waktu yang dibutuhkan untuk merekrut pekerja Tokutei Ginou?', 'Biasanya sekitar 1–3 bulan untuk kandidat yang sudah tinggal di Jepang, dan sekitar 3–6 bulan jika merekrut dari luar negeri. Tergantung pada jenis pekerjaan dan status izin tinggal kandidat.'],
    ['Bagaimana kemampuan bahasa Jepang mereka?', 'Pekerja Tokutei Ginou telah lulus ujian bahasa Jepang dan ujian keterampilan, serta mampu berkomunikasi sesuai kebutuhan pekerjaan sehari-hari.'],
    ['Industri apa saja yang dapat merekrut?', '19 bidang yang diizinkan dalam program ini, termasuk manufaktur, konstruksi, manufaktur makanan, jasa makanan, transportasi (pengemudi), dan pergudangan logistik.'],
    ['Berapa tahun mereka dapat bekerja?', 'Tokutei Ginou No. 1 memungkinkan bekerja hingga total 5 tahun. Yang memenuhi syarat dapat beralih ke Tokutei Ginou No. 2, yang tidak memiliki batas perpanjangan.'],
    ['Apakah dukungan setelah perekrutan wajib?', 'Ya. Perusahaan yang menerima pekerja Tokutei Ginou memiliki kewajiban hukum untuk memberikan dukungan. BIGLIGHT memberikan dukungan kehidupan dan mengurus prosedurnya.'],
    ['Apakah bisa merekrut langsung dari luar negeri?', 'Bisa. Kami mendukung semuanya, mulai dari wawancara hingga prosedur masuk ke Jepang.'],
    ['Bolehkah saya berkonsultasi terlebih dahulu saja?', 'Tentu saja. Jangan ragu menghubungi kami meskipun hanya ingin membicarakan kekurangan tenaga kerja atau rencana perekrutan.'],
  ];
  const tokutei = () => pg({ title: 'Rekrutmen dan dukungan Pekerja Berketerampilan Spesifik (Tokutei Ginou) | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'Apa itu Pekerja Berketerampilan Spesifik (特定技能)? Jenis No. 1 dan No. 2, perbandingan dengan Pemagangan Teknis dan program baru 育成就労, serta 10 dukungan wajib yang ditangani BIGLIGHT sebagai Lembaga Pendukung Terdaftar.', body: `
${pageHead('Specified Skilled Worker', 'Pekerja Berketerampilan Spesifik (Tokutei Ginou)', serviceTabs('tg'))}
<section><div class="wrap">${slant(r + 'img/svc-ssw2.jpg', 'Pekerja Tokutei Ginou sedang bekerja')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">Tenaga kerja asing siap pakai<br>untuk tempat kerja yang kekurangan staf.</p>
  <p class="lead16">Pekerja Berketerampilan Spesifik (特定技能, Tokutei Ginou) adalah status izin tinggal bagi pekerja asing dengan tingkat keterampilan dan bahasa Jepang tertentu di 19 bidang yang mengalami kekurangan tenaga kerja serius. BIGLIGHT menangani semuanya, mulai dari memperkenalkan kandidat, prosedur visa, hingga dukungan setelah mulai bekerja.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">System</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Apa itu Tokutei Ginou?</h2><div class="txt"><p>Status izin tinggal yang dimulai pada April 2019 bagi pekerja asing yang dapat langsung bekerja di bidang yang kekurangan tenaga kerja.</p></div></div>
  <ul class="sysck">
    <li>Status izin tinggal untuk bekerja di <b>19 bidang</b> yang mengalami kekurangan tenaga kerja serius (perawatan lansia, konstruksi, manufaktur produk industri, manufaktur makanan, jasa makanan, transportasi, dan lainnya)</li>
    <li><b>Tokutei Ginou No. 1</b>: lulus ujian keterampilan dan ujian bahasa Jepang. Maksimal total 5 tahun</li>
    <li><b>Tokutei Ginou No. 2</b>: pekerja berketerampilan tinggi. Tanpa batas perpanjangan; anggota keluarga dapat ikut jika memenuhi syarat</li>
    <li>Mereka yang menyelesaikan Pemagangan Teknis No. 2 dengan baik dapat beralih tanpa ujian; mantan peserta magang yang sudah pulang juga dapat diundang kembali</li>
    <li>Mulai April 2027, “Pengembangan Keterampilan Kerja” (育成就労) menggantikan Pemagangan Teknis; yang menyelesaikannya juga dapat beralih ke Tokutei Ginou</li>
    <li>Perusahaan penerima memiliki 10 kewajiban dukungan, yang dapat diserahkan sepenuhnya kepada Lembaga Pendukung Terdaftar (BIGLIGHT)</li>
  </ul>
  <h3 class="ctitle">Perbandingan program</h3>
  <div class="ctable-wrap"><table class="ctable">
    <thead><tr><th></th><th>Pemagangan Teknis</th><th>育成就労 (baru)</th><th class="hl">Tokutei Ginou No. 1</th><th class="hl2">Tokutei Ginou No. 2</th></tr></thead>
    <tbody>
      <tr><th>Tujuan</th><td>Kontribusi internasional melalui alih keterampilan</td><td>Mengembangkan dan mengamankan tenaga kerja setingkat Tokutei Ginou No. 1</td><td class="hl">Tenaga kerja siap pakai untuk bidang yang kekurangan staf</td><td class="hl2">Retensi jangka panjang tenaga kerja berketerampilan tinggi</td></tr>
      <tr><th>Dimulai</th><td>1993<br><small>Beralih ke 育成就労 mulai 2027</small></td><td>April 2027</td><td class="hl">April 2019</td><td class="hl2">April 2019<br><small>Bidang diperluas pada 2023</small></td></tr>
      <tr><th>Masa tinggal</th><td>Maksimal 5 tahun</td><td>Pada prinsipnya 3 tahun</td><td class="hl">Total 5 tahun</td><td class="hl2">Perpanjangan tanpa batas</td></tr>
      <tr><th>Ujian saat masuk</th><td>Tidak ada<br><small>Bahasa Jepang hanya wajib untuk perawatan lansia</small></td><td>Tidak ada<br><small>Bahasa Jepang wajib di beberapa bidang</small></td><td class="hl">Ujian keterampilan dan bahasa Jepang<br><small>Dibebaskan setelah Pemagangan Teknis No. 2</small></td><td class="hl2">Ujian No. 2 bidang terkait dan pengalaman kerja</td></tr>
      <tr><th>Pindah kerja</th><td>Pada prinsipnya tidak boleh</td><td>Boleh dengan syarat tertentu</td><td class="hl">Boleh dalam kategori pekerjaan yang sama</td><td class="hl2">Boleh dalam kategori pekerjaan yang sama</td></tr>
      <tr><th>Keluarga</th><td>Tidak boleh</td><td>Tidak boleh</td><td class="hl">Pada prinsipnya tidak boleh</td><td class="hl2">Boleh<br><small>Pasangan dan anak</small></td></tr>
      <tr><th>Pemberi dukungan</th><td>Organisasi pengawas</td><td>Organisasi pendukung pengawas</td><td class="hl">Lembaga Pendukung Terdaftar</td><td class="hl2">Tidak ada kewajiban dukungan</td></tr>
    </tbody>
  </table></div>
  <p class="src">Sumber: disusun berdasarkan “Gambaran umum sistem tenaga kerja asing” dari Badan Layanan Imigrasi Jepang. Aturan dapat berubah; silakan periksa publikasi terbaru dari badan tersebut.</p>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Kami menangani seluruh dukungan wajib<br>sebagai Lembaga Pendukung Terdaftar.</h2><div class="txt"><p>10 dukungan yang diwajibkan oleh hukum, diberikan dalam bahasa ibu pekerja (Vietnam, Indonesia, Myanmar, Nepal).</p></div></div>
  <div class="sup10">
    ${SUP10_ID.map((t, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${t}</span></div>`).join('')}
  </div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Channel</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Saluran rekrutmen kami sendiri</h2><div class="txt"><p>Kami mengelola situs web berbahasa ibu dan seminar gratis bagi orang Vietnam dan Indonesia, untuk terhubung langsung dengan pekerja yang menargetkan Tokutei Ginou No. 2.</p></div></div>
  <div class="chn">${GLB.map((g) => `<a href="${g.url}" hreflang="${g.lang}"><span class="l" lang="${g.lang}">${g.label}</span><span class="d">${g.url.replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
</div></section>
${faqSec(FAQ_TG_ID)}
${contactBox()}
` });

  const FAQ_EN_ID = [
    ['Apa perbedaan antara Engineer / Spesialis dan Tokutei Ginou?', 'Visa “Engineer / Spesialis Humaniora / Layanan Internasional” ditujukan bagi lulusan universitas dan orang dengan pengetahuan khusus. Mereka bekerja di posisi profesional yang memanfaatkan keahlian atau kemampuan bahasa, bukan pekerjaan sederhana. Anggota keluarga dapat ikut, dan mereka dapat direkrut sebagai calon manajer di masa depan.'],
    ['Pekerjaan apa saja yang dapat mereka lakukan?', 'Pekerjaan profesional di bidang TI (system engineer, programmer), manufaktur dan teknik (desain mesin, teknik produksi, kontrol kualitas), bisnis (perdagangan internasional, penjualan luar negeri), dan bahasa (penerjemahan lisan dan tulisan).'],
    ['Bagaimana kemampuan bahasa Jepang mereka?', 'Umumnya JLPT N2 atau lebih tinggi. Kami memperkenalkan orang yang mampu bercakap dalam konteks bisnis dan berkomunikasi di internal perusahaan.'],
    ['Apakah gelar sarjana diperlukan?', 'Pada prinsipnya diperlukan gelar universitas. Kami juga memperkenalkan lulusan sekolah kejuruan (senmon gakko) di Jepang. Kesesuaian antara bidang studi dan pekerjaan akan diperiksa, jadi kami membantu Anda merumuskan pekerjaan sebelum perekrutan.'],
    ['Kapan biaya timbul?', 'Kami menggunakan sistem biaya keberhasilan. Tidak ada biaya sampai perekrutan berhasil.'],
  ];
  const engineer = () => pg({ title: 'Penempatan Engineer / Spesialis (技人国) | BIGLIGHT Co., Ltd.', desc: 'Persyaratan, masa tinggal, dan perbedaan dengan Tokutei Ginou untuk visa Engineer / Spesialis Humaniora / Layanan Internasional (技人国). BIGLIGHT memperkenalkan insinyur, desainer, penerjemah, dan staf perdagangan internasional dengan sistem biaya keberhasilan.', body: `
${pageHead('Engineer', 'Engineer / Spesialis', serviceTabs('en'))}
<section><div class="wrap">${slant(r + 'img/engineer-cad.jpg', 'Insinyur membuat desain dengan CAD')}</div></section>
<section class="blk" style="padding-top:140px"><div class="wrap side" style="margin-top:0">
  <h2 class="en">About</h2>
  <div><p class="lead28" style="margin-top:0">Tenaga profesional dengan keahlian<br>dan wawasan internasional.</p>
  <p class="lead16">“Engineer / Spesialis Humaniora / Layanan Internasional” (技術・人文知識・国際業務, dikenal sebagai 技人国 atau Gijinkoku) adalah visa kerja untuk memanfaatkan pengetahuan dan kemampuan bahasa yang dipelajari di universitas atau sekolah kejuruan. Pemegangnya bekerja di posisi profesional, bukan pekerjaan sederhana.</p></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Visa</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Apa itu visa<br>Engineer / Spesialis?</h2><div class="txt"><p>Visa kerja yang paling banyak digunakan warga asing di Jepang, bagi tenaga profesional yang memanfaatkan pengetahuan khusus atau kemampuan bahasa.</p></div></div>
  <div class="vcat">
    <div><b>Teknik</b><small>技術</small><p>Pekerjaan yang memerlukan pengetahuan ilmu alam seperti sains dan teknik</p><span>contoh: system engineer, desain mesin, CAD, teknik produksi</span></div>
    <div><b>Humaniora</b><small>人文知識</small><p>Pekerjaan yang memerlukan pengetahuan hukum, ekonomi, sosiologi, dan ilmu humaniora lainnya</p><span>contoh: akuntansi, perencanaan penjualan, pemasaran, urusan umum</span></div>
    <div><b>Layanan Internasional</b><small>国際業務</small><p>Pekerjaan yang memerlukan cara berpikir atau kepekaan berdasarkan budaya asing</p><span>contoh: penerjemahan lisan dan tulisan, perdagangan luar negeri, pengajaran bahasa, desain</span></div>
  </div>
  <ul class="sysck">
    <li><b>Pendidikan / pengalaman</b>: lulusan universitas (termasuk diploma) atau sekolah kejuruan di Jepang di bidang terkait. Tanpa gelar, diperlukan pengalaman kerja 10 tahun atau lebih (3 tahun atau lebih untuk layanan internasional)</li>
    <li><b>Masa tinggal</b>: 5 tahun, 3 tahun, 1 tahun, atau 3 bulan. Tanpa batas perpanjangan</li>
    <li><b>Keluarga</b>: pasangan dan anak dapat tinggal bersama dengan visa “Dependent” (家族滞在)</li>
    <li><b>Gaji</b>: minimal setara dengan yang diterima orang Jepang untuk pekerjaan yang sama</li>
    <li><b>Catatan</b>: pekerjaan sederhana saja (seperti lini produksi pabrik) yang tidak memerlukan pengetahuan khusus tidak diperbolehkan</li>
  </ul>
  <h3 class="ctitle">Perbedaan dengan Tokutei Ginou</h3>
  <div class="ctable-wrap"><table class="ctable two-col">
    <thead><tr><th></th><th class="hl">Engineer / Spesialis</th><th>Tokutei Ginou No. 1</th></tr></thead>
    <tbody>
      <tr><th>Pendidikan</th><td class="hl">Pada prinsipnya universitas atau sekolah kejuruan</td><td>Tidak disyaratkan (lulus ujian keterampilan dan bahasa Jepang)</td></tr>
      <tr><th>Pekerjaan</th><td class="hl">Profesional (kerah putih)</td><td>Terutama pekerjaan di lapangan</td></tr>
      <tr><th>Masa tinggal</th><td class="hl">Perpanjangan tanpa batas</td><td>Total 5 tahun (No. 2 tanpa batas)</td></tr>
      <tr><th>Keluarga</th><td class="hl">Boleh</td><td>Pada prinsipnya tidak boleh</td></tr>
      <tr><th>Kewajiban dukungan</th><td class="hl">Tidak ada</td><td>Ada (10 item)</td></tr>
      <tr><th>Karier</th><td class="hl">Dapat berkembang menjadi manajer dan pemimpin</td><td>Anggota inti di lapangan</td></tr>
    </tbody>
  </table></div>
</div></section>
<section class="blk"><div class="wrap">
  <div class="lbl">Jobs</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:40px">Jenis pekerjaan utama</h2><div class="txt"><p>Kami menilai pengalaman, kemampuan bahasa Jepang, dan keahlian untuk mengusulkan orang yang tepat.</p></div></div>
  <div class="jobs4">
    <div><h3>TI / Sistem<small>IT</small></h3><p>System engineer / Programmer / Insinyur infrastruktur / Web engineer</p></div>
    <div><h3>Manufaktur / Teknik<small>Engineering</small></h3><p>Desain mesin / Operator CAD / Teknik produksi / Kontrol kualitas / Pemeliharaan</p></div>
    <div><h3>Kantor / Penjualan<small>Business</small></h3><p>Administrasi perdagangan / Penjualan luar negeri / Perencanaan penjualan / Akuntansi dan urusan umum</p></div>
    <div><h3>Penerjemahan<small>Language</small></h3><p>Penerjemah lisan / Penerjemah tulisan / Koordinator staf asing</p></div>
  </div>
</div></section>
${faqSec(FAQ_EN_ID)}
${contactBox()}
` });

  // ---------- RECRUIT ----------
  const recruit = () => pg({ title: 'Karier: menghubungkan tenaga kerja asing dan perusahaan Jepang | BIGLIGHT Co., Ltd. (Nagoya)', desc: 'Bergabunglah dengan BIGLIGHT di Nagoya. Kami membuka lowongan penjualan korporat, penjualan akun, dan staf pendukung pekerja asing. Semua kewarganegaraan dipersilakan, termasuk dari Indonesia, Nepal, dan negara lainnya.', body: `
${require('../opening.cjs').html(["Tantangan", "Kerja sama tim", "Inovasi"],"Mari hubungkan Jepang dan dunia, bersama kami.")}
<div class="rc">
<section class="rc-hero">
  <div class="rc-hero-in">
    <div class="rc-hero-tx">
      <div class="rc-kw"><b>Tantangan</b><i aria-hidden="true">×</i><b>Kerja sama tim</b><i aria-hidden="true">×</i><b>Inovasi</b></div>
      <div class="rc-eq" aria-hidden="true"><i></i><i></i></div>
      <h1 class="rc-catch"><span class="rc-sr">Karier: </span> <span class="ln">Mari hubungkan Jepang dan dunia,</span> <span class="ln">bersama kami.</span></h1>
    </div>
    <div class="rc-hero-ph"><span class="o" aria-hidden="true"></span><span class="d" aria-hidden="true"></span><div class="c"><img src="${r}img/recruit-team.jpg" width="2000" height="1333" alt="Foto bersama tim BIGLIGHT" loading="eager" fetchpriority="high"></div></div>
  </div>
  <div class="rc-mq" aria-hidden="true"><div><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span><span>Powering Japan's Growth, Globally.</span></div></div>
</section>

<section class="rc-msg"><div class="rc-wrap">
  <div class="rc-msg-tx">
    <p class="rc-in">Kami menghubungkan orang yang ingin bekerja di Jepang dengan perusahaan yang membutuhkan tenaga kerja, <span class="rc-mk">dengan kepercayaan</span>.</p>
    <p class="rc-in">Itulah pekerjaan BIGLIGHT.</p>
    <p class="rc-in">Vietnam, Indonesia, Myanmar, Nepal.</p>
    <p class="rc-in">Negaranya berbeda, tetapi <span class="rc-mk">kekhawatiran para pekerja</span> sama.</p>
    <p class="rc-in">Bahasa, aturan, kehidupan sehari-hari. Kami mengatasinya bersama, satu per satu.</p>
    <p class="rc-in">Karena perusahaan kami masih muda, <span class="rc-mk">usulan setiap orang cepat terwujud</span>.</p>
    <p class="rc-in">Saat ada kesulitan kami saling membantu, dan usaha serta hasil dihargai dengan adil.</p>
    <p class="rc-in">Kewarganegaraan dan pengalaman sebelumnya tidak menjadi syarat.</p>
    <p class="rc-in">Bagi Anda yang ingin menantang diri, mari bersama mengerjakan <span class="rc-mk">pekerjaan yang menghubungkan Jepang dan dunia</span>.</p>
    <div class="rc-nat"><span><strong>Semua kewarganegaraan dipersilakan — Jepang, Vietnam, Indonesia, Nepal, dan lainnya.</strong></span></div>
  </div>
  <div class="rc-msg-bt">
    <a class="rc-btn w" href="#req"><span>Deskripsi pekerjaan</span><i aria-hidden="true">→</i></a>
    <a class="rc-btn o" href="#voice"><span>Suara tim kami</span><i aria-hidden="true">→</i></a>
  </div>
</div></section>

<section class="rc-sec rc-ob" id="culture">
  <div class="rc-ob-wm" aria-hidden="true">CULTURE</div>
  <div class="rc-wrap">
    <div class="rc-ob-head">
      <div><span class="rc-lbl">CULTURE</span><h2 class="rc-h2">Tiga hal yang paling<br>dijunjung tim kami.</h2></div>
      <p>Kantor pusat Nagoya dan kantor Kanto bekerja sama setiap hari.</p>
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
        <button type="button" class="rc-ob-n n0 on" aria-pressed="true"><span>01</span><b>Tantangan</b></button>
        <button type="button" class="rc-ob-n n1" aria-pressed="false"><span>02</span><b>Kerja sama tim</b></button>
        <button type="button" class="rc-ob-n n2" aria-pressed="false"><span>03</span><b>Inovasi</b></button>
      </div>
      <div class="rc-ob-tx">
        <div class="rc-ob-ps">
          <div class="rc-ob-p on"><div class="n" aria-hidden="true">01</div><em>CHALLENGE</em><h3>Tantangan</h3><p>Kami terus mengambil tantangan baru tanpa takut perubahan. Kami mengubah kegagalan menjadi pelajaran dan terus maju. Karena kami perusahaan muda, ide setiap orang cepat menjadi kenyataan.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">02</div><em>TEAMWORK</em><h3>Kerja sama tim</h3><p>Kami bekerja sama untuk menciptakan hasil yang lebih besar. Kami menang sebagai tim, bukan sendirian. Kami saling membantu saat keadaan sulit, dan usaha serta hasil dihargai dengan layak.</p></div>
          <div class="rc-ob-p"><div class="n" aria-hidden="true">03</div><em>INNOVATION</em><h3>Inovasi</h3><p>Kami tidak pernah puas dengan keadaan saat ini. Hari ini, kami membangun cara yang lebih baik daripada kemarin.</p></div>
        </div>
        <div class="rc-ob-nav"><button type="button" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button><button type="button" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button><div class="sg" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="ct"><b>01</b> / 03</span></div>
      </div>
    </div>
  </div>
</section>

<section class="rc-sec rc-iv" id="voice">
  <div class="rc-wm" aria-hidden="true">INTERVIEW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">INTERVIEW</span><h2 class="rc-h2">Suara tim kami</h2><p>Anggota BIGLIGHT bercerita tentang pekerjaan mereka.</p></div>
    <div class="rc-sls" aria-live="polite">
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-2.jpg" width="653" height="860" alt="Nong Thanh Hung" loading="lazy"></div>
        <div class="tx"><h3>Saya menangani proposal kepada perusahaan, memperkenalkan kandidat, dan tindak lanjut setelah mulai bekerja.</h3>
          <div class="mt"><b>Tahun ke-4</b><span>Manager</span></div><div class="nm">Nong Thanh Hung</div>
          <p>Yang saya sukai dari pekerjaan ini adalah saya bisa mencoba berbagai jenis pekerjaan dan merasakan diri saya berkembang. Timnya muda dan penuh semangat, dan kami saling membantu saat keadaan sulit. Usaha dan hasil dihargai dengan layak, sehingga pekerjaan ini sangat memuaskan. Ini perusahaan yang tepat bagi orang yang ingin mencoba hal baru dan mengambil tanggung jawab. Mari berkembang bersama dan membangun masa depan BIGLIGHT.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-1.jpg" width="641" height="860" alt="Mai Lan Linh" loading="lazy"></div>
        <div class="tx"><h3>Saya menangani proposal kandidat kepada perusahaan, dukungan perekrutan, dan tindak lanjut setelah mulai bekerja.</h3>
          <div class="mt"><b>Tahun ke-6</b><span>Sales</span></div><div class="nm">Mai Lan Linh</div>
          <p>Mendapat ucapan terima kasih dari perusahaan maupun pencari kerja sangatlah membahagiakan. Di BIGLIGHT, saya bisa memanfaatkan pengalaman sekaligus mencoba pekerjaan baru. Mudah untuk bertanya, dan kami berkembang dengan bekerja bersama. Pekerjaan ini cocok bagi orang yang senang bertemu orang lain dan bertindak demi mereka. Mari kumpulkan pengalaman bersama dan dukung banyak orang yang melangkah ke awal yang baru.</p></div>
      </article>
      <article class="rc-sl">
        <div class="ph"><img src="${r}img/staff-3.jpg" width="860" height="842" alt="Le The Quang" loading="lazy"></div>
        <div class="tx"><h3>Saya mendukung kehidupan sehari-hari pekerja Tokutei Ginou dan insinyur, serta berkoordinasi dengan perusahaan.</h3>
          <div class="mt"><b>Tahun ke-2, lulusan baru</b><span>Sales</span></div><div class="nm">Le The Quang</div>
          <p>Saat melihat pekerja asing bekerja di Jepang dengan tenang, saya merasakan makna pekerjaan ini. Para senior mengajari saya dengan teliti, sehingga saya bisa mempelajari pekerjaan tanpa khawatir. Banyak anggota muda, dan suasana kerjanya ceria serta mudah untuk berbagi pendapat. Saya merekomendasikan pekerjaan ini bagi yang suka membantu orang lain atau ingin berkembang dengan bahasa Jepang. Mari belajar bersama dan aktif mencoba hal-hal baru.</p></div>
      </article>
    </div>
    <div class="rc-nav"><button type="button" data-d="-1" aria-label="Sebelumnya">‹</button><span><b>1</b> / 3</span><button type="button" data-d="1" aria-label="Berikutnya">›</button></div>
  </div>
</section>

<section class="rc-sec rc-cp" id="career">
  <div class="rc-wm" aria-hidden="true">CAREER PATH</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">CAREER PATH</span><h2 class="rc-h2">Jenjang karier</h2><p>Setelah bergabung, peran Anda bertambah luas setiap tahun: mulai dari dasar-dasar rekrutmen, lalu menjadi penanggung jawab utama klien, kemudian pengembangan klien baru dan pemasaran.</p></div>
    <div class="rc-cp-g">
      <div class="rc-in"><div class="rc-cp-y"><b>Tahun ke-1</b></div><h3>Mempelajari dasar rekrutmen</h3><p>Anda menangani pekerjaan rekrutmen sambil mempelajari dari awal dokumen yang diperlukan untuk pengajuan dan proses masuk kerja.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>Tahun ke-2</b></div><h3>Penanggung jawab utama klien</h3><p>Anda mempelajari manajemen bisnis dan dipercaya sebagai penanggung jawab utama perusahaan klien.</p></div>
      <div class="rc-in"><div class="rc-cp-y"><b>Tahun ke-3</b></div><h3>Klien baru dan pemasaran</h3><p>Anda mencoba mengembangkan klien baru dan pemasaran.</p></div>
    </div>
  </div>
</section>

<section class="rc-data"><div class="rc-wrap">
  <div class="rc-data-h"><h2>BIGLIGHT dalam angka</h2><small>* Anggota komunitas: total anggota komunitas media sosial yang kami kelola (satu orang bisa tergabung di beberapa grup). Jumlah pekerja yang ditempatkan dan perusahaan klien per Desember 2026</small></div>
  <div class="rc-data-g"><div class="rc-in"><span>Anggota komunitas</span><b>500.000<i>+</i></b></div><div class="rc-in"><span>Pekerja yang ditempatkan</span><b>600<i>+</i></b></div><div class="rc-in"><span>Perusahaan klien</span><b>80<i>+</i></b></div></div>
</div></section>

<section class="rc-sec rc-req" id="req">
  <div class="rc-wm" aria-hidden="true">REQUIREMENTS</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">REQUIREMENTS</span><h2 class="rc-h2">Deskripsi pekerjaan</h2></div>
    <div class="rc-panel">
  <dl class="dl req">
    <div><dt>Posisi</dt><dd class="pos"><span><b>① Penjualan korporat (B2B)</b><small>Menawarkan layanan SDM kepada perusahaan Jepang</small></span><span><b>② Penjualan akun</b><small>Tindak lanjut dan membangun hubungan dengan klien yang sudah ada</small></span><span><b>③ Staf pendukung pekerja asing</b><small>Mendukung kehidupan dan pekerjaan staf asing</small></span></dd></div>
    <div><dt>Jenis pekerjaan</dt><dd>Karyawan tetap, penuh waktu<br>Masa kontrak: tanpa batas waktu</dd></div>
    <div><dt>Masa percobaan</dt><dd>3 bulan (kondisi kerja sama selama masa percobaan)</dd></div>
    <div><dt>Tempat kerja</dt><dd>1-112 A Nyoi, Kita-ku, Nagoya, Aichi (kantor pusat)<br>(Cakupan perubahan) kantor yang ditentukan perusahaan<br>(Dilarang merokok di dalam ruangan)</dd></div>
    <div><dt>Cakupan perubahan tugas</dt><dd>Tugas yang ditentukan perusahaan</dd></div>
    <div><dt>Jam kerja</dt><dd>9.00–18.00 (istirahat 1 jam)</dd></div>
    <div><dt>Hari libur</dt><dd>Sabtu, Minggu, dan hari libur nasional (2 hari libur per minggu)</dd></div>
    <div><dt>Gaji</dt><dd>Bulanan 210.000–350.000 JPY (berdasarkan pengalaman dan kemampuan)<br>Bonus dua kali setahun</dd></div>
    <div><dt>Tunjangan</dt><dd><ul><li>Tunjangan tempat tinggal: 20.000 JPY per bulan</li><li>Tunjangan penjualan: 0–60.000 JPY per bulan</li><li>Staf penjualan: mobil perusahaan disediakan, atau perusahaan menyewa mobil pribadi Anda (tunjangan kendaraan)</li><li>Biaya transportasi ditanggung penuh (sesuai biaya aktual)</li><li>Laptop dan ponsel dari perusahaan</li></ul></dd></div>
    <div><dt>Siapa yang kami cari</dt><dd>Semua kewarganegaraan<br>Kami menyambut orang dari Jepang, Vietnam, Indonesia, Nepal, Myanmar, dan negara lainnya. Orang yang ingin menggunakan bahasa ibunya (bahasa Indonesia, bahasa Nepal, dll.) dalam pekerjaan sangat dipersilakan.</dd></div>
    <div><dt>Persyaratan</dt><dd><ul><li>Dapat menggunakan Google Workspace (Docs, Sheets, Forms, dll.)</li><li>Bertanggung jawab dan menghargai kerja sama tim</li><li>Warga negara asing: bahasa Jepang JLPT N2 atau lebih tinggi, lulusan sekolah kejuruan atau universitas di Jepang (atau setara)</li></ul></dd></div>
    <div><dt>Fasilitas</dt><dd><ul><li>Asuransi sosial, asuransi ketenagakerjaan, dan asuransi kecelakaan kerja</li><li>Peluang promosi dan pengembangan karier</li></ul></dd></div>
    <div><dt>Cara melamar</dt><dd>Silakan hubungi kami melalui telepon atau formulir kontak.<br><a class="telk" href="tel:+81529087944"><b style="font-family:var(--en);font-size:20px;letter-spacing:.04em">+81-52-908-7944</b></a><br><small style="display:block;margin-top:10px;font-size:13px;color:var(--grey)">Ini adalah terjemahan bahasa Indonesia. <a href="${r}recruit/index.html#req" hreflang="ja" style="color:var(--accent);text-decoration:underline">Deskripsi pekerjaan dalam bahasa Jepang</a> adalah versi resmi. Informasi pribadi yang Anda berikan hanya digunakan untuk keperluan rekrutmen, sesuai dengan <a href="${r}privacy/index.html" hreflang="ja" style="color:var(--accent);text-decoration:underline">Kebijakan Privasi (bahasa Jepang)</a> kami.</small></dd></div>
  </dl>
    </div>
  </div>
</section>

<section class="rc-sec" id="flow">
  <div class="rc-wm" aria-hidden="true">FLOW</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">FLOW</span><h2 class="rc-h2">Proses seleksi</h2><p>Sekitar 2–4 minggu dari lamaran hingga mulai bekerja.</p></div>
    <ol class="rc-steps">
      <li class="rc-in"><b><i>01</i>STEP</b><h3>Melamar</h3><p>Hubungi kami melalui telepon atau formulir.</p></li>
      <li class="rc-in"><b><i>02</i>STEP</b><h3>Wawancara</h3><p>1–2 kali wawancara di kantor Nagoya atau secara daring.</p></li>
      <li class="rc-in"><b><i>03</i>STEP</b><h3>Penawaran</h3><p>Kami menjelaskan kondisi kerja dan menyepakati tanggal mulai.</p></li>
      <li class="rc-in"><b><i>04</i>STEP</b><h3>Mulai bekerja</h3><p>Seorang senior membimbing Anda secara langsung, satu lawan satu.</p></li>
    </ol>
  </div>
</section>

<section class="rc-sec rc-mv" id="movie">
  <div class="rc-wm" aria-hidden="true">MOVIE</div>
  <div class="rc-wrap">
    <div class="rc-head"><span class="rc-lbl">MOVIE</span><h2 class="rc-h2">Video rekrutmen</h2><p>Video 3,5 menit tentang pekerjaan BIGLIGHT dan satu hari seorang sales rute. (Narasi dalam bahasa Jepang.)</p></div>
    <video class="rc-in" controls playsinline preload="none" poster="${r}img/recruit-movie.jpg" width="1280" height="720" aria-label="Video tentang pekerjaan BIGLIGHT"><source src="${r}video/recruit-shigoto.mp4" type="video/mp4"></video>
  </div>
</section>

<section class="rc-entry" id="entry"><div class="rc-wrap">
  <span class="rc-lbl">ENTRY</span>
  <h2 class="rc-h2">Melamar / hubungi kami</h2>
  <p>Silakan hubungi kami melalui telepon atau formulir kontak.</p>
  <div class="rc-entry-a"><a class="tel telk" href="tel:+81529087944">+81-52-908-7944</a><a class="rc-btn g" href="${L('contact/index.html') + '?t=job'}"><span>Melamar / hubungi kami</span><i aria-hidden="true">→</i></a></div>
</div></section>
</div>
` });

  // ---------- CONTACT ----------
  const contact = () => pg({ title: 'Hubungi kami | BIGLIGHT Co., Ltd.', desc: 'Hubungi BIGLIGHT tentang perekrutan pekerja asing di Jepang, kerja sama dengan lembaga pengirim, atau peluang kerja. Anda dapat menulis kepada kami dalam bahasa Indonesia atau bahasa Jepang.', body: `
${pageHead('Contact', 'Hubungi kami')}
<section id="p-cf"><div class="wrap form">
  <div class="info">
    <div class="tel0120"><span class="lb">Telepon</span><a class="telk" href="tel:+81529087944"><b>+81-52-908-7944</b></a><span class="hr">Senin–Jumat 9.00–18.00 (waktu Jepang)</span></div>
    Anda dapat menulis kepada kami dalam bahasa Indonesia atau bahasa Jepang. Kami membalas dalam 3 hari kerja.
    <p class="tel-sub">Pekerja asing juga dapat mengirim pesan melalui <a href="https://wa.me/message/SUQMJ5KHTSQVA1">WhatsApp</a> atau <a href="https://m.me/biglight0812">Messenger</a>.</p>
    BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Jepang</div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <label for="cf-type">Jenis pertanyaan<small>Wajib</small></label><select id="cf-type" name="type"><option value="インドネシア語サイト：採用の相談（企業）">Merekrut pekerja asing (untuk perusahaan)</option><option value="インドネシア語サイト：提携（送り出し機関・学校）">Kerja sama (lembaga pengirim / sekolah)</option><option value="インドネシア語サイト：求職者・外国人材">Pencari kerja / pekerja asing</option><option value="インドネシア語サイト：採用応募（BIGLIGHT）">Melamar kerja di BIGLIGHT</option><option value="インドネシア語サイト：その他">Lainnya</option></select>
    <label for="cf-co">Perusahaan / organisasi<small class="opt">Opsional</small></label><div class="fld"><input id="cf-co" name="company" type="text" autocomplete="organization" placeholder="PT ABC"></div>
    <label for="cf-nm">Nama<small>Wajib</small></label><div class="fld" data-err="Mohon isi kolom ini"><input id="cf-nm" name="name" type="text" autocomplete="name" placeholder="Nama Anda" required></div>
    <label for="cf-em">Email<small>Wajib</small></label><div class="fld" data-err="Mohon masukkan alamat email yang valid"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@company.com" required></div>
    <label for="cf-tel">Telepon (dengan kode negara)<small>Wajib</small></label><div class="fld" data-err="Mohon isi kolom ini"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 52 000 0000" required></div>
    <label for="cf-msg">Pesan<small>Wajib</small></label><div class="fld" data-err="Mohon isi kolom ini"><textarea id="cf-msg" name="message" placeholder="Apa yang ingin Anda diskusikan?" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">Kirim<span class="circ">→</span></button></div>
    <p class="note">Kami menangani informasi pribadi Anda sesuai dengan <a href="${r}privacy/index.html" hreflang="ja">Kebijakan Privasi (bahasa Jepang)</a> kami. Email konfirmasi otomatis dikirim dalam bahasa Jepang.</p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>Terima kasih atas pesan Anda.</b><p>Kami akan membalas dalam 3 hari kerja. Jika mendesak, silakan hubungi +81-52-908-7944.</p></div>
</div></section>
<script>(function(){var m=/[?&]t=(partner|job)/.exec(location.search),s=document.getElementById('cf-type');if(m&&s)s.selectedIndex=m[1]==='partner'?1:3;})();</script>
` });

  return {
    'id/index.html': home(),
    'id/about/index.html': about(),
    'id/about/message/index.html': message(),
    'id/about/company/index.html': company(),
    'id/service/index.html': service(),
    'id/service/tokutei-ginou/index.html': tokutei(),
    'id/service/engineer/index.html': engineer(),
    'id/recruit/index.html': recruit(),
    'id/contact/index.html': contact(),
  };
};
