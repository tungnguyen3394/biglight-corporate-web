// 運営コミュニティ（2026-12-21）: con số + danh sách nhóm ở MỘT chỗ.
// Đổi số / thêm nhóm → sửa TOTAL và GROUPS ở đây rồi build; trang chủ, 選ばれる理由 và /vi/ tự đổi theo.
// TOTAL = tổng thành viên các cộng đồng BIGLIGHT vận hành (cộng dồn, một người có thể ở nhiều nhóm).
// GROUPS = nhóm công khai có số thành viên đã ghi trong CRM 運営グループ (members = số lúc ghi).
const TOTAL = { n: '50', u: '万人+', vi: '500.000', asOf: '2026年12月', asOfVi: '12/2026', count: 12 };
const GROUPS = [
  { ja: '日本に住む外国人（多国籍・英語）', orig: 'Foreigners Living In Japan 日本に住む外国人', url: 'https://www.facebook.com/groups/1787554141308655', members: 133000, nation: 'other' },
  { ja: '技人国 エンジニア求人（ベトナム）', orig: 'Kỹ Sư Nhật Bản Tìm Đơn (技術・人文知識・国際業務)', vi: 'Kỹ Sư Nhật Bản Tìm Đơn', url: 'https://www.facebook.com/groups/601609421436138', members: 86000, nation: 'vn' },
  { ja: '特定技能 建設業（ベトナム）', orig: 'Tokutei Xây Dựng - 建設業', vi: 'Tokutei Xây Dựng', url: 'https://www.facebook.com/groups/3208666592735820', members: 42000, nation: 'vn' },
  { ja: '特定技能 農業の求人（インドネシア）', orig: 'Lowongan kerja SSW di Jepang (Tokuteiginou Pertanian)', url: 'https://www.facebook.com/groups/1007381335189793', members: 13000, nation: 'id' },
  { ja: '特定技能 物流倉庫（ベトナム）', orig: 'Tokutei Kho Vận - 物流倉庫', vi: 'Tokutei Kho Vận', url: 'https://www.facebook.com/groups/1352484173637987', members: 3000, nation: 'vn' },
  { ja: '特定技能 自動車運送業（ベトナム）', orig: 'Tokutei Vận Tải - 自動車運送業', vi: 'Tokutei Vận Tải', url: 'https://www.facebook.com/groups/29074999965529667', members: 2999, nation: 'vn' },
];
const man = (n) => (Math.round(n / 1000) / 10).toFixed(1).replace(/\.0$/, '');          // 133000 → 13.3
const dot = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');                          // 86000 → 86.000
const NOTE = `※コミュニティは当社が運営するSNSコミュニティのメンバー数の合計（重複を含む）、${TOTAL.asOf}時点。求職者の登録数ではありません。`;

// Trang chủ (日本語): 50万人 làm số chính, ba số cũ xếp bên phải
const home = (r, STATS) => `
<section class="sec kband bgw bgw-l"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">数字で見るBIGLIGHT</div></div></div>
  <div class="kcom">
    <div class="kcom-main">
      <small>運営コミュニティ</small>
      <b>${TOTAL.n}<i>${TOTAL.u}</i></b>
      <p>御社の求人が、${TOTAL.n}万人の外国人材コミュニティに直接届きます。</p>
      <div class="kcom-tags"><span>${TOTAL.count}のコミュニティ</span><span>ベトナム</span><span>インドネシア</span><span>多国籍（英語）</span></div>
    </div>
    <div class="kcom-side">${STATS.map(([n, u, l]) => `<div><span>${l}</span><b>${n}<i>${u}</i></b></div>`).join('')}</div>
  </div>
  <p class="kcom-note">※人材紹介実績・取引企業数は2026年6月時点　${NOTE}</p>
  <div class="more-r"><a href="${r}about/strength/index.html">選ばれる理由を見る <span class="ar">→</span></a></div>
</div></section>`;

