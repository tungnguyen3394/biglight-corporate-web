// Trang cho người lao động (2026-12-05): một khuôn, 8 tiếng. /en/workers/ /vi/ /id/ /my/ /bn/ /si/ /ne/ /km/
// Bản dịch do Claude soạn — CẦN người bản xứ duyệt. Tiếng nào duyệt xong → LANGS[x].live = true (langs.cjs).
// Ngôn ngữ tư vấn được: lấy đúng 4 ngôn ngữ web Nhật đang ghi (母国語でサポート: ベトナム・インドネシア・ミャンマー・ネパール) + 日本語.
// Tiếng không nằm trong danh sách đó (en bn si km) → câu "note" nói thật là chưa tư vấn được bằng tiếng đó.
const CONSULT = [['ja', '日本語'], ['vi', 'Tiếng Việt'], ['id', 'Bahasa Indonesia'], ['my', 'မြန်မာ'], ['ne', 'नेपाली']];
const KIND_JA = { en: '英語', vi: 'ベトナム語', id: 'インドネシア語', my: 'ミャンマー語', bn: 'ベンガル語', si: 'シンハラ語', ne: 'ネパール語', km: 'クメール語' };
const JOB = 'https://job.biglight.jp/', ACADEMY = 'https://academy.biglight.jp/';
const WA = 'https://wa.me/message/SUQMJ5KHTSQVA1', MS = 'https://m.me/biglight0812';
const SEMINAR = { vi: 'https://vn.biglight.jp/', id: 'https://id.biglight.jp/' };

