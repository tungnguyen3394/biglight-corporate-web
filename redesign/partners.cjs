// Dải logo お取引企業 ở trang chủ (2026-12-11, CEO duyệt mẫu 3 «ngay dưới đoạn giới thiệu»).
// ★ CEO 2026-12-11: KHÔNG để lộ tên công ty — chỉ dùng PHẦN BIỂU TƯỢNG của logo (cắt bỏ chữ tên),
//   tên file trung tính (m01.png…), alt="" — tên công ty CHỈ ghi trong chú thích ở đây (repo riêng, không lên web).
//   Logo chỉ là chữ tên (NBC, YASUDA, MSK, isogai, 源's, EARTH, NHC…) thì không dùng.
// Thêm / bớt = sửa LIST. Ảnh ở redesign/src/img/partners/ (PNG nền trong, cao 184px = 2× chiều cao hiển thị lớn nhất). h = chiều cao hiển thị (px, máy tính).
// Không đăng: タケシタミート, TSAディライト (ngừng hợp tác); GWORK, ゴトウ (CEO bỏ 2026-12-11). Bản logo có tên cũ: ~/Projects/_assets/_chung/_luu-tru/2026-12-11/partners-logo-co-ten/
const LIST = [
  { f: 'm01.png', h: 82 },  // ライクスタカギ
  { f: 'm02.png', h: 92 },  // 高山
  { f: 'm03.png', h: 84 },  // 毎味水産
  { f: 'm04.png', h: 80 },  // 南海食品
  { f: 'm05.png', h: 74 },  // 小島工業
  { f: 'm07.png', h: 72 },  // 近藤技研
  { f: 'm09.png', h: 80 },  // カネス
  { f: 'm10.png', h: 86 },  // 水野産業
  { f: 'm11.png', h: 80 },  // WADAWELDING
  { f: 'm12.png', h: 68 },  // エムエムテクニカル産業
  { f: 'm13.png', h: 86 },  // 城南金属
  { f: 'm14.png', h: 70 },  // 東近江製作所
  { f: 'm15.png', h: 64 },  // serge源's（CEO 指定 2026-12-11。ロゴそのものが文字）
  { f: 'm16.png', h: 58 },  // 磯貝製作所（CEO 指定。ロゴそのものが文字）
  { f: 'm17.png', h: 66 },  // MSK（黄色の楕円マークのみ、「株式会社MSK」の文字は外した）
  { f: 'm18.png', h: 84 },  // NHC（kk-nhc.co.jp の木のマークのみ）
  { f: 'm19.png', h: 92 },  // ぼてこアンドぼてじゅう（茶色のタイル1枚）
  { f: 'm20.png', h: 56 },  // 奥田スチール（「OSC」のみ、下の OKUDA STEEL CORPORATION は外した）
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
// ?v=<md5 8 ký tự>: ảnh được cache 30 ngày — đổi nội dung ảnh mà giữ tên file thì phải đổi v, không thì khách cũ vẫn thấy ảnh cũ
const ver = (f) => require('crypto').createHash('md5').update(fs.readFileSync(path.join(DIR, f))).digest('hex').slice(0, 8);
const size = (f) => { const b = fs.readFileSync(path.join(DIR, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
// 2026-12-26 trang chủ nhẹ hơn ~600 KB: nếu có mNN.webp (cùng kích thước điểm ảnh với mNN.png, redesign/tools/img-variants.sh) thì trang dùng bản WebP; PNG gốc vẫn giữ
const web = (f) => { const w = f.replace(/\.png$/, '.webp'); return fs.existsSync(path.join(DIR, w)) ? w : f; };
function html(r, lang) {
  const imgs = (hide) => LIST.map((p) => { const [w, h] = size(p.f); return `<img loading="eager" src="${r}img/partners/${web(p.f)}?v=${ver(web(p.f))}" alt="" style="--h:${p.h}px" width="${Math.round(w * p.h / h)}" height="${p.h}">`; }).join('');
  return `<section class="ptn" aria-label="${LABEL[lang] || LABEL.ja}"><div class="ptn-in">
  <div class="ptn-lb"><span class="en">PARTNERS</span><span class="ja">${LABEL[lang] || LABEL.ja}</span></div>
  <div class="ptn-vp"><div class="ptn-tr"><div class="ptn-g">${imgs(false)}</div><div class="ptn-g" aria-hidden="true">${imgs(true)}</div></div></div>
</div></section>`;
}

module.exports = { LIST, LABEL, html, DIR, web };