// 選ばれる理由: từ cộng đồng đến nhập xã + các nhóm chính (link thật để kiểm chứng)
const strength = () => `
<section class="blk" id="community"><div class="wrap">
  <div class="lbl">Community</div>
  <div class="two" style="margin-top:24px"><h2 style="font-size:clamp(28px,8vw,40px)">御社の求人が、<br>${TOTAL.n}万人へ直接届く。</h2><div class="txt"><p>BIGLIGHT株式会社は、メンバー数合計${TOTAL.n}万人以上（${TOTAL.asOf}時点）の外国人材SNSコミュニティを運営しています。日本で働く・働きたい外国人材が集まる場に、御社の求人を母国語で届けます。</p></div></div>
  <div class="cflow">
    <div><small>01</small><h3>コミュニティ</h3><b>${TOTAL.n}<i>${TOTAL.u}</i></b><p>当社が運営する${TOTAL.count}のSNSコミュニティのメンバー数（延べ）。</p></div>
    <div><small>02</small><h3>求人配信</h3><b class="t">母国語で</b><p>求人を母国語でコミュニティとBIGLIGHT JOBに掲載します。</p></div>
    <div><small>03</small><h3>応募・面接</h3><b class="t">オンライン</b><p>履歴書の作成から面接まで、オンラインで進めます。</p></div>
    <div><small>04</small><h3>入社・定着</h3><b>500<i>名+</i></b><p>人材紹介実績。入社後も登録支援機関として伴走します。</p></div>
  </div>
  <div class="clist-h">主なコミュニティ</div>
  <div class="clist">${GROUPS.filter((g) => g.members >= 10000).map((g) => `<a href="${g.url}" target="_blank" rel="noopener"><span><strong>${g.ja}</strong><small>${g.orig}</small></span><em>約${man(g.members)}<i>万人</i></em></a>`).join('')}</div>
  <p class="kcom-note">${NOTE}　各コミュニティの人数は${TOTAL.asOf}時点。人材紹介実績は2026年6月時点。</p>
</div></section>`;

// /vi/ trang chủ: cùng bố cục, thêm nút tham gia nhóm
const homeVi = (L) => `
<section class="sec kband"><div class="wrap">
  <div class="sec-head"><div><h2 class="en">Strength</h2><div class="ja-lb">BIGLIGHT qua những con số</div></div></div>
  <div class="kcom">
    <div class="kcom-main">
      <small>CỘNG ĐỒNG BIGLIGHT</small>
      <b>${TOTAL.vi}<i>+</i></b>
      <p>thành viên. Hỏi việc, hỏi visa và xem đơn mới cùng những người đang làm việc tại Nhật.</p>
      <div class="kcom-tags"><span>${TOTAL.count} cộng đồng</span><span>Việt Nam</span><span>Indonesia</span><span>Đa quốc tịch</span></div>
    </div>
    <div class="kcom-side"><div><span>Năm thành lập</span><b>2021<i></i></b></div><div><span>Người đã giới thiệu</span><b>500<i>+</i></b></div><div><span>Doanh nghiệp đối tác</span><b>80<i>+</i></b></div></div>
  </div>
  <div class="clist-h">Tham gia nhóm</div>
  <div class="clist">${GROUPS.filter((g) => g.nation === 'vn').map((g) => `<a href="${g.url}" target="_blank" rel="noopener"><span><strong>${g.vi}</strong><small>${dot(g.members)} thành viên</small></span><em class="go">Tham gia</em></a>`).join('')}</div>
  <p class="kcom-note">* Tổng thành viên các cộng đồng do BIGLIGHT vận hành, tính đến tháng ${TOTAL.asOfVi} (một người có thể ở nhiều nhóm). Số người đã giới thiệu và số doanh nghiệp đối tác tính đến tháng 6/2026.</p>
</div></section>`;

module.exports = { TOTAL, GROUPS, home, strength, homeVi };
