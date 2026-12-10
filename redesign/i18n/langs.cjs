// Đa ngôn ngữ biglight.jp (2026-12-05, phương án A):
//   ja  = web chính (giữ nguyên ở gốc /)
//   en vi id my bn si ne km = cùng 9 trang như nhau ở /<mã>/ (2026-12-06 CEO: "trang tiếng Nhật thế nào thì tiếng khác như vậy",
//   bỏ trang/mục WORKERS chọn tiếng; /en/workers/ /vi/workers/ cũ → chuyển về /<mã>/ (MOVED)).
//   Mỗi tiếng 1 file i18n/<mã>.cjs (bản dịch en.cjs). Sửa câu tiếng Nhật ở build.cjs → sửa cả 8 file.
// live:false = trang vẫn dựng nhưng noindex, không vào sitemap / hreflang / nút chọn tiếng.
// ck_tx = [trước link, chữ link プライバシーポリシー, sau link]; ck_req/ck_a/ck_m = [tên, mô tả].

const LANGS = {
  ja: { name: '日本語', short: 'JA', live: true, og: 'ja_JP', font: null, stack: null },
  en: {
    name: 'English', short: 'EN', live: true, full: true, og: 'en_US',
    font: 'Noto+Sans:wght@400;500;700', stack: '"Noto Sans",Roboto',
    skip: 'Skip to content', menuOpen: 'MENU (open menu)', menuClose: 'MENU (close menu)',
    call: 'Call us', hours: 'Mon–Fri 9:00–18:00 (Japan time)', contact: 'Contact',
    mapNote: 'Showing the map may use cookies from Google.', mapShow: 'Show map', mapOpen: 'Open in Google Maps →',
    privacy: 'Privacy Policy', jaOnly: '(Japanese)', terms: 'Terms of Use', cookie: 'Cookie settings',
    ck_tx: ['We use cookies to improve our services, analyze site traffic and measure advertising. See our ', 'Privacy Policy', ' (Japanese) for details.'],
    ck_ok: 'Accept all', ck_no: 'Reject', ck_set: 'Settings',
    ck_req: ['Essential cookies', 'Required for the site to work: showing pages, sending forms and preventing fraudulent submissions.'],
    ck_a: ['Analytics cookies', 'Count article views and visits to the contact form so we can improve the site.'],
    ck_m: ['Advertising and marketing cookies', 'Used to show external services such as Google Maps and to measure advertising.'],
    ck_save: 'Save my choices', ck_aria: 'Cookie settings',
    err_req: 'Please fill in this field', err_mail: 'Please enter a valid email address',
    sending: 'Sending…', fail: 'Sending failed. Please contact us by WhatsApp or phone (+81-52-908-7944).',
    totop: 'Back to top', open: 'Open', close: 'Close', langLabel: 'Language', ts: 'en',
  },
  vi: {
    name: 'Tiếng Việt', short: 'VI', live: true, full: true, og: 'vi_VN',
    navSub: ['Về chúng tôi', 'Dịch vụ', 'Tuyển dụng', 'Ứng dụng', 'Tin tức'],
    font: 'Noto+Sans:wght@400;500;700', stack: '"Noto Sans",Roboto',
    skip: 'Bỏ qua, đến nội dung chính', menuOpen: 'MENU (mở menu)', menuClose: 'MENU (đóng menu)',
    call: 'Gọi điện', hours: 'Thứ Hai–Thứ Sáu 9:00–18:00 (giờ Nhật)', contact: 'Liên hệ',
    mapNote: 'Khi hiển thị bản đồ, Google có thể sử dụng cookie.', mapShow: 'Hiển thị bản đồ', mapOpen: 'Mở trong Google Maps →',
    privacy: 'Chính sách bảo mật', jaOnly: '(tiếng Nhật)', terms: 'Điều khoản sử dụng', cookie: 'Cài đặt cookie',
    ck_tx: ['Trang web này sử dụng cookie để cải thiện dịch vụ, phân tích lượt truy cập và đo hiệu quả quảng cáo. Xem chi tiết tại ', 'Chính sách bảo mật', ' (tiếng Nhật).'],
    ck_ok: 'Đồng ý tất cả', ck_no: 'Từ chối', ck_set: 'Tùy chỉnh',
    ck_req: ['Cookie cần thiết', 'Cần để trang web hoạt động: hiển thị trang, gửi biểu mẫu, chống gửi giả mạo.'],
    ck_a: ['Cookie phân tích truy cập', 'Thống kê lượt đọc bài và lượt vào trang liên hệ để cải thiện trang web.'],
    ck_m: ['Cookie quảng cáo, tiếp thị', 'Dùng để hiển thị dịch vụ bên ngoài như Google Maps và đo hiệu quả quảng cáo.'],
    ck_save: 'Lưu lựa chọn', ck_aria: 'Cài đặt cookie',
    err_req: 'Vui lòng nhập mục này', err_mail: 'Vui lòng nhập đúng địa chỉ email',
    sending: 'Đang gửi…', fail: 'Gửi không thành công. Vui lòng liên hệ qua WhatsApp hoặc điện thoại (052-908-7944).',
    totop: 'Lên đầu trang', open: 'Mở', close: 'Đóng', langLabel: 'Ngôn ngữ', ts: 'vi',
  },
  id: {
    name: 'Bahasa Indonesia', short: 'ID', live: true, full: true, og: 'id_ID',
    navSub: ['Tentang kami', 'Layanan kami', 'Karier', 'Aplikasi', 'Berita'],
    font: 'Noto+Sans:wght@400;500;700', stack: '"Noto Sans",Roboto',
    skip: 'Langsung ke konten', menuOpen: 'MENU (buka menu)', menuClose: 'MENU (tutup menu)',
    call: 'Telepon', hours: 'Senin–Jumat 09.00–18.00 (waktu Jepang)', contact: 'Hubungi kami',
    mapNote: 'Menampilkan peta dapat menggunakan cookie dari Google.', mapShow: 'Tampilkan peta', mapOpen: 'Buka di Google Maps →',
    privacy: 'Kebijakan Privasi', jaOnly: '(bahasa Jepang)', terms: 'Ketentuan Penggunaan', cookie: 'Pengaturan cookie',
    ck_tx: ['Situs ini menggunakan cookie untuk meningkatkan layanan, menganalisis kunjungan, dan mengukur efektivitas iklan. Lihat ', 'Kebijakan Privasi', ' (bahasa Jepang) untuk detailnya.'],
    ck_ok: 'Setujui semua', ck_no: 'Tolak', ck_set: 'Atur',
    ck_req: ['Cookie wajib', 'Diperlukan agar situs berfungsi: menampilkan halaman, mengirim formulir, dan mencegah pengiriman palsu.'],
    ck_a: ['Cookie analitik', 'Menghitung kunjungan artikel dan formulir kontak untuk memperbaiki situs.'],
    ck_m: ['Cookie iklan dan pemasaran', 'Untuk menampilkan layanan luar seperti Google Maps dan mengukur efektivitas iklan.'],
    ck_save: 'Simpan pilihan', ck_aria: 'Pengaturan cookie',
    err_req: 'Wajib diisi', err_mail: 'Masukkan alamat email yang benar',
    sending: 'Mengirim…', fail: 'Gagal mengirim. Mohon hubungi kami lewat WhatsApp atau telepon (052-908-7944).',
    totop: 'Kembali ke atas', open: 'Buka', close: 'Tutup', langLabel: 'Bahasa', ts: 'id',
  },
  my: {
    name: 'မြန်မာ', short: 'MY', live: true, full: true, og: 'my_MM', script: true,
    navSub: ['ကျွန်ုပ်တို့အကြောင်း', 'ဝန်ဆောင်မှုများ', 'အလုပ်ခေါ်ယူခြင်း', 'အက်ပ်များ', 'သတင်း'],
    font: 'Noto+Sans+Myanmar:wght@400;500;700', stack: '"Noto Sans Myanmar","Noto Sans",Roboto',
    skip: 'အဓိကအကြောင်းအရာသို့ သွားရန်', menuOpen: 'MENU (မီနူးဖွင့်ရန်)', menuClose: 'MENU (မီနူးပိတ်ရန်)',
    call: 'ဖုန်းခေါ်ရန်', hours: 'တနင်္လာ–သောကြာ 9:00–18:00 (ဂျပန်စံတော်ချိန်)', contact: 'ဆက်သွယ်ရန်',
    mapNote: 'မြေပုံကို ပြသပါက Google ၏ cookie ကို အသုံးပြုနိုင်ပါသည်။', mapShow: 'မြေပုံပြရန်', mapOpen: 'Google Maps တွင် ဖွင့်ရန် →',
    privacy: 'ကိုယ်ရေးအချက်အလက် ကာကွယ်ရေးမူဝါဒ', jaOnly: '(ဂျပန်ဘာသာ)', terms: 'အသုံးပြုမှု စည်းကမ်းချက်များ', cookie: 'Cookie ဆက်တင်',
    ck_tx: ['ဤဝက်ဘ်ဆိုက်သည် ဝန်ဆောင်မှု တိုးတက်စေရန်၊ ဝင်ရောက်ကြည့်ရှုမှုကို ခွဲခြမ်းစိတ်ဖြာရန်နှင့် ကြော်ငြာ၏ အကျိုးသက်ရောက်မှုကို တိုင်းတာရန် cookie ကို အသုံးပြုပါသည်။ အသေးစိတ်ကို ', 'ကိုယ်ရေးအချက်အလက် ကာကွယ်ရေးမူဝါဒ', ' (ဂျပန်ဘာသာ) တွင် ကြည့်ပါ။'],
    ck_ok: 'အားလုံး သဘောတူသည်', ck_no: 'ငြင်းပယ်သည်', ck_set: 'ဆက်တင်',
    ck_req: ['မရှိမဖြစ် cookie', 'စာမျက်နှာပြသခြင်း၊ ဖောင်ပို့ခြင်းနှင့် မသမာသော ပို့ခြင်းကို တားဆီးခြင်းကဲ့သို့ ဝက်ဘ်ဆိုက် အလုပ်လုပ်ရန် လိုအပ်ပါသည်။'],
    ck_a: ['ခွဲခြမ်းစိတ်ဖြာမှု cookie', 'ဆောင်းပါးဖတ်ရှုမှုနှင့် ဆက်သွယ်ရန်ဖောင်သို့ ရောက်ရှိမှုကို ရေတွက်ပြီး ဝက်ဘ်ဆိုက်ကို တိုးတက်စေရန် အသုံးပြုပါသည်။'],
    ck_m: ['ကြော်ငြာနှင့် စျေးကွက်ရှာဖွေရေး cookie', 'Google Maps ကဲ့သို့ ပြင်ပဝန်ဆောင်မှုများ ပြသရန်နှင့် ကြော်ငြာ၏ အကျိုးသက်ရောက်မှုကို တိုင်းတာရန် အသုံးပြုပါသည်။'],
    ck_save: 'ရွေးချယ်ထားသည့်အတိုင်း သိမ်းမည်', ck_aria: 'Cookie ဆက်တင်',
    err_req: 'ဖြည့်သွင်းပေးပါ', err_mail: 'မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပေးပါ',
    sending: 'ပို့နေသည်…', fail: 'ပို့၍ မရပါ။ WhatsApp သို့မဟုတ် ဖုန်း (052-908-7944) ဖြင့် ဆက်သွယ်ပေးပါ။',
    totop: 'အပေါ်ဆုံးသို့', open: 'ဖွင့်ရန်', close: 'ပိတ်ရန်', langLabel: 'ဘာသာစကား', ts: 'auto',
  },
  bn: {
    name: 'বাংলা', short: 'BN', live: true, full: true, og: 'bn_BD', script: true,
    navSub: ['আমাদের সম্পর্কে', 'আমাদের সেবা', 'ক্যারিয়ার', 'অ্যাপ', 'সংবাদ'],
    font: 'Noto+Sans+Bengali:wght@400;500;700', stack: '"Noto Sans Bengali","Noto Sans",Roboto',
    skip: 'মূল বিষয়বস্তুতে যান', menuOpen: 'MENU (মেনু খুলুন)', menuClose: 'MENU (মেনু বন্ধ করুন)',
    call: 'ফোন করুন', hours: 'সোম–শুক্র 9:00–18:00 (জাপানের সময়)', contact: 'যোগাযোগ',
    mapNote: 'মানচিত্র দেখালে Google-এর কুকি ব্যবহৃত হতে পারে।', mapShow: 'মানচিত্র দেখুন', mapOpen: 'Google Maps-এ খুলুন →',
    privacy: 'গোপনীয়তা নীতি', jaOnly: '(জাপানি ভাষায়)', terms: 'ব্যবহারের শর্তাবলি', cookie: 'কুকি সেটিংস',
    ck_tx: ['এই ওয়েবসাইট সেবা উন্নত করা, ভিজিট বিশ্লেষণ এবং বিজ্ঞাপনের কার্যকারিতা মাপার জন্য কুকি ব্যবহার করে। বিস্তারিত জানতে ', 'গোপনীয়তা নীতি', ' (জাপানি ভাষায়) দেখুন।'],
    ck_ok: 'সব গ্রহণ করুন', ck_no: 'প্রত্যাখ্যান করুন', ck_set: 'সেটিংস',
    ck_req: ['প্রয়োজনীয় কুকি', 'পৃষ্ঠা দেখানো, ফর্ম পাঠানো ও জাল পাঠানো ঠেকানোর মতো ওয়েবসাইট চালানোর কাজে প্রয়োজন।'],
    ck_a: ['বিশ্লেষণ কুকি', 'লেখা পড়া ও যোগাযোগ ফর্মে আসা গুনে ওয়েবসাইট উন্নত করতে ব্যবহৃত হয়।'],
    ck_m: ['বিজ্ঞাপন ও মার্কেটিং কুকি', 'Google Maps-এর মতো বাইরের সেবা দেখাতে এবং বিজ্ঞাপনের কার্যকারিতা মাপতে ব্যবহৃত হয়।'],
    ck_save: 'নির্বাচন সংরক্ষণ করুন', ck_aria: 'কুকি সেটিংস',
    err_req: 'অনুগ্রহ করে পূরণ করুন', err_mail: 'সঠিক ইমেইল ঠিকানা লিখুন',
    sending: 'পাঠানো হচ্ছে…', fail: 'পাঠানো যায়নি। অনুগ্রহ করে WhatsApp বা ফোনে (052-908-7944) যোগাযোগ করুন।',
    totop: 'উপরে যান', open: 'খুলুন', close: 'বন্ধ করুন', langLabel: 'ভাষা', ts: 'auto',
  },
  si: {
    name: 'සිංහල', short: 'SI', live: true, full: true, og: 'si_LK', script: true,
    navSub: ['අප ගැන', 'අපගේ සේවා', 'රැකියා අවස්ථා', 'යෙදුම්', 'පුවත්'],
    font: 'Noto+Sans+Sinhala:wght@400;500;700', stack: '"Noto Sans Sinhala","Noto Sans",Roboto',
    skip: 'ප්‍රධාන අන්තර්ගතයට යන්න', menuOpen: 'MENU (මෙනුව විවෘත කරන්න)', menuClose: 'MENU (මෙනුව වසන්න)',
    call: 'දුරකථනයෙන් අමතන්න', hours: 'සඳුදා–සිකුරාදා 9:00–18:00 (ජපාන වේලාව)', contact: 'අප අමතන්න',
    mapNote: 'සිතියම පෙන්වන විට Google හි කුකී භාවිත විය හැක.', mapShow: 'සිතියම පෙන්වන්න', mapOpen: 'Google Maps හි විවෘත කරන්න →',
    privacy: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය', jaOnly: '(ජපන් භාෂාවෙන්)', terms: 'භාවිත කොන්දේසි', cookie: 'කුකී සැකසුම්',
    ck_tx: ['සේවාව වැඩිදියුණු කිරීමට, පිවිසුම් විශ්ලේෂණයට සහ දැන්වීම්වල ඵලදායීතාව මැනීමට මෙම වෙබ් අඩවිය කුකී භාවිත කරයි. වැඩි විස්තර සඳහා ', 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය', ' (ජපන් භාෂාවෙන්) බලන්න.'],
    ck_ok: 'සියල්ලට එකඟ වන්න', ck_no: 'ප්‍රතික්ෂේප කරන්න', ck_set: 'සකසන්න',
    ck_req: ['අත්‍යවශ්‍ය කුකී', 'පිටු පෙන්වීම, පෝරම යැවීම සහ ව්‍යාජ යැවීම් වැළැක්වීම වැනි වෙබ් අඩවියේ ක්‍රියාකාරිත්වයට අවශ්‍ය වේ.'],
    ck_a: ['විශ්ලේෂණ කුකී', 'ලිපි කියවීම් සහ සම්බන්ධතා පෝරමයට පැමිණීම් ගණන් කර වෙබ් අඩවිය වැඩිදියුණු කිරීමට භාවිත කරයි.'],
    ck_m: ['දැන්වීම් සහ අලෙවිකරණ කුකී', 'Google Maps වැනි බාහිර සේවා පෙන්වීමට සහ දැන්වීම්වල ඵලදායීතාව මැනීමට භාවිත කරයි.'],
    ck_save: 'තේරූ ලෙස සුරකින්න', ck_aria: 'කුකී සැකසුම්',
    err_req: 'කරුණාකර පුරවන්න', err_mail: 'නිවැරදි ඊමේල් ලිපිනයක් ඇතුළත් කරන්න',
    sending: 'යවමින්…', fail: 'යැවීමට නොහැකි විය. කරුණාකර WhatsApp හෝ දුරකථනයෙන් (052-908-7944) අමතන්න.',
    totop: 'ඉහළට', open: 'විවෘත කරන්න', close: 'වසන්න', langLabel: 'භාෂාව', ts: 'auto',
  },
  ne: {
    name: 'नेपाली', short: 'NE', live: true, full: true, og: 'ne_NP', script: true,
    navSub: ['हाम्रो बारेमा', 'हाम्रा सेवाहरू', 'रोजगारी', 'एपहरू', 'समाचार'],
    font: 'Noto+Sans+Devanagari:wght@400;500;700', stack: '"Noto Sans Devanagari","Noto Sans",Roboto',
    skip: 'मुख्य सामग्रीमा जानुहोस्', menuOpen: 'MENU (मेनु खोल्नुहोस्)', menuClose: 'MENU (मेनु बन्द गर्नुहोस्)',
    call: 'फोन गर्नुहोस्', hours: 'सोमबार–शुक्रबार 9:00–18:00 (जापानी समय)', contact: 'सम्पर्क',
    mapNote: 'नक्सा देखाउँदा Google को कुकी प्रयोग हुन सक्छ।', mapShow: 'नक्सा देखाउनुहोस्', mapOpen: 'Google Maps मा खोल्नुहोस् →',
    privacy: 'गोपनीयता नीति', jaOnly: '(जापानी भाषामा)', terms: 'प्रयोगका सर्तहरू', cookie: 'कुकी सेटिङ',
    ck_tx: ['यो वेबसाइटले सेवा सुधार गर्न, भ्रमण विश्लेषण गर्न र विज्ञापनको प्रभाव मापन गर्न कुकी प्रयोग गर्छ। थप जानकारीका लागि ', 'गोपनीयता नीति', ' (जापानी भाषामा) हेर्नुहोस्।'],
    ck_ok: 'सबै स्वीकार गर्नुहोस्', ck_no: 'अस्वीकार गर्नुहोस्', ck_set: 'सेटिङ',
    ck_req: ['आवश्यक कुकी', 'पृष्ठ देखाउने, फारम पठाउने र नक्कली पठाइ रोक्ने जस्ता वेबसाइट चलाउने काममा आवश्यक छ।'],
    ck_a: ['विश्लेषण कुकी', 'लेख पढाइ र सम्पर्क फारममा आउने संख्या गनेर वेबसाइट सुधार गर्न प्रयोग हुन्छ।'],
    ck_m: ['विज्ञापन तथा मार्केटिङ कुकी', 'Google Maps जस्ता बाह्य सेवा देखाउन र विज्ञापनको प्रभाव मापन गर्न प्रयोग हुन्छ।'],
    ck_save: 'छानेअनुसार सुरक्षित गर्नुहोस्', ck_aria: 'कुकी सेटिङ',
    err_req: 'कृपया भर्नुहोस्', err_mail: 'सही इमेल ठेगाना लेख्नुहोस्',
    sending: 'पठाउँदै…', fail: 'पठाउन सकिएन। कृपया WhatsApp वा फोन (052-908-7944) मार्फत सम्पर्क गर्नुहोस्।',
    totop: 'माथि जानुहोस्', open: 'खोल्नुहोस्', close: 'बन्द गर्नुहोस्', langLabel: 'भाषा', ts: 'auto',
  },
  km: {
    name: 'ខ្មែរ', short: 'KM', live: true, full: true, og: 'km_KH', script: true,
    navSub: ['អំពីយើង', 'សេវាកម្មរបស់យើង', 'ឱកាសការងារ', 'កម្មវិធី', 'ព័ត៌មាន'],
    font: 'Noto+Sans+Khmer:wght@400;500;700', stack: '"Noto Sans Khmer","Noto Sans",Roboto',
    skip: 'ទៅកាន់ខ្លឹមសារសំខាន់', menuOpen: 'MENU (បើកម៉ឺនុយ)', menuClose: 'MENU (បិទម៉ឺនុយ)',
    call: 'ហៅទូរស័ព្ទ', hours: 'ច័ន្ទ–សុក្រ 9:00–18:00 (ម៉ោងជប៉ុន)', contact: 'ទំនាក់ទំនង',
    mapNote: 'ការបង្ហាញផែនទីអាចប្រើខូគីរបស់ Google។', mapShow: 'បង្ហាញផែនទី', mapOpen: 'បើកក្នុង Google Maps →',
    privacy: 'គោលការណ៍ឯកជនភាព', jaOnly: '(ភាសាជប៉ុន)', terms: 'លក្ខខណ្ឌប្រើប្រាស់', cookie: 'ការកំណត់ខូគី',
    ck_tx: ['គេហទំព័រនេះប្រើខូគី ដើម្បីកែលម្អសេវាកម្ម វិភាគការចូលមើល និងវាស់ប្រសិទ្ធភាពពាណិជ្ជកម្ម។ សូមមើល ', 'គោលការណ៍ឯកជនភាព', ' (ភាសាជប៉ុន) សម្រាប់ព័ត៌មានលម្អិត។'],
    ck_ok: 'យល់ព្រមទាំងអស់', ck_no: 'បដិសេធ', ck_set: 'កំណត់',
    ck_req: ['ខូគីចាំបាច់', 'ចាំបាច់សម្រាប់ដំណើរការគេហទំព័រ ដូចជាការបង្ហាញទំព័រ ការផ្ញើទម្រង់ និងការការពារការផ្ញើក្លែងក្លាយ។'],
    ck_a: ['ខូគីវិភាគ', 'ប្រើដើម្បីរាប់ការអានអត្ថបទ និងការចូលទៅកាន់ទម្រង់ទំនាក់ទំនង ដើម្បីកែលម្អគេហទំព័រ។'],
    ck_m: ['ខូគីពាណិជ្ជកម្ម និងទីផ្សារ', 'ប្រើដើម្បីបង្ហាញសេវាខាងក្រៅដូចជា Google Maps និងវាស់ប្រសិទ្ធភាពពាណិជ្ជកម្ម។'],
    ck_save: 'រក្សាទុកតាមការជ្រើសរើស', ck_aria: 'ការកំណត់ខូគី',
    err_req: 'សូមបំពេញ', err_mail: 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យត្រឹមត្រូវ',
    sending: 'កំពុងផ្ញើ…', fail: 'ផ្ញើមិនបានសម្រេច។ សូមទាក់ទងតាម WhatsApp ឬទូរស័ព្ទ (052-908-7944)។',
    totop: 'ទៅខាងលើ', open: 'បើក', close: 'បិទ', langLabel: 'ភាសា', ts: 'auto',
  },
};

// Nhóm trang tương đương (hreflang qua lại + nút chọn tiếng). Khoá = đường dẫn tiếng Nhật (thư mục, '' = trang chủ).
// Tiếng không có trang trong nhóm → nút chọn tiếng dẫn về trang gốc của tiếng đó (ROOT).
const PAGES = ['', 'about/', 'about/message/', 'about/company/', 'service/', 'service/tokutei-ginou/', 'service/engineer/', 'product/', 'news/', 'recruit/', 'contact/'];
const GROUPS = PAGES.map((d) => Object.fromEntries(Object.keys(LANGS).map((l) => [l, l === 'ja' ? d : `${l}/${d}`])));
// đường dẫn cũ (12-05 – 12-06) → trang mới: trang dựng noindex + chuyển ngay (seo.cjs)
const MOVED = { 'en/workers/': 'en/', 'vi/workers/': 'vi/' };
const ROOT = { ja: '', en: 'en/', vi: 'vi/', id: 'id/', my: 'my/', bn: 'bn/', si: 'si/', ne: 'ne/', km: 'km/' };
const ORDER = ['ja', 'en', 'vi', 'id', 'my', 'bn', 'si', 'ne', 'km'];

/** mã ngôn ngữ của một thư mục trang ('' / 'about/' → ja, 'en/about/' → en, 'my/' → my) */
const langOf = (dir) => { const s = dir.split('/')[0]; return LANGS[s] && s !== 'ja' ? s : 'ja'; };
const groupOf = (dir) => GROUPS.find((g) => Object.keys(g).some((k) => k !== 'xdef' && g[k] === dir));
const isLive = (l) => !!(LANGS[l] && LANGS[l].live);
/** trang tương ứng ở tiếng l (cùng nhóm; không có thì trang gốc của tiếng đó) */
const hrefFor = (dir, l) => { const g = groupOf(dir); return '/' + (g && g[l] !== undefined ? g[l] : ROOT[l]); };
/** các bản hreflang của trang (chỉ tiếng đã duyệt) — rỗng nếu trang không có bản tương đương */
const alternates = (dir) => {
  const g = groupOf(dir); if (!g) return [];
  const out = ORDER.filter((l) => g[l] !== undefined && isLive(l)).map((l) => ({ l, dir: g[l] }));
  if (out.length < 2 || !out.some((a) => a.dir === dir)) return [];
  const x = g.xdef || 'ja'; if (g[x] !== undefined && isLive(x)) out.push({ l: 'x-default', dir: g[x] });
  return out;
};

module.exports = { MOVED, LANGS, GROUPS, ROOT, ORDER, langOf, groupOf, isLive, hrefFor, alternates };
