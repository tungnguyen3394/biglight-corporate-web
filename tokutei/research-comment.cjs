// BIGLIGHT リサーチ の 代表コメント（CEO が 2026-12-31 に 承認した 文面）。ページ（build.cjs）と PDF（research-pdf.cjs）の 両方が 読む。
// 数字は research.json から 入れる。文面を 変える ときは CEO の 承認が 要る。
const pct = (n, t) => Math.round((n / t) * 1000) / 10;
const SIGN = 'BIGLIGHT株式会社 代表取締役 グエン・タン・トゥン';
function comments(RS) {
  const out = {}; if (!RS) return out; const X = RS.shinsa, A = RS.active, Q = RS.quit;
  if (X) { const ko = (X.kind || []).find(([k]) => /更新/.test(k));
    out['zairyu-shinsa-nissu'] = `「1か月で許可が出る」と考えて入社日を決める企業は少なくありません。しかし当社が支援した申請では、許可までの中央値は${X.median}日でした。${ko ? `在留期間の更新でも${ko[2]}日かかっています。` : ''}入社日や更新の準備は、2か月前後を見込んで組んでいただくことをお勧めします。`; }
  if (A) { const small = (A.perCo || []).filter(([k]) => /^1名|^2〜3名/.test(k)).reduce((a, [, n]) => a + n, 0);
    out['ukeire-data'] = `当社が支援する${Number(A.workers).toLocaleString('ja-JP')}名は、${Number(A.companies).toLocaleString('ja-JP')}社で働いています。受入れ企業の${pct(small, A.companies)}%は、1名から3名の少人数で受け入れています。特定技能は大企業だけの制度ではありません。まず1名から始め、職場に合うかを確かめながら増やしていく企業が中心です。`; }
  if (Q && Q.reason && Q.reason[0] && Q.reason[0][0] === '人間関係')
    out['taishoku-riyu'] = '退職の理由として現場で最も多く耳にするのは、上司との関係です。仕事の内容や賃金そのものより、指示や注意の伝え方で気持ちが離れてしまう例が目立ちます。短い言葉で一つずつ伝える、人前で叱らない。それだけで防げる退職が多いと感じています。';
  return out;
}
module.exports = { comments, SIGN };
