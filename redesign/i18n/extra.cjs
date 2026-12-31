// PRODUCT + NEWS cho 8 tiếng (2026-12-10, CEO: «đổi sang ngôn ngữ khác lại mất product và news»).
// MỘT khuôn trang + bảng chữ T[lang]: thêm/sửa câu → sửa ở đây cho mọi tiếng, không sửa từng file <mã>.cjs.
// Thiếu một khoá ở tiếng nào → build dừng (check() bên dưới), không để lọt chữ trống lên web.
// NEWS: bài viết do admin đăng bằng tiếng Nhật → trang tin của mỗi tiếng liệt kê cùng các bài, tiêu đề giữ tiếng Nhật (lang="ja"), mở ra bài tiếng Nhật.
module.exports = (H) => {
  const { page, pageHead, pill, circ, NEWS_LIST } = H;
  const APPS = [
    { id: 'portal', icon: 'icon-portal.png', lap: 'desk-portal.jpg', ph: 'shot-portal.jpg', url: 'https://portal.biglight.jp/', ios: 'https://apps.apple.com/jp/app/biglight/id6804992207', gp: 'https://play.google.com/store/apps/details?id=jp.biglight.app', name: 'BIGLIGHT Portal', en: 'Portal' },
    { id: 'academy', icon: 'icon-academy.png', lap: 'desk-academy.jpg', ph: 'shot-academy.jpg', url: 'https://academy.biglight.jp/', ios: 'https://apps.apple.com/jp/app/id6816712170', gp: 'https://play.google.com/store/apps/details?id=jp.biglight.academy', name: 'BIGLIGHT Academy', en: 'Academy' },
    { id: 'job', icon: 'icon-job.png', lap: 'desk-job2.jpg', ph: 'shot-job2.jpg', url: 'https://job.biglight.jp/', ios: 'https://apps.apple.com/jp/app/biglight-job/id6814082285', gp: 'https://play.google.com/store/apps/details?id=jp.biglight.job', name: 'BIGLIGHT JOB', en: 'Job' },
  ];
  // app: [mô tả, dành cho ai, chữ nút] theo thứ tự Portal, Academy, JOB
  const T = {
    en: {
      pT: 'Apps: Portal, Academy and JOB | BIGLIGHT Co., Ltd.', pD: 'BIGLIGHT apps for companies, foreign workers and job seekers: Portal, Academy and JOB, on the App Store and Google Play.',
      pH: 'Apps', lead: 'Three apps for hiring,<br>learning and settling in.', lead2: 'Support work for companies, exam preparation for foreign workers and job hunting for job seekers. We offer an app for each, on the App Store and Google Play.',
      app: [
        ['Companies and foreign workers share one screen for residence status, documents, messages, regular interviews and year-end tax adjustment. It tracks document deadlines, lets you message your contact person and scans residence cards.', 'For companies and foreign workers', 'Open Portal'],
        ['An app to prepare for the Specified Skilled Worker exams. Study questions by field, vocabulary, grammar and mock exams in Vietnamese, Indonesian, Myanmar and Nepali, with furigana, in your spare time.', 'For foreign workers', 'Open Academy'],
        ['A job site specialised in Specified Skilled Worker. Search jobs across Japan in manufacturing, construction, food service and more, write a multilingual CV, practise interviews, apply for a visa and get support after you start. Companies can post jobs and manage applications.', 'For job seekers and hiring companies', 'Open JOB'],
      ],
      icon: 'app icon', pc: 'computer screen', sp: 'smartphone screen',
      nT: 'News and HR Magazine | BIGLIGHT Co., Ltd.', nD: 'News from BIGLIGHT and useful articles on hiring foreign workers (articles in Japanese).',
      nH: 'News and HR Magazine', nNote: 'Articles are written in Japanese.', all: 'All', notice: 'News', pin: 'Pinned',
      free: 'Free consultation',
    },
    vi: {
      pT: 'Ứng dụng: Portal, Academy và JOB | BIGLIGHT Co., Ltd.', pD: 'Các ứng dụng của BIGLIGHT cho doanh nghiệp, người lao động nước ngoài và người tìm việc: Portal, Academy và JOB, có trên App Store và Google Play.',
      pH: 'Ứng dụng', lead: 'Ba ứng dụng cho tuyển dụng,<br>học tập và ổn định công việc.', lead2: 'Công việc hỗ trợ của doanh nghiệp, ôn thi của người lao động nước ngoài và tìm việc của người tìm việc. Mỗi việc đều có một ứng dụng riêng, tải trên App Store và Google Play.',
      app: [
        ['Doanh nghiệp và người lao động dùng chung một màn hình cho tư cách lưu trú, hồ sơ nộp, liên lạc, phỏng vấn định kỳ và quyết toán thuế cuối năm. Quản lý hạn nộp hồ sơ, nhắn tin với người phụ trách và quét thẻ cư trú.', 'Dành cho doanh nghiệp và người lao động nước ngoài', 'Mở Portal'],
        ['Ứng dụng ôn thi Kỹ năng đặc định. Học câu hỏi theo ngành, từ vựng, ngữ pháp và thi thử bằng tiếng Việt, tiếng Indonesia, tiếng Myanmar và tiếng Nepal, có phiên âm furigana, học lúc rảnh.', 'Dành cho người lao động nước ngoài', 'Mở Academy'],
        ['Trang việc làm chuyên về Kỹ năng đặc định. Tìm việc trên toàn Nhật Bản trong sản xuất, xây dựng, nhà hàng…, làm sơ yếu lý lịch nhiều ngôn ngữ, luyện phỏng vấn, xin visa và được hỗ trợ sau khi vào làm. Doanh nghiệp đăng tin và quản lý hồ sơ ứng tuyển.', 'Dành cho người tìm việc và doanh nghiệp tuyển dụng', 'Mở JOB'],
      ],
      icon: 'biểu tượng ứng dụng', pc: 'màn hình máy tính', sp: 'màn hình điện thoại',
      nT: 'Tin tức và HR Magazine | BIGLIGHT Co., Ltd.', nD: 'Tin tức từ BIGLIGHT và bài viết hữu ích về tuyển dụng lao động nước ngoài (bài viết bằng tiếng Nhật).',
      nH: 'Tin tức và HR Magazine', nNote: 'Các bài viết được viết bằng tiếng Nhật.', all: 'Tất cả', notice: 'Thông báo', pin: 'Ghim',
      free: 'Tư vấn miễn phí',
    },
    id: {
      pT: 'Aplikasi: Portal, Academy dan JOB | BIGLIGHT Co., Ltd.', pD: 'Aplikasi BIGLIGHT untuk perusahaan, pekerja asing dan pencari kerja: Portal, Academy dan JOB, di App Store dan Google Play.',
      pH: 'Aplikasi', lead: 'Tiga aplikasi untuk rekrutmen,<br>belajar dan bekerja dengan tenang.', lead2: 'Pekerjaan dukungan perusahaan, persiapan ujian pekerja asing dan pencarian kerja. Untuk masing-masing tersedia aplikasi di App Store dan Google Play.',
      app: [
        ['Perusahaan dan pekerja memakai satu layar yang sama untuk status izin tinggal, dokumen, pesan, wawancara berkala dan penyesuaian pajak akhir tahun. Mengelola tenggat dokumen, berkirim pesan dengan penanggung jawab dan memindai kartu izin tinggal.', 'Untuk perusahaan dan pekerja asing', 'Buka Portal'],
        ['Aplikasi persiapan ujian Pekerja Berketerampilan Spesifik. Belajar soal per bidang, kosakata, tata bahasa dan ujian simulasi dalam bahasa Vietnam, Indonesia, Myanmar dan Nepal, dengan furigana, di waktu luang.', 'Untuk pekerja asing', 'Buka Academy'],
        ['Situs lowongan khusus Pekerja Berketerampilan Spesifik. Cari lowongan di seluruh Jepang di bidang manufaktur, konstruksi, restoran dan lainnya, buat CV multibahasa, latihan wawancara, ajukan visa dan dapatkan dukungan setelah mulai bekerja. Perusahaan dapat memasang lowongan dan mengelola lamaran.', 'Untuk pencari kerja dan perusahaan perekrut', 'Buka JOB'],
      ],
      icon: 'ikon aplikasi', pc: 'layar komputer', sp: 'layar ponsel',
      nT: 'Berita dan HR Magazine | BIGLIGHT Co., Ltd.', nD: 'Berita dari BIGLIGHT dan artikel bermanfaat tentang perekrutan pekerja asing (artikel dalam bahasa Jepang).',
      nH: 'Berita dan HR Magazine', nNote: 'Artikel ditulis dalam bahasa Jepang.', all: 'Semua', notice: 'Pengumuman', pin: 'Disematkan',
      free: 'Konsultasi gratis',
    },
    my: {
      pT: 'အက်ပ်များ- Portal၊ Academy နှင့် JOB | BIGLIGHT Co., Ltd.', pD: 'ကုမ္ပဏီများ၊ နိုင်ငံခြားအလုပ်သမားများနှင့် အလုပ်ရှာသူများအတွက် BIGLIGHT အက်ပ်များ- Portal၊ Academy နှင့် JOB ကို App Store နှင့် Google Play တွင် ရနိုင်ပါသည်။',
      pH: 'အက်ပ်များ', lead: 'အလုပ်ခန့်ခြင်း၊ လေ့လာခြင်းနှင့်<br>အခြေကျစေရန် အက်ပ် ၃ ခု။', lead2: 'ကုမ္ပဏီများ၏ ပံ့ပိုးမှုလုပ်ငန်း၊ နိုင်ငံခြားအလုပ်သမားများ၏ စာမေးပွဲပြင်ဆင်မှုနှင့် အလုပ်ရှာဖွေမှု။ တစ်ခုချင်းစီအတွက် အက်ပ်ကို App Store နှင့် Google Play တွင် ရနိုင်ပါသည်။',
      app: [
        ['နေထိုင်ခွင့်အဆင့်အတန်း၊ တင်ပြရမည့်စာရွက်စာတမ်း၊ ဆက်သွယ်မှု၊ ပုံမှန်တွေ့ဆုံမေးမြန်းခြင်းနှင့် နှစ်ကုန်အခွန်ညှိခြင်းတို့ကို ကုမ္ပဏီနှင့် အလုပ်သမား မျက်နှာပြင်တစ်ခုတည်းတွင် စီမံနိုင်သည်။ စာရွက်စာတမ်းသက်တမ်း စီမံခြင်း၊ တာဝန်ခံနှင့် မက်ဆေ့ချ်ပို့ခြင်းနှင့် နေထိုင်ခွင့်ကတ် စကင်ဖတ်ခြင်းကို ပံ့ပိုးသည်။', 'ကုမ္ပဏီများနှင့် နိုင်ငံခြားအလုပ်သမားများအတွက်', 'Portal ဖွင့်ရန်'],
        ['သတ်မှတ်ကျွမ်းကျင်မှု စာမေးပွဲအတွက် ပြင်ဆင်ရန် အက်ပ်။ နယ်ပယ်အလိုက် မေးခွန်း၊ ဝေါဟာရ၊ သဒ္ဒါနှင့် စမ်းသပ်စာမေးပွဲကို ဗီယက်နမ်၊ အင်ဒိုနီးရှား၊ မြန်မာနှင့် နီပေါဘာသာဖြင့် furigana ပါဝင်စွာ အားလပ်ချိန်တွင် လေ့လာနိုင်သည်။', 'နိုင်ငံခြားအလုပ်သမားများအတွက်', 'Academy ဖွင့်ရန်'],
        ['သတ်မှတ်ကျွမ်းကျင်မှုအတွက် အထူးပြု အလုပ်ရှာဖွေရေးဆိုက်။ ကုန်ထုတ်လုပ်ငန်း၊ ဆောက်လုပ်ရေး၊ စားသောက်ဆိုင် စသည့် ဂျပန်တစ်နိုင်ငံလုံးရှိ အလုပ်များ ရှာဖွေခြင်းမှ ဘာသာစကားစုံ ကိုယ်ရေးရာဇဝင်ရေးခြင်း၊ အင်တာဗျူးလေ့ကျင့်ခြင်း၊ ဗီဇာလျှောက်ခြင်းနှင့် အလုပ်ဝင်ပြီးနောက် ပံ့ပိုးမှုအထိ။ ကုမ္ပဏီများသည် အလုပ်ခေါ်စာတင်ခြင်းနှင့် လျှောက်လွှာစီမံခြင်း ပြုလုပ်နိုင်သည်။', 'အလုပ်ရှာသူများနှင့် ဝန်ထမ်းခေါ်ယူသော ကုမ္ပဏီများအတွက်', 'JOB ဖွင့်ရန်'],
      ],
      icon: 'အက်ပ်အိုင်ကွန်', pc: 'ကွန်ပျူတာ မျက်နှာပြင်', sp: 'စမတ်ဖုန်း မျက်နှာပြင်',
      nT: 'သတင်းနှင့် HR Magazine | BIGLIGHT Co., Ltd.', nD: 'BIGLIGHT ၏ သတင်းများနှင့် နိုင်ငံခြားအလုပ်သမား ခေါ်ယူရေးဆိုင်ရာ အသုံးဝင်ဆောင်းပါးများ (ဂျပန်ဘာသာ)။',
      nH: 'သတင်းနှင့် HR Magazine', nNote: 'ဆောင်းပါးများကို ဂျပန်ဘာသာဖြင့် ရေးသားထားပါသည်။', all: 'အားလုံး', notice: 'သတင်း', pin: 'ပင်ထိုးထားသည်',
      free: 'အခမဲ့ တိုင်ပင်ဆွေးနွေးခြင်း',
    },
    bn: {
      pT: 'অ্যাপ: Portal, Academy ও JOB | BIGLIGHT Co., Ltd.', pD: 'কোম্পানি, বিদেশি কর্মী ও চাকরিপ্রার্থীদের জন্য BIGLIGHT-এর অ্যাপ: Portal, Academy ও JOB, App Store ও Google Play-তে।',
      pH: 'অ্যাপ', lead: 'নিয়োগ, শেখা ও কাজে স্থিতির জন্য<br>৩টি অ্যাপ।', lead2: 'কোম্পানির সহায়তা কাজ, বিদেশি কর্মীদের পরীক্ষার প্রস্তুতি এবং চাকরিপ্রার্থীদের চাকরি খোঁজা। প্রতিটির জন্য অ্যাপ App Store ও Google Play-তে পাওয়া যায়।',
      app: [
        ['বসবাসের স্ট্যাটাস, জমা দেওয়ার নথি, যোগাযোগ, নিয়মিত সাক্ষাৎকার ও বছর শেষের কর সমন্বয় — কোম্পানি ও কর্মী একই স্ক্রিনে। নথির সময়সীমা ব্যবস্থাপনা, দায়িত্বপ্রাপ্ত ব্যক্তির সঙ্গে বার্তা এবং রেসিডেন্স কার্ড স্ক্যান করার সুবিধা।', 'কোম্পানি ও বিদেশি কর্মীদের জন্য', 'Portal খুলুন'],
        ['স্পেসিফায়েড স্কিলড ওয়ার্কার পরীক্ষার প্রস্তুতির অ্যাপ। ক্ষেত্রভিত্তিক প্রশ্ন, শব্দভান্ডার, ব্যাকরণ ও মক পরীক্ষা ভিয়েতনামি, ইন্দোনেশীয়, মিয়ানমার ও নেপালি ভাষায়, ফুরিগানা সহ, অবসর সময়ে শিখুন।', 'বিদেশি কর্মীদের জন্য', 'Academy খুলুন'],
        ['স্পেসিফায়েড স্কিলড ওয়ার্কারের জন্য বিশেষায়িত চাকরির সাইট। উৎপাদন, নির্মাণ, খাদ্য পরিষেবা ইত্যাদিতে সারা জাপানের চাকরি খোঁজা থেকে বহুভাষিক জীবনবৃত্তান্ত তৈরি, সাক্ষাৎকারের অনুশীলন, ভিসা আবেদন ও যোগদানের পর সহায়তা পর্যন্ত। কোম্পানি চাকরির বিজ্ঞাপন দিতে ও আবেদন পরিচালনা করতে পারে।', 'চাকরিপ্রার্থী ও নিয়োগকারী কোম্পানির জন্য', 'JOB খুলুন'],
      ],
      icon: 'অ্যাপ আইকন', pc: 'কম্পিউটারের স্ক্রিন', sp: 'স্মার্টফোনের স্ক্রিন',
      nT: 'সংবাদ ও HR Magazine | BIGLIGHT Co., Ltd.', nD: 'BIGLIGHT-এর সংবাদ এবং বিদেশি কর্মী নিয়োগ বিষয়ে উপকারী নিবন্ধ (জাপানি ভাষায়)।',
      nH: 'সংবাদ ও HR Magazine', nNote: 'নিবন্ধগুলো জাপানি ভাষায় লেখা।', all: 'সব', notice: 'বিজ্ঞপ্তি', pin: 'পিন করা',
      free: 'বিনামূল্যে পরামর্শ',
    },
    si: {
      pT: 'යෙදුම්: Portal, Academy සහ JOB | BIGLIGHT Co., Ltd.', pD: 'සමාගම්, විදේශීය සේවකයින් සහ රැකියා සොයන්නන් සඳහා BIGLIGHT යෙදුම්: Portal, Academy සහ JOB, App Store සහ Google Play හි.',
      pH: 'යෙදුම්', lead: 'බඳවා ගැනීම, ඉගෙනීම සහ<br>ස්ථාවර වීම සඳහා යෙදුම් 3ක්.', lead2: 'සමාගම්වල සහාය කටයුතු, විදේශීය සේවකයින්ගේ විභාග සූදානම සහ රැකියා සෙවීම. එක් එක් කටයුත්ත සඳහා යෙදුම App Store සහ Google Play හි ලබා ගත හැක.',
      app: [
        ['වීසා තත්ත්වය, ඉදිරිපත් කළ යුතු ලේඛන, සන්නිවේදනය, නිතිපතා සම්මුඛ සාකච්ඡා සහ වසර අවසාන බදු ගැලපීම — සමාගම සහ සේවකයා එකම තිරයක. ලේඛනවල කල් ඉකුත් දින කළමනාකරණය, භාරකරු සමඟ පණිවිඩ සහ පදිංචි කාඩ්පත ස්කෑන් කිරීම.', 'සමාගම් සහ විදේශීය සේවකයින් සඳහා', 'Portal විවෘත කරන්න'],
        ['විශේෂිත කුසලතා සේවක විභාග සඳහා සූදානම් වීමේ යෙදුම. ක්ෂේත්‍ර අනුව ප්‍රශ්න, වචන, ව්‍යාකරණ සහ ආදර්ශ විභාග වියට්නාම, ඉන්දුනීසියානු, මියන්මාර් සහ නේපාල භාෂාවලින්, furigana සමඟ, විවේක කාලයේ ඉගෙන ගන්න.', 'විදේශීය සේවකයින් සඳහා', 'Academy විවෘත කරන්න'],
        ['විශේෂිත කුසලතා සේවකයින් සඳහා විශේෂිත රැකියා වෙබ් අඩවිය. නිෂ්පාදන, ඉදිකිරීම්, ආහාර සේවා ආදී ජපානය පුරා රැකියා සෙවීමේ සිට බහුභාෂා ජීව දත්ත සකස් කිරීම, සම්මුඛ පුහුණුව, වීසා අයදුම් කිරීම සහ රැකියාවට පසු සහාය දක්වා. සමාගම්වලට රැකියා පළ කිරීමට සහ අයදුම්පත් කළමනාකරණය කිරීමට හැක.', 'රැකියා සොයන්නන් සහ බඳවා ගන්නා සමාගම් සඳහා', 'JOB විවෘත කරන්න'],
      ],
      icon: 'යෙදුම් නිරූපකය', pc: 'පරිගණක තිරය', sp: 'ස්මාර්ට්ෆෝන් තිරය',
      nT: 'පුවත් සහ HR Magazine | BIGLIGHT Co., Ltd.', nD: 'BIGLIGHT පුවත් සහ විදේශීය සේවකයින් බඳවා ගැනීම පිළිබඳ ප්‍රයෝජනවත් ලිපි (ජපන් භාෂාවෙන්).',
      nH: 'පුවත් සහ HR Magazine', nNote: 'ලිපි ජපන් භාෂාවෙන් ලියා ඇත.', all: 'සියල්ල', notice: 'නිවේදන', pin: 'අමුණා ඇත',
      free: 'නොමිලේ උපදේශනය',
    },
    ne: {
      pT: 'एपहरू: Portal, Academy र JOB | BIGLIGHT Co., Ltd.', pD: 'कम्पनी, विदेशी कामदार र रोजगारी खोज्नेहरूका लागि BIGLIGHT का एपहरू: Portal, Academy र JOB, App Store र Google Play मा।',
      pH: 'एपहरू', lead: 'भर्ना, सिकाइ र काममा स्थिरताका लागि<br>३ वटा एप।', lead2: 'कम्पनीको सहयोग काम, विदेशी कामदारको परीक्षा तयारी र रोजगारी खोजी। प्रत्येकका लागि एप App Store र Google Play मा उपलब्ध छ।',
      app: [
        ['बसोबास स्थिति, पेश गर्नुपर्ने कागजात, सम्पर्क, नियमित अन्तर्वार्ता र वर्षान्त कर समायोजन — कम्पनी र कामदार एउटै स्क्रिनमा। कागजातको म्याद व्यवस्थापन, जिम्मेवार व्यक्तिसँग सन्देश र निवास कार्ड स्क्यान गर्ने सुविधा।', 'कम्पनी र विदेशी कामदारका लागि', 'Portal खोल्नुहोस्'],
        ['निर्दिष्ट सीप कामदार परीक्षाको तयारी गर्ने एप। क्षेत्रअनुसार प्रश्न, शब्दावली, व्याकरण र नमुना परीक्षा भियतनामी, इन्डोनेसियाली, म्यान्मार र नेपाली भाषामा, फुरिगाना सहित, फुर्सदको समयमा सिक्नुहोस्।', 'विदेशी कामदारका लागि', 'Academy खोल्नुहोस्'],
        ['निर्दिष्ट सीप कामदारका लागि विशेष रोजगारी साइट। उत्पादन, निर्माण, खाद्य सेवा आदिमा जापानभरका रोजगारी खोज्नेदेखि बहुभाषी बायोडाटा बनाउने, अन्तर्वार्ता अभ्यास, भिसा आवेदन र काम सुरु गरेपछिको सहयोगसम्म। कम्पनीले रोजगारी सूचना राख्न र आवेदन व्यवस्थापन गर्न सक्छन्।', 'रोजगारी खोज्ने र भर्ना गर्ने कम्पनीका लागि', 'JOB खोल्नुहोस्'],
      ],
      icon: 'एप आइकन', pc: 'कम्प्युटर स्क्रिन', sp: 'स्मार्टफोन स्क्रिन',
      nT: 'समाचार र HR Magazine | BIGLIGHT Co., Ltd.', nD: 'BIGLIGHT का समाचार र विदेशी कामदार भर्नासम्बन्धी उपयोगी लेखहरू (जापानी भाषामा)।',
      nH: 'समाचार र HR Magazine', nNote: 'लेखहरू जापानी भाषामा लेखिएका छन्।', all: 'सबै', notice: 'सूचना', pin: 'पिन गरिएको',
      free: 'निःशुल्क परामर्श',
    },
    km: {
      pT: 'កម្មវិធី៖ Portal, Academy និង JOB | BIGLIGHT Co., Ltd.', pD: 'កម្មវិធីរបស់ BIGLIGHT សម្រាប់ក្រុមហ៊ុន កម្មករបរទេស និងអ្នកស្វែងរកការងារ៖ Portal, Academy និង JOB នៅលើ App Store និង Google Play។',
      pH: 'កម្មវិធី', lead: 'កម្មវិធី ៣ សម្រាប់ការជ្រើសរើស<br>ការរៀន និងការធ្វើការប្រកបដោយស្ថិរភាព។', lead2: 'ការងារគាំទ្ររបស់ក្រុមហ៊ុន ការត្រៀមប្រឡងរបស់កម្មករបរទេស និងការស្វែងរកការងារ។ សម្រាប់នីមួយៗ មានកម្មវិធីនៅលើ App Store និង Google Play។',
      app: [
        ['ស្ថានភាពស្នាក់នៅ ឯកសារត្រូវដាក់ ការទំនាក់ទំនង ការសម្ភាសទៀងទាត់ និងការកែតម្រូវពន្ធចុងឆ្នាំ — ក្រុមហ៊ុន និងកម្មករប្រើអេក្រង់តែមួយ។ គ្រប់គ្រងកាលកំណត់ឯកសារ ផ្ញើសារជាមួយអ្នកទទួលបន្ទុក និងស្កេនកាតស្នាក់នៅ។', 'សម្រាប់ក្រុមហ៊ុន និងកម្មករបរទេស', 'បើក Portal'],
        ['កម្មវិធីត្រៀមប្រឡងកម្មករជំនាញជាក់លាក់។ រៀនសំណួរតាមវិស័យ វាក្យសព្ទ វេយ្យាករណ៍ និងការប្រឡងសាកល្បងជាភាសាវៀតណាម ឥណ្ឌូណេស៊ី មីយ៉ាន់ម៉ា និងនេប៉ាល់ មាន furigana ក្នុងពេលទំនេរ។', 'សម្រាប់កម្មករបរទេស', 'បើក Academy'],
        ['គេហទំព័រការងារជំនាញសម្រាប់កម្មករជំនាញជាក់លាក់។ ពីការស្វែងរកការងារទូទាំងប្រទេសជប៉ុនក្នុងវិស័យផលិតកម្ម សំណង់ សេវាអាហារ… ដល់ការធ្វើប្រវត្តិរូបច្រើនភាសា ការហ្វឹកហាត់សម្ភាសន៍ ការដាក់ពាក្យទិដ្ឋាការ និងការគាំទ្របន្ទាប់ពីចូលធ្វើការ។ ក្រុមហ៊ុនអាចប្រកាសការងារ និងគ្រប់គ្រងពាក្យស្នើសុំ។', 'សម្រាប់អ្នកស្វែងរកការងារ និងក្រុមហ៊ុនជ្រើសរើសបុគ្គលិក', 'បើក JOB'],
      ],
      icon: 'រូបតំណាងកម្មវិធី', pc: 'អេក្រង់កុំព្យូទ័រ', sp: 'អេក្រង់ស្មាតហ្វូន',
      nT: 'ព័ត៌មាន និង HR Magazine | BIGLIGHT Co., Ltd.', nD: 'ព័ត៌មានពី BIGLIGHT និងអត្ថបទមានប្រយោជន៍អំពីការជ្រើសរើសកម្មករបរទេស (ជាភាសាជប៉ុន)។',
      nH: 'ព័ត៌មាន និង HR Magazine', nNote: 'អត្ថបទត្រូវបានសរសេរជាភាសាជប៉ុន។', all: 'ទាំងអស់', notice: 'សេចក្តីជូនដំណឹង', pin: 'បានខ្ទាស់',
      free: 'ពិគ្រោះយោបល់ឥតគិតថ្លៃ',
    },
  };
  const KEYS = Object.keys(T.en);
  (function check() {
    for (const [l, t] of Object.entries(T)) {
      for (const k of KEYS) if (t[k] === undefined || t[k] === '') throw new Error(`i18n/extra.cjs: thiếu "${k}" ở tiếng ${l}`);
      if (t.app.length !== APPS.length || t.app.some((a) => a.length !== 3 || a.some((x) => !x))) throw new Error(`i18n/extra.cjs: app chưa đủ ở tiếng ${l}`);
    }
  })();
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const out = {};
  for (const [l, t] of Object.entries(T)) {
    const B = `/${l}/`;
    const sub = (require('./langs.cjs').LANGS[l].navSub || ['About us', 'Our services', 'Careers'])[1];
    const cbox = `
<section class="cbox-wrap"><div class="wrap">
  <div class="cbox2">
    <a class="cbox" href="${B}contact/index.html">
      <div><div class="en">Contact</div><div class="ja-lb">${t.free}</div></div>
      <span class="circ">→</span>
    </a>
    <a class="cbox" href="${B}service/index.html">
      <div><div class="en">Service</div><div class="ja-lb">${sub}</div></div>
      <span class="circ">→</span>
    </a>
  </div>
</div></section>`;
    const apps = APPS.map((a, i) => { const [ds, aud, btn] = t.app[i]; return `
<section class="svc" id="${a.id}"><div class="wrap">
  <div class="num">PRODUCT-0${i + 1}</div>
  <div class="g">
    <div><div class="ic"><img src="/img/${a.icon}" alt="${a.name} ${esc(t.icon)}"><h2>${a.name}<small>${a.en}</small></h2></div>
      <p class="ds">${ds}</p>
      <div class="acts"><div>${aud}${pill(btn, a.url)}</div></div><div class="badges pb"><a href="${a.ios}"><img src="/img/badge-appstore.svg" alt="App Store"></a><a href="${a.gp}"><img class="gp" src="/img/badge-googleplay.webp" alt="Google Play"></a></div></div>
    <div class="store" style="justify-content:flex-start;gap:40px;flex-wrap:wrap"><div class="devwrap"><div class="dev"><div class="lap"><div class="scr"><img src="/img/${a.lap}" alt="${a.name} ${esc(t.pc)}"></div><div class="base"></div></div><div class="iph"><img src="/img/${a.ph}" alt="${a.name} ${esc(t.sp)}"></div></div></div></div>
  </div>
</div></section>`; }).join('');
    out[`${l}/product/index.html`] = page({ lang: l, root: '/', title: t.pT, desc: t.pD, body: `
${pageHead('Product', t.pH)}
<section><div class="wrap lead-end">
  <p class="lead28">${t.lead}</p>
  <p class="lead16">${t.lead2}</p>
</div></section>
${apps}
${cbox}
` });
    const cat = (c) => (c === 'お知らせ' ? t.notice : c);
    const items = NEWS_LIST.map(([d, c, title, slug, , pin]) => `<a class="nitem" data-cat="${c}" href="${slug ? '/news/' + slug + '/index.html' : '/news/index.html'}" hreflang="ja"><div><div class="tt" lang="ja">${title}</div><div class="mt">${pin ? `<span class="pin">${t.pin}</span>` : ''}${d}<b>${cat(c)}</b></div></div>${circ()}</a>`).join('');
    out[`${l}/news/index.html`] = page({ lang: l, root: '/', title: t.nT, desc: t.nD, body: `
<section class="ph"><div class="wrap news-side">
  <div><div class="phh"><span class="en" aria-hidden="true">News</span><h1 class="ja-lb">${t.nH}</h1></div><div class="dots"><i></i><i></i><i></i><i></i></div>
    <p style="margin-top:22px;font-size:13px;line-height:1.8;color:var(--grey)">${t.nNote}</p>
    <div class="filters" id="nf"><a class="on" href="#" data-f="">${t.all}</a><a href="#oshirase" data-f="お知らせ">${t.notice}</a><a href="#magazine" data-f="HR Magazine">HR Magazine</a></div></div>
  <div><div class="nlist">${items}</div></div>
</div></section>
${cbox}
` });
  }
  return out;
};
