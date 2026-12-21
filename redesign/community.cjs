// 運営コミュニティ（2026-12-21）: con số + danh sách nhóm ở MỘT chỗ.
// Đổi số / thêm nhóm → sửa TOTAL và GROUPS ở đây rồi build; trang chủ, 選ばれる理由, 採用 và /vi/ tự đổi theo.
// (7 tiếng còn lại ghi số thẳng trong i18n/<mã>.cjs — đổi số thì sửa cả ở đó.)
// TOTAL = tổng thành viên các cộng đồng BIGLIGHT vận hành (cộng dồn, một người có thể ở nhiều nhóm).
// GROUPS = nhóm công khai có số thành viên đã ghi trong CRM 運営グループ (members = số lúc ghi).
// Thiết kế: chỉ dùng thành phần sẵn có của site (.kstats, .two, .flow, .side + .dl) — không ô màu, không thẻ bo góc.
const TOTAL = { n: '50', u: '万人+', vi: '500.000', asOf: '2026年12月', asOfVi: '12/2026', count: 12 };
const GROUPS = [
  { ja: '日本に住む外国人', sub: '多国籍・英語', orig: 'Foreigners Living In Japan', url: 'https://www.facebook.com/groups/1787554141308655', members: 133000, nation: 'other' },
  { ja: '技人国 エンジニア求人', sub: 'ベトナム', orig: 'Kỹ Sư Nhật Bản Tìm Đơn', url: 'https://www.facebook.com/groups/601609421436138', members: 86000, nation: 'vn' },
  { ja: '特定技能 建設業', sub: 'ベトナム', orig: 'Tokutei Xây Dựng', url: 'https://www.facebook.com/groups/3208666592735820', members: 42000, nation: 'vn' },
  { ja: '特定技能 農業', sub: 'インドネシア', orig: 'Lowongan kerja SSW di Jepang', url: 'https://www.facebook.com/groups/1007381335189793', members: 13000, nation: 'id' },
  { ja: '特定技能 物流倉庫', sub: 'ベトナム', orig: 'Tokutei Kho Vận', url: 'https://www.facebook.com/groups/1352484173637987', members: 3000, nation: 'vn' },
  { ja: '特定技能 自動車運送業', sub: 'ベトナム', orig: 'Tokutei Vận Tải', url: 'https://www.facebook.com/groups/29074999965529667', members: 2999, nation: 'vn' },
];
const man = (n) => (Math.round(n / 1000) / 10).toFixed(1).replace(/\.0$/, '');          // 133000 → 13.3
const dot = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');                          // 86000 → 86.000
const NOTE = `※コミュニティは当社が運営するSNSコミュニティのメンバー数の合計（重複を含む）、${TOTAL.asOf}時点。求職者の登録数ではありません。`;

// 選ばれる理由: từ cộng đồng đến nhập xã (.flow) + các nhóm chính (.side + .dl, link thật để kiểm chứng)
const strength = () => `
<section class="blk" id="community"><div class="wrap">
  <div class="lbl">Community</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:clamp(28px,8vw,40px)">御社の求人が、<br>${TOTAL.n}万人へ直接届く。</h2><div class="txt"><p>BIGLIGHT株式会社は、メンバー数合計${TOTAL.n}万人以上（${TOTAL.asOf}時点）の外国人材SNSコミュニティを運営しています。日本で働く・働きたい外国人材が集まる場に、御社の求人を母国語で届けます。</p></div></div>
  <div class="flow f4"><div><b>STEP 01</b><h3>コミュニティ</h3><p>当社が運営する${TOTAL.count}のSNSコミュニティ。メンバー数は合計${TOTAL.n}万人以上です。</p></div><div><b>STEP 02</b><h3>求人配信</h3><p>求人を母国語でコミュニティとBIGLIGHT JOBに掲載します。</p></div><div><b>STEP 03</b><h3>応募・面接</h3><p>履歴書の作成から面接まで、オンラインで進めます。</p></div><div><b>STEP 04</b><h3>入社・定着</h3><p>入社後も登録支援機関として伴走します。人材紹介実績は600名以上です。</p></div></div>
</div>
<div class="wrap side cg">
  <h2 class="en">Groups</h2>
  <div><dl class="dl">${GROUPS.filter((g) => g.members >= 10000).map((g) => `<div><dt>${g.ja}<small>${g.sub}</small></dt><dd><a href="${g.url}" target="_blank" rel="noopener">${g.orig}</a><b>${man(g.members)}<i>万人</i></b></dd></div>`).join('')}</dl>
  <p class="kstats-note">${NOTE}</p></div>
</div></section>`;

// /vi/ trang chủ: ba con số + nhóm người Việt có link tham gia
const homeVi = () => `
<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">BIGLIGHT qua những con số</div></div></div>
  <div class="kstats"><div><b>${TOTAL.vi}<i>+</i></b><span>Thành viên cộng đồng</span></div><div><b>600<i>+</i></b><span>Người đã giới thiệu</span></div><div><b>80<i>+</i></b><span>Doanh nghiệp đối tác</span></div></div>
</div>
<div class="wrap side cg">
  <h2 class="en">Groups</h2>
  <div><dl class="dl">${GROUPS.filter((g) => g.nation === 'vn').map((g) => `<div><dt>${g.orig}</dt><dd><span>${dot(g.members)} thành viên</span><a class="go" href="${g.url}" target="_blank" rel="noopener">Tham gia<span>→</span></a></dd></div>`).join('')}</dl>
  <p class="kstats-note">${NOTE_VI}</p></div>
</div></section>`;
const NOTE_VI = `* Thành viên cộng đồng: tổng thành viên các cộng đồng do BIGLIGHT vận hành (một người có thể ở nhiều nhóm). Số người đã giới thiệu và số doanh nghiệp đối tác tính đến tháng ${TOTAL.asOfVi}`;

module.exports = { TOTAL, GROUPS, NOTE, NOTE_VI, strength, homeVi };