const T = {
  en: {
    title: 'For foreign workers: jobs and life support in Japan | BIGLIGHT Co., Ltd.',
    desc: 'BIGLIGHT is a Registered Support Organization in Nagoya, Japan. We introduce Specified Skilled Worker jobs free of charge for job seekers and support your life and work in Japan.',
    h1: 'Working in Japan with BIGLIGHT',
    lead: 'BIGLIGHT Co., Ltd. is a Japanese company in Nagoya. We introduce jobs to foreign workers and support you in daily life and at work — from before you join a company until you settle in.',
    free: 'Job introduction is free for job seekers. The company that hires you pays our fee.',
    toContact: 'Contact us', toJobs: 'See jobs',
    whoH: 'Who we are',
    who: [['Company', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['Location', 'Nagoya, Aichi, Japan'], ['Founded', 'August 2021'], ['Licenses', 'Registered Support Organization (Immigration Services Agency of Japan) No. 21登-006596<br>Fee-charging employment placement business license (Ministry of Health, Labour and Welfare) No. 23-ユ-302414']],
    helpH: 'How we can help you',
    cards: [
      ['Find a job', 'Jobs for the Specified Skilled Worker (特定技能) and Engineer / Specialist (技人国) visas: manufacturing, construction, food manufacturing, restaurants, truck drivers and more.', 'See jobs on BIGLIGHT JOB (Japanese)'],
      ['Visa procedures', 'Together with your employer, we prepare the documents for your status of residence (visa): new applications, changes and renewals.'],
      ['Support after you join', 'We provide the 10 support items required by law, such as help with housing, orientation on life in Japan and regular interviews.'],
      ['Prepare for the tests', 'The BIGLIGHT Academy app helps you prepare for the Specified Skilled Worker tests in Vietnamese, Indonesian, Myanmar and Nepali.', 'BIGLIGHT Academy'],
    ],
    supH: 'The 10 support items for Specified Skilled Workers',
    supP: 'By law, your employer must provide this support. BIGLIGHT does it on the employer’s behalf.',
    sup: ['Pre-arrival guidance', 'Airport pick-up and drop-off', 'Help with housing and contracts needed for daily life', 'Orientation on life in Japan', 'Accompanying you to public procedures', 'Opportunities to learn Japanese', 'Handling consultations and complaints', 'Promoting exchange with Japanese people', 'Job-change support (e.g. in case of layoffs)', 'Regular interviews and reports to authorities'],
    langH: 'Languages we can support you in', langP: 'Our staff can talk with you in these languages:',
    note: 'You can also write to us in English.',
    seminar: '',
    contactH: 'Contact us', contactP: 'Send us a message on WhatsApp or Facebook Messenger, call us, or use the form below. It is free.',
    ch: ['Chat on WhatsApp', 'Facebook Messenger', 'Call 052-908-7944'],
    f: ['Name', 'Email', 'Phone / WhatsApp number', 'Message', 'Your situation and questions (e.g. current visa, the job you want, area)', 'Send', 'Required', 'We handle your personal information in line with our Privacy Policy (Japanese). An automatic confirmation email is sent in Japanese.', 'Thank you for your message.', 'We will contact you within 3 business days.'],
    disc: 'Our main website is in Japanese. This page is a summary.',
  },
  vi: {
    title: 'Dành cho người lao động nước ngoài: việc làm và hỗ trợ cuộc sống tại Nhật | BIGLIGHT',
    desc: 'BIGLIGHT là tổ chức hỗ trợ đăng ký (登録支援機関) tại Nagoya, Nhật Bản. Giới thiệu việc làm Kỹ năng đặc định miễn phí cho người tìm việc, hỗ trợ cuộc sống và công việc tại Nhật bằng tiếng Việt.',
    h1: 'Làm việc tại Nhật Bản cùng BIGLIGHT',
    lead: 'BIGLIGHT là công ty Nhật Bản tại Nagoya. Chúng tôi giới thiệu việc làm cho người lao động nước ngoài và hỗ trợ bạn trong cuộc sống, công việc — từ trước khi vào công ty cho đến khi ổn định.',
    free: 'Giới thiệu việc làm hoàn toàn miễn phí cho người tìm việc. Phí do công ty tuyển dụng chi trả.',
    toContact: 'Liên hệ', toJobs: 'Xem việc làm',
    whoH: 'Về chúng tôi',
    who: [['Tên công ty', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['Địa chỉ', 'Nagoya, tỉnh Aichi, Nhật Bản'], ['Thành lập', 'Tháng 8 năm 2021'], ['Giấy phép', 'Tổ chức hỗ trợ đăng ký (Cục Quản lý Xuất nhập cảnh và Lưu trú) số 21登-006596<br>Giấy phép kinh doanh giới thiệu việc làm có thu phí (Bộ Y tế, Lao động và Phúc lợi) số 23-ユ-302414']],
    helpH: 'Chúng tôi có thể giúp gì cho bạn',
    cards: [
      ['Tìm việc làm', 'Việc làm theo visa Kỹ năng đặc định (特定技能) và Kỹ sư, tri thức nhân văn, nghiệp vụ quốc tế (技人国): chế tạo, xây dựng, chế biến thực phẩm, nhà hàng, lái xe tải và nhiều ngành khác.', 'Xem việc làm trên BIGLIGHT JOB (tiếng Nhật)'],
      ['Thủ tục visa', 'Cùng với công ty tuyển dụng, chúng tôi chuẩn bị hồ sơ tư cách lưu trú (visa): xin mới, chuyển đổi và gia hạn.'],
      ['Hỗ trợ sau khi vào làm', 'Chúng tôi thực hiện 10 mục hỗ trợ theo quy định của pháp luật, như hỗ trợ nhà ở, hướng dẫn cuộc sống tại Nhật và phỏng vấn định kỳ.'],
      ['Ôn thi', 'Ứng dụng BIGLIGHT Academy giúp bạn ôn thi Kỹ năng đặc định bằng tiếng Việt, tiếng Indonesia, tiếng Myanmar và tiếng Nepal.', 'BIGLIGHT Academy'],
    ],
    supH: '10 mục hỗ trợ dành cho người lao động Kỹ năng đặc định',
    supP: 'Theo luật, công ty tuyển dụng phải thực hiện các hỗ trợ này. BIGLIGHT thực hiện thay cho công ty.',
    sup: ['Hướng dẫn trước khi nhập cảnh', 'Đưa đón tại sân bay', 'Hỗ trợ tìm nhà ở và ký các hợp đồng cần cho cuộc sống', 'Hướng dẫn về cuộc sống tại Nhật', 'Đi cùng khi làm thủ tục hành chính', 'Tạo cơ hội học tiếng Nhật', 'Tiếp nhận tư vấn và khiếu nại', 'Thúc đẩy giao lưu với người Nhật', 'Hỗ trợ chuyển việc (khi bị cắt giảm nhân sự…)', 'Phỏng vấn định kỳ và báo cáo với cơ quan nhà nước'],
    langH: 'Ngôn ngữ hỗ trợ', langP: 'Nhân viên của chúng tôi có thể trao đổi với bạn bằng các ngôn ngữ sau:',
    note: '',
    seminar: 'Hội thảo trực tuyến miễn phí về Kỹ năng đặc định số 2 (tiếng Việt)',
    contactH: 'Liên hệ', contactP: 'Hãy nhắn tin qua WhatsApp hoặc Facebook Messenger, gọi điện, hoặc gửi biểu mẫu bên dưới. Hoàn toàn miễn phí.',
    ch: ['Nhắn tin WhatsApp', 'Facebook Messenger', 'Gọi 052-908-7944'],
    f: ['Họ tên', 'Email', 'Số điện thoại / WhatsApp', 'Nội dung', 'Tình trạng và câu hỏi của bạn (ví dụ: visa hiện tại, công việc mong muốn, khu vực)', 'Gửi', 'Bắt buộc', 'Thông tin cá nhân của bạn được xử lý theo Chính sách bảo mật (tiếng Nhật). Email xác nhận tự động được gửi bằng tiếng Nhật.', 'Cảm ơn bạn đã liên hệ.', 'Chúng tôi sẽ liên lạc với bạn trong vòng 3 ngày làm việc.'],
    disc: 'Trang web chính của chúng tôi bằng tiếng Nhật. Trang này là thông tin tóm tắt.',
  },
  id: {
    title: 'Untuk pekerja asing: pekerjaan dan dukungan hidup di Jepang | BIGLIGHT',
    desc: 'BIGLIGHT adalah Lembaga Pendukung Terdaftar (登録支援機関) di Nagoya, Jepang. Kami memperkenalkan pekerjaan Tokutei Ginou secara gratis bagi pencari kerja dan mendukung hidup serta pekerjaan Anda di Jepang dalam bahasa Indonesia.',
    h1: 'Bekerja di Jepang bersama BIGLIGHT',
    lead: 'BIGLIGHT adalah perusahaan Jepang di Nagoya. Kami memperkenalkan pekerjaan kepada pekerja asing dan mendukung kehidupan serta pekerjaan Anda — sejak sebelum masuk perusahaan hingga Anda menetap dengan nyaman.',
    free: 'Pengenalan kerja gratis bagi pencari kerja. Biaya kami dibayar oleh perusahaan yang merekrut Anda.',
    toContact: 'Hubungi kami', toJobs: 'Lihat lowongan',
    whoH: 'Tentang kami',
    who: [['Nama perusahaan', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['Lokasi', 'Nagoya, Prefektur Aichi, Jepang'], ['Didirikan', 'Agustus 2021'], ['Izin', 'Lembaga Pendukung Terdaftar (Badan Layanan Imigrasi Jepang) No. 21登-006596<br>Izin usaha penempatan kerja berbayar (Kementerian Kesehatan, Tenaga Kerja dan Kesejahteraan) No. 23-ユ-302414']],
    helpH: 'Bagaimana kami dapat membantu Anda',
    cards: [
      ['Mencari pekerjaan', 'Pekerjaan untuk visa Pekerja Berketerampilan Spesifik (特定技能) dan Insinyur/Spesialis (技人国): manufaktur, konstruksi, pengolahan makanan, restoran, sopir truk, dan lainnya.', 'Lihat lowongan di BIGLIGHT JOB (bahasa Jepang)'],
      ['Prosedur visa', 'Bersama perusahaan yang merekrut Anda, kami menyiapkan dokumen status izin tinggal (visa): pengajuan baru, perubahan, dan perpanjangan.'],
      ['Dukungan setelah mulai bekerja', 'Kami memberikan 10 dukungan yang diwajibkan oleh hukum, seperti bantuan tempat tinggal, orientasi kehidupan di Jepang, dan wawancara berkala.'],
      ['Persiapan ujian', 'Aplikasi BIGLIGHT Academy membantu Anda belajar untuk ujian Tokutei Ginou dalam bahasa Vietnam, Indonesia, Myanmar, dan Nepal.', 'BIGLIGHT Academy'],
    ],
    supH: '10 dukungan untuk Pekerja Berketerampilan Spesifik',
    supP: 'Menurut hukum, perusahaan wajib memberikan dukungan ini. BIGLIGHT melaksanakannya atas nama perusahaan.',
    sup: ['Panduan sebelum masuk Jepang', 'Penjemputan dan pengantaran di bandara', 'Bantuan tempat tinggal dan kontrak kebutuhan hidup', 'Orientasi kehidupan di Jepang', 'Pendampingan saat mengurus prosedur resmi', 'Kesempatan belajar bahasa Jepang', 'Menangani konsultasi dan keluhan', 'Mendorong interaksi dengan orang Jepang', 'Dukungan pindah kerja (misalnya saat pengurangan karyawan)', 'Wawancara berkala dan laporan kepada instansi pemerintah'],
    langH: 'Bahasa yang kami layani', langP: 'Staf kami dapat berbicara dengan Anda dalam bahasa berikut:',
    note: '',
    seminar: 'Seminar online gratis tentang Tokutei Ginou No. 2 (bahasa Indonesia)',
    contactH: 'Hubungi kami', contactP: 'Kirim pesan lewat WhatsApp atau Facebook Messenger, telepon kami, atau isi formulir di bawah. Gratis.',
    ch: ['Chat lewat WhatsApp', 'Facebook Messenger', 'Telepon 052-908-7944'],
    f: ['Nama', 'Email', 'Nomor telepon / WhatsApp', 'Pesan', 'Situasi dan pertanyaan Anda (misalnya visa saat ini, pekerjaan yang diinginkan, daerah)', 'Kirim', 'Wajib', 'Data pribadi Anda ditangani sesuai Kebijakan Privasi kami (bahasa Jepang). Email konfirmasi otomatis dikirim dalam bahasa Jepang.', 'Terima kasih atas pesan Anda.', 'Kami akan menghubungi Anda dalam 3 hari kerja.'],
    disc: 'Situs utama kami berbahasa Jepang. Halaman ini adalah ringkasan.',
  },
  my: {
    title: 'နိုင်ငံခြားလုပ်သားများအတွက် – ဂျပန်တွင် အလုပ်နှင့် နေထိုင်မှု အကူအညီ | BIGLIGHT',
    desc: 'BIGLIGHT သည် ဂျပန်နိုင်ငံ နာဂိုယာမြို့ရှိ မှတ်ပုံတင်ထားသော ပံ့ပိုးရေးအဖွဲ့အစည်း (登録支援機関) ဖြစ်ပါသည်။ အလုပ်ရှာသူများကို Tokutei Ginou အလုပ်များ အခမဲ့ မိတ်ဆက်ပေးပြီး ဂျပန်ရှိ နေထိုင်မှုနှင့် အလုပ်ကို မြန်မာဘာသာဖြင့် ကူညီပေးပါသည်။',
    h1: 'BIGLIGHT နှင့်အတူ ဂျပန်တွင် အလုပ်လုပ်ကိုင်ခြင်း',
    lead: 'BIGLIGHT သည် နာဂိုယာမြို့ရှိ ဂျပန်ကုမ္ပဏီတစ်ခု ဖြစ်ပါသည်။ နိုင်ငံခြားလုပ်သားများကို အလုပ်မိတ်ဆက်ပေးပြီး ကုမ္ပဏီမဝင်မီမှစ၍ အခြေတကျ နေထိုင်နိုင်သည်အထိ နေ့စဉ်ဘဝနှင့် အလုပ်တွင် ကူညီပံ့ပိုးပေးပါသည်။',
    free: 'အလုပ်ရှာသူများအတွက် အလုပ်မိတ်ဆက်ပေးခြင်းသည် အခမဲ့ ဖြစ်ပါသည်။ ဝန်ဆောင်ခကို သင့်ကို ခန့်အပ်သည့် ကုမ္ပဏီက ပေးချေပါသည်။',
    toContact: 'ဆက်သွယ်ရန်', toJobs: 'အလုပ်များကြည့်ရန်',
    whoH: 'ကျွန်ုပ်တို့အကြောင်း',
    who: [['ကုမ္ပဏီအမည်', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['တည်နေရာ', 'ဂျပန်နိုင်ငံ၊ အိုင်ချိခရိုင်၊ နာဂိုယာမြို့'], ['တည်ထောင်ခဲ့သည်', '2021 ခုနှစ် ဩဂုတ်လ'], ['လိုင်စင်', 'မှတ်ပုံတင်ထားသော ပံ့ပိုးရေးအဖွဲ့အစည်း (ဂျပန် လူဝင်မှုကြီးကြပ်ရေးအေဂျင်စီ) အမှတ် 21登-006596<br>ကြေးယူ အလုပ်အကိုင်မိတ်ဆက်ရေး လုပ်ငန်းလိုင်စင် (ကျန်းမာရေး၊ အလုပ်သမားနှင့် လူမှုဖူလုံရေးဝန်ကြီးဌာန) အမှတ် 23-ユ-302414']],
    helpH: 'ကျွန်ုပ်တို့ ကူညီပေးနိုင်သည့်အရာများ',
    cards: [
      ['အလုပ်ရှာခြင်း', 'Specified Skilled Worker (特定技能) နှင့် Engineer / Specialist (技人国) ဗီဇာဖြင့် လုပ်ကိုင်နိုင်သော အလုပ်များ – ကုန်ထုတ်လုပ်ငန်း၊ ဆောက်လုပ်ရေး၊ အစားအသောက်ထုတ်လုပ်ရေး၊ စားသောက်ဆိုင်၊ ထရပ်ကားမောင်းသူ စသည်။', 'BIGLIGHT JOB တွင် အလုပ်များကြည့်ရန် (ဂျပန်ဘာသာ)'],
      ['ဗီဇာ လုပ်ငန်းစဉ်', 'သင့်ကို ခန့်အပ်သည့် ကုမ္ပဏီနှင့်အတူ နေထိုင်ခွင့်အဆင့်အတန်း (ဗီဇာ) စာရွက်စာတမ်းများကို ပြင်ဆင်ပေးပါသည် – အသစ်လျှောက်ထားခြင်း၊ ပြောင်းလဲခြင်းနှင့် သက်တမ်းတိုးခြင်း။'],
      ['အလုပ်ဝင်ပြီးနောက် ပံ့ပိုးမှု', 'နေအိမ်ရှာဖွေရေး အကူအညီ၊ ဂျပန်ရှိ နေထိုင်မှုဆိုင်ရာ လမ်းညွှန်ချက်နှင့် ပုံမှန်တွေ့ဆုံမေးမြန်းခြင်းကဲ့သို့ ဥပဒေအရ သတ်မှတ်ထားသော ပံ့ပိုးမှု ၁၀ မျိုးကို ဆောင်ရွက်ပေးပါသည်။'],
      ['စာမေးပွဲ ပြင်ဆင်ခြင်း', 'BIGLIGHT Academy အက်ပ်ဖြင့် Specified Skilled Worker စာမေးပွဲများကို ဗီယက်နမ်၊ အင်ဒိုနီးရှား၊ မြန်မာနှင့် နီပေါဘာသာဖြင့် လေ့ကျင့်နိုင်ပါသည်။', 'BIGLIGHT Academy'],
    ],
    supH: 'Specified Skilled Worker များအတွက် ပံ့ပိုးမှု ၁၀ မျိုး',
    supP: 'ဥပဒေအရ ခန့်အပ်သည့် ကုမ္ပဏီက ဤပံ့ပိုးမှုများကို ပေးရပါမည်။ BIGLIGHT က ကုမ္ပဏီကိုယ်စား ဆောင်ရွက်ပေးပါသည်။',
    sup: ['ဂျပန်သို့ မလာမီ လမ်းညွှန်ချက်', 'လေဆိပ်တွင် ကြိုဆိုခြင်းနှင့် လိုက်ပို့ခြင်း', 'နေအိမ်ရှာဖွေခြင်းနှင့် နေ့စဉ်ဘဝအတွက် လိုအပ်သော စာချုပ်များ ကူညီခြင်း', 'ဂျပန်ရှိ နေထိုင်မှုဆိုင်ရာ လမ်းညွှန်ချက်', 'အစိုးရရုံး လုပ်ငန်းစဉ်များတွင် လိုက်ပါကူညီခြင်း', 'ဂျပန်ဘာသာ သင်ယူရန် အခွင့်အလမ်း', 'တိုင်ပင်မှုနှင့် တိုင်ကြားမှုများကို ကိုင်တွယ်ခြင်း', 'ဂျပန်လူမျိုးများနှင့် ဆက်ဆံမှု မြှင့်တင်ခြင်း', 'အလုပ်ပြောင်းရန် ကူညီခြင်း (ဝန်ထမ်းလျှော့ချခြင်း စသည့်အခါ)', 'ပုံမှန်တွေ့ဆုံမေးမြန်းခြင်းနှင့် အစိုးရအဖွဲ့အစည်းများသို့ အစီရင်ခံခြင်း'],
    langH: 'ကျွန်ုပ်တို့ ပံ့ပိုးပေးနိုင်သော ဘာသာစကားများ', langP: 'ကျွန်ုပ်တို့၏ ဝန်ထမ်းများသည် အောက်ပါ ဘာသာစကားများဖြင့် သင်နှင့် ဆွေးနွေးနိုင်ပါသည်။',
    note: '',
    seminar: '',
    contactH: 'ဆက်သွယ်ရန်', contactP: 'WhatsApp သို့မဟုတ် Facebook Messenger ဖြင့် စာပို့ပါ၊ ဖုန်းခေါ်ပါ၊ သို့မဟုတ် အောက်ပါဖောင်ကို ဖြည့်ပါ။ အခမဲ့ ဖြစ်ပါသည်။',
    ch: ['WhatsApp ဖြင့် စာပို့ရန်', 'Facebook Messenger', '052-908-7944 သို့ ဖုန်းခေါ်ရန်'],
    f: ['အမည်', 'အီးမေးလ်', 'ဖုန်းနံပါတ် / WhatsApp', 'မက်ဆေ့ချ်', 'သင့်အခြေအနေနှင့် မေးခွန်းများ (ဥပမာ – လက်ရှိဗီဇာ၊ လိုချင်သောအလုပ်၊ ဒေသ)', 'ပို့မည်', 'မဖြစ်မနေ', 'သင့်ကိုယ်ရေးအချက်အလက်ကို ကိုယ်ရေးအချက်အလက် ကာကွယ်ရေးမူဝါဒ (ဂျပန်ဘာသာ) အတိုင်း ကိုင်တွယ်ပါသည်။ အလိုအလျောက် အတည်ပြုအီးမေးလ်ကို ဂျပန်ဘာသာဖြင့် ပို့ပါသည်။', 'ဆက်သွယ်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။', 'အလုပ်ရက် ၃ ရက်အတွင်း ပြန်လည်ဆက်သွယ်ပါမည်။'],
    disc: 'ကျွန်ုပ်တို့၏ အဓိကဝက်ဘ်ဆိုက်သည် ဂျပန်ဘာသာဖြင့် ဖြစ်ပါသည်။ ဤစာမျက်နှာသည် အကျဉ်းချုပ်သာ ဖြစ်ပါသည်။',
  },
  bn: {
    title: 'বিদেশি কর্মীদের জন্য: জাপানে চাকরি ও জীবনযাপনে সহায়তা | BIGLIGHT',
    desc: 'BIGLIGHT জাপানের নাগোয়ায় অবস্থিত একটি নিবন্ধিত সহায়তা সংস্থা (登録支援機関)। আমরা চাকরিপ্রার্থীদের বিনামূল্যে Tokutei Ginou চাকরির পরিচয় করিয়ে দিই এবং জাপানে আপনার জীবন ও কাজে সহায়তা করি।',
    h1: 'BIGLIGHT-এর সাথে জাপানে কাজ করুন',
    lead: 'BIGLIGHT নাগোয়ার একটি জাপানি কোম্পানি। আমরা বিদেশি কর্মীদের চাকরির পরিচয় করিয়ে দিই এবং কোম্পানিতে যোগ দেওয়ার আগে থেকে শুরু করে স্থিতিশীল হওয়া পর্যন্ত দৈনন্দিন জীবন ও কাজে আপনাকে সহায়তা করি।',
    free: 'চাকরিপ্রার্থীদের জন্য চাকরির পরিচয় বিনামূল্যে। আমাদের ফি দেয় সেই কোম্পানি, যারা আপনাকে নিয়োগ দেয়।',
    toContact: 'যোগাযোগ', toJobs: 'চাকরি দেখুন',
    whoH: 'আমাদের সম্পর্কে',
    who: [['কোম্পানির নাম', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['অবস্থান', 'নাগোয়া, আইচি প্রিফেকচার, জাপান'], ['প্রতিষ্ঠা', 'আগস্ট 2021'], ['লাইসেন্স', 'নিবন্ধিত সহায়তা সংস্থা (জাপান ইমিগ্রেশন সার্ভিসেস এজেন্সি) নং 21登-006596<br>ফি-ভিত্তিক কর্মসংস্থান পরিচয় ব্যবসার লাইসেন্স (স্বাস্থ্য, শ্রম ও কল্যাণ মন্ত্রণালয়) নং 23-ユ-302414']],
    helpH: 'আমরা কীভাবে আপনাকে সাহায্য করতে পারি',
    cards: [
      ['চাকরি খোঁজা', 'Specified Skilled Worker (特定技能) এবং Engineer / Specialist (技人国) ভিসার চাকরি: উৎপাদন, নির্মাণ, খাদ্য প্রস্তুত, রেস্টুরেন্ট, ট্রাক চালক এবং আরও অনেক কিছু।', 'BIGLIGHT JOB-এ চাকরি দেখুন (জাপানি ভাষায়)'],
      ['ভিসার প্রক্রিয়া', 'যে কোম্পানি আপনাকে নিয়োগ দেয় তাদের সাথে মিলে আমরা আপনার বসবাসের মর্যাদা (ভিসা)-র কাগজপত্র তৈরি করি: নতুন আবেদন, পরিবর্তন ও নবায়ন।'],
      ['যোগদানের পর সহায়তা', 'বাসস্থান খোঁজায় সহায়তা, জাপানে জীবনযাপনের দিকনির্দেশনা ও নিয়মিত সাক্ষাৎকারের মতো আইনে নির্ধারিত ১০টি সহায়তা আমরা দিই।'],
      ['পরীক্ষার প্রস্তুতি', 'BIGLIGHT Academy অ্যাপে ভিয়েতনামি, ইন্দোনেশীয়, মিয়ানমার ও নেপালি ভাষায় Specified Skilled Worker পরীক্ষার প্রস্তুতি নেওয়া যায়।', 'BIGLIGHT Academy'],
    ],
    supH: 'Specified Skilled Worker-দের জন্য ১০টি সহায়তা',
    supP: 'আইন অনুযায়ী নিয়োগকারী কোম্পানিকে এই সহায়তা দিতে হয়। BIGLIGHT কোম্পানির পক্ষ থেকে তা করে।',
    sup: ['জাপানে আসার আগে দিকনির্দেশনা', 'বিমানবন্দরে আনা-নেওয়া', 'বাসস্থান ও জীবনের জন্য প্রয়োজনীয় চুক্তিতে সহায়তা', 'জাপানে জীবনযাপন সম্পর্কে দিকনির্দেশনা', 'সরকারি প্রক্রিয়ায় সঙ্গে যাওয়া', 'জাপানি ভাষা শেখার সুযোগ', 'পরামর্শ ও অভিযোগ গ্রহণ', 'জাপানিদের সাথে মেলামেশা বাড়ানো', 'চাকরি পরিবর্তনে সহায়তা (কর্মী ছাঁটাই ইত্যাদির ক্ষেত্রে)', 'নিয়মিত সাক্ষাৎকার ও সরকারি সংস্থায় প্রতিবেদন'],
    langH: 'যে ভাষায় আমরা সহায়তা করতে পারি', langP: 'আমাদের কর্মীরা এই ভাষাগুলোতে আপনার সাথে কথা বলতে পারেন:',
    note: 'এখনও বাংলা ভাষায় পরামর্শ দেওয়া সম্ভব নয়। অনুগ্রহ করে ইংরেজি বা জাপানি ভাষায় লিখুন।',
    seminar: '',
    contactH: 'যোগাযোগ', contactP: 'WhatsApp বা Facebook Messenger-এ বার্তা পাঠান, ফোন করুন, অথবা নিচের ফর্মটি পূরণ করুন। এটি বিনামূল্যে।',
    ch: ['WhatsApp-এ বার্তা পাঠান', 'Facebook Messenger', '052-908-7944-এ ফোন করুন'],
    f: ['নাম', 'ইমেইল', 'ফোন / WhatsApp নম্বর', 'বার্তা', 'আপনার অবস্থা ও প্রশ্ন (যেমন: বর্তমান ভিসা, কাঙ্ক্ষিত চাকরি, এলাকা) — ইংরেজি বা জাপানি ভাষায়', 'পাঠান', 'আবশ্যক', 'আপনার ব্যক্তিগত তথ্য আমাদের গোপনীয়তা নীতি (জাপানি ভাষায়) অনুযায়ী ব্যবহার করা হয়। স্বয়ংক্রিয় নিশ্চিতকরণ ইমেইল জাপানি ভাষায় পাঠানো হয়।', 'আপনার বার্তার জন্য ধন্যবাদ।', 'আমরা ৩ কর্মদিবসের মধ্যে আপনার সাথে যোগাযোগ করব।'],
    disc: 'আমাদের মূল ওয়েবসাইট জাপানি ভাষায়। এই পৃষ্ঠাটি একটি সারসংক্ষেপ।',
  },
  si: {
    title: 'විදේශීය සේවකයින් සඳහා: ජපානයේ රැකියා සහ ජීවන සහාය | BIGLIGHT',
    desc: 'BIGLIGHT යනු ජපානයේ නගෝයා හි ලියාපදිංචි සහාය ආයතනයකි (登録支援機関). රැකියා අපේක්ෂකයින්ට Tokutei Ginou රැකියා නොමිලේ හඳුන්වා දෙන අතර ජපානයේ ඔබේ ජීවිතයට සහ රැකියාවට සහාය වෙමු.',
    h1: 'BIGLIGHT සමඟ ජපානයේ රැකියා කරන්න',
    lead: 'BIGLIGHT යනු නගෝයා හි ජපන් සමාගමකි. අපි විදේශීය සේවකයින්ට රැකියා හඳුන්වා දෙන අතර, සමාගමට බැඳීමට පෙර සිට ස්ථාවර වන තෙක් ඔබේ දෛනික ජීවිතයට සහ රැකියාවට සහාය වෙමු.',
    free: 'රැකියා අපේක්ෂකයින්ට රැකියා හඳුන්වාදීම නොමිලේ. අපගේ ගාස්තුව ඔබව බඳවා ගන්නා සමාගම ගෙවයි.',
    toContact: 'අප අමතන්න', toJobs: 'රැකියා බලන්න',
    whoH: 'අප ගැන',
    who: [['සමාගමේ නම', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['ස්ථානය', 'නගෝයා, අයිචි ප්‍රාන්තය, ජපානය'], ['ආරම්භ කළේ', '2021 අගෝස්තු'], ['බලපත්‍ර', 'ලියාපදිංචි සහාය ආයතනය (ජපාන ආගමන සේවා නියෝජිතායතනය) අංක 21登-006596<br>ගාස්තු අය කරන රැකියා හඳුන්වාදීමේ ව්‍යාපාර බලපත්‍රය (සෞඛ්‍ය, කම්කරු සහ සුබසාධන අමාත්‍යාංශය) අංක 23-ユ-302414']],
    helpH: 'අපට ඔබට උදව් කළ හැකි ආකාරය',
    cards: [
      ['රැකියාවක් සොයන්න', 'Specified Skilled Worker (特定技能) සහ Engineer / Specialist (技人国) වීසා සඳහා රැකියා: නිෂ්පාදන, ඉදිකිරීම්, ආහාර නිෂ්පාදන, අවන්හල්, ට්‍රක් රියදුරු සහ තවත් බොහෝ දේ.', 'BIGLIGHT JOB හි රැකියා බලන්න (ජපන් භාෂාවෙන්)'],
      ['වීසා ක්‍රියාපටිපාටි', 'ඔබව බඳවා ගන්නා සමාගම සමඟ එක්ව, ඔබේ පදිංචි තත්ත්වය (වීසා) සඳහා ලේඛන සකස් කරමු: නව අයදුම්පත්, වෙනස් කිරීම් සහ අලුත් කිරීම්.'],
      ['රැකියාවට බැඳුණු පසු සහාය', 'නිවාස සොයා ගැනීමට උදව්, ජපානයේ ජීවිතය පිළිබඳ මාර්ගෝපදේශනය සහ නිතිපතා සම්මුඛ සාකච්ඡා වැනි නීතියෙන් නියම කර ඇති සහාය අංග 10 අපි සපයමු.'],
      ['විභාගවලට සූදානම් වන්න', 'BIGLIGHT Academy යෙදුම මගින් වියට්නාම, ඉන්දුනීසියානු, මියන්මාර් සහ නේපාල භාෂාවලින් Specified Skilled Worker විභාගවලට සූදානම් විය හැක.', 'BIGLIGHT Academy'],
    ],
    supH: 'Specified Skilled Worker සඳහා සහාය අංග 10',
    supP: 'නීතිය අනුව සේවා යෝජක සමාගම මෙම සහාය ලබා දිය යුතුය. BIGLIGHT එය සමාගම වෙනුවෙන් සිදු කරයි.',
    sup: ['ජපානයට පැමිණීමට පෙර මාර්ගෝපදේශනය', 'ගුවන් තොටුපළේදී පිළිගැනීම සහ ඇරලීම', 'නිවාස සහ ජීවිතයට අවශ්‍ය ගිවිසුම් සඳහා උදව්', 'ජපානයේ ජීවිතය පිළිබඳ මාර්ගෝපදේශනය', 'රජයේ ක්‍රියාපටිපාටිවලට සමඟ යාම', 'ජපන් භාෂාව ඉගෙනීමට අවස්ථා', 'උපදෙස් සහ පැමිණිලි හැසිරවීම', 'ජපන් ජනතාව සමඟ සබඳතා ප්‍රවර්ධනය', 'රැකියා වෙනස් කිරීමට සහාය (සේවක කප්පාදු වැනි අවස්ථාවල)', 'නිතිපතා සම්මුඛ සාකච්ඡා සහ රජයේ ආයතනවලට වාර්තා කිරීම'],
    langH: 'අපට සහාය දිය හැකි භාෂා', langP: 'අපගේ කාර්ය මණ්ඩලයට මෙම භාෂාවලින් ඔබ සමඟ කතා කළ හැක:',
    note: 'දැනට සිංහල භාෂාවෙන් උපදෙස් ලබා දිය නොහැක. කරුණාකර ඉංග්‍රීසි හෝ ජපන් භාෂාවෙන් ලියන්න.',
    seminar: '',
    contactH: 'අප අමතන්න', contactP: 'WhatsApp හෝ Facebook Messenger හරහා පණිවිඩයක් එවන්න, අපට කතා කරන්න, නැතහොත් පහත පෝරමය පුරවන්න. නොමිලේ.',
    ch: ['WhatsApp හරහා පණිවිඩයක් එවන්න', 'Facebook Messenger', '052-908-7944 අමතන්න'],
    f: ['නම', 'ඊමේල්', 'දුරකථන / WhatsApp අංකය', 'පණිවිඩය', 'ඔබේ තත්ත්වය සහ ප්‍රශ්න (උදා: වත්මන් වීසා, අපේක්ෂිත රැකියාව, ප්‍රදේශය) — ඉංග්‍රීසි හෝ ජපන් භාෂාවෙන්', 'යවන්න', 'අනිවාර්ය', 'ඔබේ පුද්ගලික තොරතුරු අපගේ පෞද්ගලිකත්ව ප්‍රතිපත්තිය (ජපන් භාෂාවෙන්) අනුව හසුරුවනු ලැබේ. ස්වයංක්‍රීය තහවුරු කිරීමේ ඊමේල් ජපන් භාෂාවෙන් යවනු ලැබේ.', 'ඔබේ පණිවිඩයට ස්තූතියි.', 'වැඩ කරන දින 3ක් ඇතුළත අපි ඔබව සම්බන්ධ කර ගනිමු.'],
    disc: 'අපගේ ප්‍රධාන වෙබ් අඩවිය ජපන් භාෂාවෙන් ඇත. මෙම පිටුව සාරාංශයකි.',
  },
  ne: {
    title: 'विदेशी कामदारहरूका लागि: जापानमा रोजगारी र जीवनयापनमा सहयोग | BIGLIGHT',
    desc: 'BIGLIGHT जापानको नागोयामा रहेको दर्ता भएको सहयोग संस्था (登録支援機関) हो। हामी रोजगारी खोज्नेहरूलाई निःशुल्क Tokutei Ginou रोजगारी परिचय गराउँछौं र जापानमा तपाईंको जीवन र काममा नेपाली भाषामा सहयोग गर्छौं।',
    h1: 'BIGLIGHT सँग जापानमा काम गर्नुहोस्',
    lead: 'BIGLIGHT नागोयामा रहेको जापानी कम्पनी हो। हामी विदेशी कामदारहरूलाई रोजगारी परिचय गराउँछौं र कम्पनीमा प्रवेश गर्नुअघिदेखि स्थिर नहुँदासम्म तपाईंको दैनिक जीवन र काममा सहयोग गर्छौं।',
    free: 'रोजगारी खोज्नेहरूका लागि रोजगारी परिचय निःशुल्क छ। हाम्रो शुल्क तपाईंलाई काममा राख्ने कम्पनीले तिर्छ।',
    toContact: 'सम्पर्क', toJobs: 'कामहरू हेर्नुहोस्',
    whoH: 'हाम्रो बारेमा',
    who: [['कम्पनीको नाम', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['ठेगाना', 'नागोया, आइची प्रिफेक्चर, जापान'], ['स्थापना', 'अगस्ट 2021'], ['इजाजतपत्र', 'दर्ता भएको सहयोग संस्था (जापान अध्यागमन सेवा एजेन्सी) नं. 21登-006596<br>शुल्कसहित रोजगार परिचय व्यवसाय इजाजतपत्र (स्वास्थ्य, श्रम तथा कल्याण मन्त्रालय) नं. 23-ユ-302414']],
    helpH: 'हामी तपाईंलाई कसरी सहयोग गर्न सक्छौं',
    cards: [
      ['काम खोज्नुहोस्', 'Specified Skilled Worker (特定技能) र Engineer / Specialist (技人国) भिसाका कामहरू: उत्पादन, निर्माण, खाद्य उत्पादन, रेस्टुरेन्ट, ट्रक चालक र अन्य धेरै।', 'BIGLIGHT JOB मा कामहरू हेर्नुहोस् (जापानी भाषामा)'],
      ['भिसा प्रक्रिया', 'तपाईंलाई काममा राख्ने कम्पनीसँग मिलेर हामी तपाईंको बसोबास हैसियत (भिसा) का कागजात तयार गर्छौं: नयाँ आवेदन, परिवर्तन र नवीकरण।'],
      ['काममा प्रवेशपछिको सहयोग', 'बस्ने ठाउँ खोज्न सहयोग, जापानको जीवनबारे अभिमुखीकरण र नियमित अन्तर्वार्ता जस्ता कानुनले तोकेका १० वटा सहयोग हामी गर्छौं।'],
      ['परीक्षाको तयारी', 'BIGLIGHT Academy एपबाट भियतनामी, इन्डोनेसियाली, म्यानमार र नेपाली भाषामा Specified Skilled Worker परीक्षाको तयारी गर्न सकिन्छ।', 'BIGLIGHT Academy'],
    ],
    supH: 'Specified Skilled Worker का लागि १० वटा सहयोग',
    supP: 'कानुनअनुसार रोजगारदाता कम्पनीले यी सहयोग दिनुपर्छ। BIGLIGHT ले कम्पनीको तर्फबाट यो काम गर्छ।',
    sup: ['जापान आउनुअघिको मार्गदर्शन', 'विमानस्थलमा लिन जाने र पुर्‍याउने', 'बस्ने ठाउँ र जीवनका लागि आवश्यक सम्झौतामा सहयोग', 'जापानको जीवनबारे अभिमुखीकरण', 'सरकारी प्रक्रियामा साथमा जाने', 'जापानी भाषा सिक्ने अवसर', 'परामर्श र गुनासो सुन्ने', 'जापानीहरूसँगको अन्तरक्रिया बढाउने', 'जागिर परिवर्तनमा सहयोग (कर्मचारी कटौती आदिको अवस्थामा)', 'नियमित अन्तर्वार्ता र सरकारी निकायमा प्रतिवेदन'],
    langH: 'हामीले सहयोग गर्न सक्ने भाषाहरू', langP: 'हाम्रा कर्मचारीहरूले यी भाषामा तपाईंसँग कुरा गर्न सक्छन्:',
    note: '',
    seminar: '',
    contactH: 'सम्पर्क', contactP: 'WhatsApp वा Facebook Messenger मा सन्देश पठाउनुहोस्, फोन गर्नुहोस्, वा तलको फारम भर्नुहोस्। निःशुल्क छ।',
    ch: ['WhatsApp मा सन्देश पठाउनुहोस्', 'Facebook Messenger', '052-908-7944 मा फोन गर्नुहोस्'],
    f: ['नाम', 'इमेल', 'फोन / WhatsApp नम्बर', 'सन्देश', 'तपाईंको अवस्था र प्रश्नहरू (जस्तै: हालको भिसा, चाहेको काम, क्षेत्र)', 'पठाउनुहोस्', 'अनिवार्य', 'तपाईंको व्यक्तिगत जानकारी हाम्रो गोपनीयता नीति (जापानी भाषामा) अनुसार प्रयोग गरिन्छ। स्वचालित पुष्टि इमेल जापानी भाषामा पठाइन्छ।', 'सन्देशका लागि धन्यवाद।', 'हामी ३ कार्यदिनभित्र तपाईंलाई सम्पर्क गर्नेछौं।'],
    disc: 'हाम्रो मुख्य वेबसाइट जापानी भाषामा छ। यो पृष्ठ सारांश मात्र हो।',
  },
  km: {
    title: 'សម្រាប់កម្មករបរទេស៖ ការងារ និងជំនួយជីវិតនៅប្រទេសជប៉ុន | BIGLIGHT',
    desc: 'BIGLIGHT គឺជាស្ថាប័នគាំទ្រដែលបានចុះបញ្ជី (登録支援機関) នៅទីក្រុងណាហ្គោយ៉ា ប្រទេសជប៉ុន។ យើងណែនាំការងារ Tokutei Ginou ដោយឥតគិតថ្លៃសម្រាប់អ្នកស្វែងរកការងារ និងគាំទ្រជីវិត និងការងាររបស់អ្នកនៅប្រទេសជប៉ុន។',
    h1: 'ធ្វើការនៅប្រទេសជប៉ុនជាមួយ BIGLIGHT',
    lead: 'BIGLIGHT គឺជាក្រុមហ៊ុនជប៉ុននៅទីក្រុងណាហ្គោយ៉ា។ យើងណែនាំការងារដល់កម្មករបរទេស និងគាំទ្រអ្នកក្នុងជីវិតប្រចាំថ្ងៃ និងការងារ ចាប់ពីមុនចូលធ្វើការរហូតដល់អ្នករស់នៅបានស្ថិរភាព។',
    free: 'ការណែនាំការងារគឺឥតគិតថ្លៃសម្រាប់អ្នកស្វែងរកការងារ។ ថ្លៃសេវារបស់យើងត្រូវបានបង់ដោយក្រុមហ៊ុនដែលជ្រើសរើសអ្នក។',
    toContact: 'ទំនាក់ទំនង', toJobs: 'មើលការងារ',
    whoH: 'អំពីយើង',
    who: [['ឈ្មោះក្រុមហ៊ុន', 'BIGLIGHT Co., Ltd. (BIGLIGHT株式会社)'], ['ទីតាំង', 'ទីក្រុងណាហ្គោយ៉ា ខេត្តអៃជិ ប្រទេសជប៉ុន'], ['បង្កើតឡើង', 'ខែសីហា ឆ្នាំ 2021'], ['អាជ្ញាប័ណ្ណ', 'ស្ថាប័នគាំទ្រដែលបានចុះបញ្ជី (ទីភ្នាក់ងារសេវាអន្តោប្រវេសន៍ជប៉ុន) លេខ 21登-006596<br>អាជ្ញាប័ណ្ណអាជីវកម្មណែនាំការងារដោយគិតថ្លៃ (ក្រសួងសុខាភិបាល ការងារ និងសុខុមាលភាព) លេខ 23-ユ-302414']],
    helpH: 'របៀបដែលយើងអាចជួយអ្នក',
    cards: [
      ['ស្វែងរកការងារ', 'ការងារសម្រាប់ទិដ្ឋាការ Specified Skilled Worker (特定技能) និង Engineer / Specialist (技人国)៖ ផលិតកម្ម សំណង់ ផលិតម្ហូបអាហារ ភោជនីយដ្ឋាន អ្នកបើកឡានដឹកទំនិញ និងច្រើនទៀត។', 'មើលការងារនៅ BIGLIGHT JOB (ភាសាជប៉ុន)'],
      ['នីតិវិធីទិដ្ឋាការ', 'រួមជាមួយក្រុមហ៊ុនដែលជ្រើសរើសអ្នក យើងរៀបចំឯកសារសម្រាប់ស្ថានភាពស្នាក់នៅ (ទិដ្ឋាការ) របស់អ្នក៖ ការស្នើសុំថ្មី ការផ្លាស់ប្តូរ និងការបន្តសុពលភាព។'],
      ['ការគាំទ្របន្ទាប់ពីចូលធ្វើការ', 'យើងផ្តល់ការគាំទ្រ ១០ ចំណុចដែលច្បាប់កំណត់ ដូចជាជំនួយរកកន្លែងស្នាក់នៅ ការណែនាំអំពីជីវិតនៅប្រទេសជប៉ុន និងការសម្ភាសន៍ជាប្រចាំ។'],
      ['ត្រៀមប្រឡង', 'កម្មវិធី BIGLIGHT Academy ជួយអ្នកត្រៀមប្រឡង Specified Skilled Worker ជាភាសាវៀតណាម ឥណ្ឌូណេស៊ី មីយ៉ាន់ម៉ា និងនេប៉ាល់។', 'BIGLIGHT Academy'],
    ],
    supH: 'ការគាំទ្រ ១០ ចំណុចសម្រាប់ Specified Skilled Worker',
    supP: 'តាមច្បាប់ ក្រុមហ៊ុននិយោជកត្រូវផ្តល់ការគាំទ្រទាំងនេះ។ BIGLIGHT ធ្វើវាជំនួសក្រុមហ៊ុន។',
    sup: ['ការណែនាំមុនពេលមកប្រទេសជប៉ុន', 'ការទទួល និងជូនដំណើរនៅព្រលានយន្តហោះ', 'ជំនួយរកកន្លែងស្នាក់នៅ និងកិច្ចសន្យាចាំបាច់សម្រាប់ជីវិត', 'ការណែនាំអំពីជីវិតនៅប្រទេសជប៉ុន', 'ការអមដំណើរពេលធ្វើនីតិវិធីរដ្ឋបាល', 'ឱកាសរៀនភាសាជប៉ុន', 'ការទទួលការពិគ្រោះ និងពាក្យបណ្តឹង', 'ការលើកកម្ពស់ការប្រាស្រ័យទាក់ទងជាមួយជនជាតិជប៉ុន', 'ជំនួយក្នុងការប្តូរការងារ (ពេលកាត់បន្ថយបុគ្គលិកជាដើម)', 'ការសម្ភាសន៍ជាប្រចាំ និងការរាយការណ៍ទៅស្ថាប័នរដ្ឋ'],
    langH: 'ភាសាដែលយើងអាចគាំទ្រ', langP: 'បុគ្គលិករបស់យើងអាចនិយាយជាមួយអ្នកជាភាសាទាំងនេះ៖',
    note: 'បច្ចុប្បន្ន យើងមិនទាន់អាចផ្តល់ការពិគ្រោះជាភាសាខ្មែរបានទេ។ សូមសរសេរមកយើងជាភាសាអង់គ្លេស ឬភាសាជប៉ុន។',
    seminar: '',
    contactH: 'ទំនាក់ទំនង', contactP: 'ផ្ញើសារតាម WhatsApp ឬ Facebook Messenger ហៅទូរស័ព្ទ ឬបំពេញទម្រង់ខាងក្រោម។ ឥតគិតថ្លៃ។',
    ch: ['ផ្ញើសារតាម WhatsApp', 'Facebook Messenger', 'ហៅទៅលេខ 052-908-7944'],
    f: ['ឈ្មោះ', 'អ៊ីមែល', 'លេខទូរស័ព្ទ / WhatsApp', 'សារ', 'ស្ថានភាព និងសំណួររបស់អ្នក (ឧ. ទិដ្ឋាការបច្ចុប្បន្ន ការងារដែលចង់បាន តំបន់) — ជាភាសាអង់គ្លេស ឬជប៉ុន', 'ផ្ញើ', 'ចាំបាច់', 'ព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នកត្រូវបានដោះស្រាយស្របតាមគោលការណ៍ឯកជនភាព (ភាសាជប៉ុន) របស់យើង។ អ៊ីមែលបញ្ជាក់ស្វ័យប្រវត្តិត្រូវបានផ្ញើជាភាសាជប៉ុន។', 'សូមអរគុណសម្រាប់សាររបស់អ្នក។', 'យើងនឹងទាក់ទងអ្នកក្នុងរយៈពេល ៣ ថ្ងៃធ្វើការ។'],
    disc: 'គេហទំព័រមេរបស់យើងជាភាសាជប៉ុន។ ទំព័រនេះគឺជាសេចក្តីសង្ខេប។',
  },
};

const ICON = {
  wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#25D366"/><path fill="#fff" d="M16 6.4a9.6 9.6 0 0 0-8.3 14.4L6.4 25.6l4.9-1.3A9.6 9.6 0 1 0 16 6.4zm4.7 13.3c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1a14 14 0 0 1-1.4-.5c-2.5-1.1-4.2-3.6-4.3-3.8-.1-.2-1-1.4-1-2.6 0-1.3.7-1.9.9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
  ms: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#0866FF"/><path fill="#fff" d="M16 6.5c-5.4 0-9.5 3.9-9.5 9.2 0 2.8 1.1 5.2 3 6.8v3.3l3-1.7c1.1.3 2.3.5 3.5.5 5.4 0 9.5-3.9 9.5-9.2S21.4 6.5 16 6.5zm1 12.3-2.4-2.6-4.7 2.6 5.2-5.5 2.5 2.6 4.6-2.6-5.2 5.5z"/></svg>',
  tel: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#0b3d91"/><path fill="#fff" d="M21.6 18.9l-2.3-1c-.4-.2-.9-.1-1.2.3l-1 1.2a10.6 10.6 0 0 1-4.6-4.6l1.2-1c.4-.3.5-.8.3-1.2l-1-2.3c-.2-.5-.8-.8-1.3-.6l-2 .5c-.5.1-.8.6-.8 1.1 0 6.4 5.2 11.6 11.6 11.6.5 0 1-.3 1.1-.8l.5-2c.1-.5-.1-1-.5-1.2z"/></svg>',
};

module.exports = ({ page, pageHead, pill, LANGS }) => {
  const one = (lang) => {
    const t = T[lang], root = lang === 'en' ? '/en/workers/' : `/${lang}/`;
    const req = `<small>${t.f[6]}</small>`;
    const consult = CONSULT.map(([c, n]) => `<span lang="${c}">${n}</span>`).join('');
    return page({ lang, root: '/', title: t.title, desc: t.desc, body: `
${pageHead('For Workers', t.h1)}
<section><div class="wrap lead-end wk-lead">
  <p class="lead16">${t.lead}</p>
  <p class="lead16"><b>${t.free}</b></p>
  <div style="margin-top:40px;display:flex;gap:20px;flex-wrap:wrap">${pill(t.toContact, '#contact')}${pill(t.toJobs, JOB)}</div>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Support</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:36px">${t.helpH}</h2><div class="txt"><p>${t.free}</p></div></div>
  <div class="wk-cards">${t.cards.map(([h, p, lk], i) => `<div><b>0${i + 1}</b><h3>${h}</h3><p>${p}</p>${lk ? `<a class="lk" href="${i === 0 ? JOB : ACADEMY}">${lk} <span aria-hidden="true">↗</span></a>` : ''}</div>`).join('')}</div>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">10 Support items</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:36px">${t.supH}</h2><div class="txt"><p>${t.supP}</p></div></div>
  <div class="sup10">${t.sup.map((s, i) => `<div><b>${String(i + 1).padStart(2, '0')}</b><span>${s}</span></div>`).join('')}</div>
</div></section>

<section class="blk"><div class="wrap">
  <div class="lbl">Language</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:36px">${t.langH}</h2><div class="txt"><p>${t.langP}</p>${t.note ? `<p><b>${t.note}</b></p>` : ''}</div></div>
  <div class="wk-langs">${consult}</div>
  ${t.seminar ? `<div class="chn" style="margin-top:40px"><a href="${SEMINAR[lang]}" hreflang="${lang}"><span class="l">${t.seminar}</span><span class="d">${SEMINAR[lang].replace('https://', '').replace(/\/$/, '')}</span><i aria-hidden="true">↗</i></a></div>` : ''}
</div></section>

<section class="blk" id="contact"><div class="wrap">
  <div class="lbl">Contact</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:36px">${t.contactH}</h2><div class="txt"><p>${t.contactP}</p></div></div>
  <div class="wk-ch">
    <a href="${WA}">${ICON.wa}<span>${t.ch[0]}<small>WhatsApp</small></span></a>
    <a href="${MS}">${ICON.ms}<span>${t.ch[1]}<small>m.me/biglight0812</small></span></a>
    <a class="telk" href="tel:+81529087944">${ICON.tel}<span>${t.ch[2]}<small>${LANGS[lang].hours}</small></span></a>
  </div>
</div>
<div class="wrap form" style="margin-top:56px">
  <div class="info">BIGLIGHT Co., Ltd.<br>1-112 A Nyoi, Kita-ku, Nagoya, Aichi 462-0007, Japan<p class="tel-sub">TEL <a class="telk" href="tel:+81529087944"><b>052-908-7944</b></a></p></div>
  <form id="cf" novalidate><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <input type="hidden" name="type" value="求職者・外国人材（${KIND_JA[lang]}ページ）">
    <label for="cf-nm">${t.f[0]}${req}</label><div class="fld" data-err="${LANGS[lang].err_req}"><input id="cf-nm" name="name" type="text" autocomplete="name" required></div>
    <label for="cf-em">${t.f[1]}${req}</label><div class="fld" data-err="${LANGS[lang].err_mail}"><input id="cf-em" name="email" type="email" autocomplete="email" placeholder="example@gmail.com" required></div>
    <label for="cf-tel">${t.f[2]}${req}</label><div class="fld" data-err="${LANGS[lang].err_req}"><input id="cf-tel" name="tel" type="tel" autocomplete="tel" placeholder="+81 90 0000 0000" required></div>
    <label for="cf-msg">${t.f[3]}${req}</label><div class="fld" data-err="${LANGS[lang].err_req}"><textarea id="cf-msg" name="message" placeholder="${t.f[4]}" required></textarea></div>
    <div class="send"><button class="pill" type="submit" style="cursor:pointer">${t.f[5]}<span class="circ">→</span></button></div>
    <p class="note">${t.f[7]}<br><a href="/privacy/index.html" hreflang="ja">${LANGS[lang].privacy} ${LANGS[lang].jaOnly} →</a></p>
  </form>
  <div class="dldone" id="cf-done" hidden><b>${t.f[8]}</b><p>${t.f[9]}</p></div>
</div></section>
<section><div class="wrap"><p class="wk-note">${t.disc}</p></div></section>
` });
  };
  const out = {};
  for (const l of Object.keys(T)) out[(l === 'en' ? 'en/workers/' : l + '/') + 'index.html'] = one(l);
  return out;
};
module.exports.T = T;
