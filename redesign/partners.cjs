// Dải logo お取引企業 ở trang chủ (2026-12-11, CEO duyệt mẫu 3 «ngay dưới đoạn giới thiệu»).
// Thêm / bớt công ty = sửa danh sách LIST. Ảnh ở redesign/src/img/partners/ (PNG nền trong suốt).
// h = chiều cao hiển thị (px, máy tính) để các logo trông to đều nhau; điện thoại tự thu ×0,72.
// Logo lấy từ trang web chính thức của từng công ty. Ngừng hợp tác → xoá dòng ở đây (TSAディライト, タケシタミート: không đăng).
const LIST = [
  { f: 'raikusu.png', n: '株式会社ライクスタカギ', h: 34 },
  { f: 'takayama.png', n: '株式会社高山', h: 66 },
  { f: 'kotomi.png', n: '毎味水産株式会社', h: 40 },
  { f: 'nankai.png', n: '南海食品株式会社', h: 46 },
  { f: 'nbc.png', n: '株式会社エヌビーシー', h: 30 },
  { f: 'watanabe.png', n: 'ワタナベラバー株式会社', h: 30 },
  { f: 'kojima.png', n: '小島工業株式会社', h: 42 },
  { f: 'goto.png', n: '株式会社ゴトウ', h: 22 },        // 元は白一色のロゴ → 濃い色1色にして使用
  { f: 'kondo.png', n: '近藤技研株式会社', h: 24 },
  { f: 'yasuda.png', n: 'ヤスダ工業株式会社', h: 26 },   // 社名の文字だけ白→紺（明るい背景用）
  { f: 'gwork.png', n: 'GWORK株式会社', h: 36 },         // Gマークと「WORK 株式会社」を横に並べたもの
  { f: 'kanesu.png', n: '株式会社カネス', h: 42 },
  { f: 'mizuno.png', n: '水野産業株式会社', h: 28 },
  { f: 'wada.png', n: '有限会社WADAWELDING', h: 40 },
  { f: 'msk.png', n: '株式会社ＭＳＫ', h: 38 },
  { f: 'isogai.png', n: '株式会社磯貝製作所', h: 50 },
  { f: 'gens.png', n: "株式会社 serge源's", h: 46 },
  { f: 'earth.png', n: 'アース建設株式会社', h: 30 },
  { f: 'nhc.png', n: '株式会社NHCホールディングス', h: 22 },
  { f: 'mmtech.png', n: '株式会社エムエムテクニカル産業', h: 36 },
  { f: 'jonan.png', n: '城南金属株式会社', h: 34 },
  { f: 'higashiomi.png', n: '株式会社東近江製作所', h: 58 },
];

// Nhãn bên trái theo ngôn ngữ trang
const LABEL = {
  ja: 'お取引企業', en: 'Our clients', vi: 'Doanh nghiệp đối tác', id: 'Mitra perusahaan',
  my: 'လုပ်ငန်းဖက်များ', bn: 'আমাদের ক্লায়েন্ট', si: 'අපගේ ගනුදෙනුකරුවන්', ne: 'हाम्रा साझेदार', km: 'ដៃគូអាជីវកម្ម',
};

// r = đường dẫn gốc của trang ('./' ở trang Nhật, '/' ở trang tiếng nước ngoài); lang = mã ngôn ngữ
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'src/img/partners');
// loading="eager": dải chạy ngang trong khung overflow:hidden — để lazy thì logo bên phải trống khi trôi vào
// width/height thật của ảnh (đọc phần đầu PNG) → trình duyệt giữ chỗ đúng, không giật trang
const size = (f) => { const b = fs.readFileSync(path.join(DIR, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
function html(r, lang) {
  const imgs = (hide) => LIST.map((p) => { const [w, h] = size(p.f); return `<img loading="eager" src="${r}img/partners/${p.f}" alt="${hide ? '' : p.n}" style="--h:${p.h}px" width="${Math.round(w * p.h / h)}" height="${p.h}">`; }).join('');
  return `<section class="ptn" aria-label="${LABEL[lang] || LABEL.ja}"><div class="ptn-in">
  <div class="ptn-lb"><span class="en">PARTNERS</span><span class="ja">${LABEL[lang] || LABEL.ja}</span></div>
  <div class="ptn-vp"><div class="ptn-tr"><div class="ptn-g">${imgs(false)}</div><div class="ptn-g" aria-hidden="true">${imgs(true)}</div></div></div>
</div></section>`;
}

module.exports = { LIST, LABEL, html, DIR };
