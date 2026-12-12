// 公式情報（所管省庁の 特定技能ページ）— 2026-12-12
// URL は 出入国在留管理庁「分野別情報」(moj.go.jp/isa/policies/ssw/sswfield.html) の 各分野ページが 張っている リンク先。
// ロゴ: 各省の「リンク用バナー」だけ 使える（厚労省 chosakuken/index.html・国交省 link.html: トップページへのリンク専用、大きさ・形・色は 変えない）。
// 2026-12-12 CEO 指示: 5 省庁とも ロゴの カードに する（各サイトの ヘッダーの ロゴ画像）。↓ は その前に 調べた 各省の 決まり。
//   農水省は ヘッダーのロゴ画像の利用を 禁止（j/use/link.html）、入管庁は バナーの 用意なし、経産省は バナー有りだが サイトが 自動取得を 拒否（2026-12-12）→ この3つは ロゴなし。
// 19 分野 すべて あり（物流倉庫 = 国交省、資源循環 = 環境省 を 2026-12-12 に 追加）。外務省は サイトが 自動取得を 拒否して 確認できず → 載せていない。
const MOJ = 'https://www.moj.go.jp/isa';
const FIELD = {
  kaigo: 'https://www.mhlw.go.jp/stf/newpage_000117702.html',
  'building-cleaning': 'https://www.mhlw.go.jp/stf/newpage_09221.html',
  linen: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/seikatsu-eisei/linen_supply1.html',
  kogyo: 'https://www.meti.go.jp/policy/mono_info_service/gaikokujinzai/index.html',
  kensetsu: 'https://www.mlit.go.jp/totikensangyo/const/totikensangyo_const_tk2_000117.html',
  zosen: 'https://www.mlit.go.jp/maritime/maritime_fr5_000006.html',
  seibi: 'https://www.mlit.go.jp/jidosha/jidosha_SSW.html',
  koku: 'https://www.mlit.go.jp/koku/koku_fr19_000011.html',
  shukuhaku: 'https://www.mlit.go.jp/kankocho/seisaku_seido/kihonkeikaku/jizoku_kankochi/kankojinzai/ninaitekakuho/tokutei_gino.html',
  unso: 'https://www.mlit.go.jp/jidosha/jidosha_tk1_000038.html',
  tetsudo: 'https://www.mlit.go.jp/tetudo/tetudo_fr7_000056.html',
  soko: 'https://www.mlit.go.jp/seisakutokatsu/freight/warehousing_ssw.html',
  shigen: 'https://www.env.go.jp/recycle/waste/foreigner.html',
  nogyo: 'https://www.maff.go.jp/j/keiei/foreigner/index.html',
  gyogyo: 'https://www.jfa.maff.go.jp/j/kikaku/tokuteiginou.html',
  inshoku: 'https://www.maff.go.jp/j/shokusan/sanki/soumu/tokuteiginou.html',
  gaishoku: 'https://www.maff.go.jp/j/shokusan/gaisyoku/gaikokujinzai.html',
  ringyo: 'https://www.rinya.maff.go.jp/j/routai/gaikoku.html',
  mokuzai: 'https://www.rinya.maff.go.jp/j/mokusan/seisankakou/foreigner.html',
};
const OWNER = { kaigo: '厚生労働省', 'building-cleaning': '厚生労働省', linen: '厚生労働省', kogyo: '経済産業省', kensetsu: '国土交通省', zosen: '国土交通省', seibi: '国土交通省', koku: '国土交通省', shukuhaku: '観光庁', unso: '国土交通省', tetsudo: '国土交通省', soko: '国土交通省', shigen: '環境省', nogyo: '農林水産省', gyogyo: '水産庁', inshoku: '農林水産省', gaishoku: '農林水産省', ringyo: '林野庁', mokuzai: '林野庁' };
const f = (slug, t) => [t, FIELD[slug]];
const CARDS = [
  { id: 'isa', name: '出入国在留管理庁', role: '制度・在留手続き', tone: 'or', icon: 'doc', banner: { f: 'isa.png', dw: 218, dh: 60, top: 'https://www.moj.go.jp/isa/' }, links: [
    ['特定技能制度', MOJ + '/applications/ssw/index.html'], ['育成就労制度', MOJ + '/applications/index_00005.html'], ['運用要領', MOJ + '/applications/ssw/nyuukokukanri07_00201.html'],
    ['申請・届出の様式', MOJ + '/applications/ssw/10_00020.html'], ['定期届出・随時届出', MOJ + '/applications/ssw/nyuukokukanri10_00002.html'], ['登録支援機関登録簿', MOJ + '/applications/ssw/nyuukokukanri07_00205.html'], ['二国間の協力覚書', MOJ + '/applications/ssw/nyuukokukanri05_00021.html']] },
  { id: 'mhlw', name: '厚生労働省', role: '介護・衛生・雇用', tone: 'bl', icon: 'heart', banner: { f: 'mhlw.png', dw: 183, dh: 60, top: 'https://www.mhlw.go.jp/' }, links: [f('kaigo', '介護'), f('building-cleaning', 'ビルクリーニング'), f('linen', 'リネンサプライ'), ['外国人雇用対策', 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/gaikokujin/index.html']] },
  { id: 'mlit', name: '国土交通省', role: '建設・交通・観光', tone: 'te', icon: 'crane', banner: { f: 'mlit.png', dw: 205, dh: 60, top: 'https://www.mlit.go.jp/' }, links: [f('kensetsu', '建設'), f('zosen', '造船・舶用工業'), f('seibi', '自動車整備'), f('koku', '航空'), f('shukuhaku', '宿泊（観光庁）'), f('unso', '自動車運送業'), f('tetsudo', '鉄道'), f('soko', '物流倉庫')] },
  { id: 'maff', name: '農林水産省', role: '食・農林水産', tone: 'li', icon: 'leaf', banner: { f: 'maff.png', dw: 228, dh: 30, top: 'https://www.maff.go.jp/' }, links: [f('nogyo', '農業'), f('inshoku', '飲食料品製造業'), f('gaishoku', '外食業'), f('gyogyo', '漁業（水産庁）'), f('ringyo', '林業（林野庁）'), f('mokuzai', '木材産業（林野庁）')] },
  { id: 'meti', name: '経済産業省', role: '製造業', tone: 'co', icon: 'gear', banner: { f: 'meti.png', dw: 228, dh: 60, top: 'https://www.meti.go.jp/' }, links: [f('kogyo', '工業製品製造業'), ['協議・連絡会への入会', 'https://www.meti.go.jp/policy/mono_info_service/gaikokujinzai/kyogi-renrakukai-nyukai.html']] },
  { id: 'env', name: '環境省', role: '資源循環', tone: 'te', icon: 'leaf', banner: { f: 'env.svg', dw: 169, dh: 60, top: 'https://www.env.go.jp/' }, links: [f('shigen', '資源循環'), ['資源循環分野 受入れ支援サイト', 'https://www.s-frc.jp/']] },
  { id: 'etc', name: '試験・関連サイト', role: '日本語試験・支援', tone: 'ye', icon: 'pen', links: [['特定技能総合支援サイト', 'https://www.ssw.go.jp/'], ['JFT-Basic（国際交流基金）', 'https://www.jpf.go.jp/jft-basic/'], ['日本語能力試験 JLPT', 'https://www.jlpt.jp/'], ['外国人技能実習機構', 'https://www.otit.go.jp/']] },
];
const ORDER = ['isa', 'mlit', 'maff', 'mhlw', 'meti', 'env', 'etc'];   // hàng 1: 3 thẻ dài, hàng 2: 3 thẻ ngắn
CARDS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
// BIGLIGHT の サイト（公開のもの だけ）
const BL = [
  { name: 'BIGLIGHT株式会社', role: '公式サイト', desc: '外国人材紹介・登録支援機関', url: 'https://biglight.jp/', host: 'biglight.jp', icon: 'logo-mark.png' },
  { name: 'BIGLIGHT JOB', role: '求人サイト・アプリ', desc: '特定技能専門の求人・転職サイト', url: 'https://job.biglight.jp/', host: 'job.biglight.jp', icon: 'icon-job.png' },
  { name: 'BIGLIGHT Academy', role: '学習アプリ', desc: '特定技能2号の試験対策', url: 'https://academy.biglight.jp/', host: 'academy.biglight.jp', icon: 'icon-academy.png' },
];
module.exports = { CARDS, FIELD, OWNER, BL };
