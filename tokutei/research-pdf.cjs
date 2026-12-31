// BIGLIGHT リサーチ の 調査レポート（PDF・A4）と 共有用の 画像（1200×630）を tokutei/data/research.json から 作る。
//   出力: tokutei/data/research-out/<slug>.pdf / <slug>.png  → build.cjs が あれば dist/research/<slug>/report.pdf・og.png に 置く
//   体裁: 日本の 調査レポートの 型（白地・黒字・明朝の 本文・罫線の 表・番号つきの 見出し・図表番号・問い合わせ先）。色は 黒 と 灰色 だけ。
//   Chrome が 無い／失敗 → 警告だけ 出して 0 で 終わる（PDF が 無くても サイトは 出る。リンクは ファイルが ある ときだけ 付く）。
const fs = require('fs'); const path = require('path');
const DATA = path.join(__dirname, 'data', 'research.json'); const OUT = path.join(__dirname, 'data', 'research-out');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (n) => Number(n).toLocaleString('ja-JP');
const pct = (n, t) => Math.round((n / t) * 1000) / 10;
const wari = (n, t) => { const w = Math.round((n / t) * 10); return w < 1 ? '1割未満' : `約${w}割`; };
const jdate = (d) => { const [y, m, dd] = String(d).split('-'); return `${y}年${Number(m)}月${dd ? Number(dd) + '日' : ''}`; };
const SITE = 'https://tokutei.biglight.jp';
const ISA = { henko: '1か月〜2か月', koshin: '2週間〜1か月' };

function reports(RS) {
  const out = []; const X = RS.shinsa, A = RS.active, Q = RS.quit, asOf = jdate(RS.asOf);
  let fig = 0; const cap = (t) => `<p class="cap">図表${++fig}　${esc(t)}</p>`;
  // 件数 と 割合 の 表（右に 灰色の 棒）
  const dist = (title, rows, total, unit, share) => `${cap(title)}<table class="t"><thead><tr><th>区分</th>${share ? '' : `<th class="r">${unit === '名' ? '人数' : '件数'}</th>`}<th class="r">割合</th><th class="g"></th></tr></thead><tbody>${rows.map(([k, n]) => `<tr><td>${esc(k)}</td>${share ? '' : `<td class="r">${num(n) + unit}</td>`}<td class="r">${share ? share(n) : pct(n, total) + '%'}</td><td class="g"><i style="width:${Math.min(100, pct(n, total))}%"></i></td></tr>`).join('')}</tbody></table>`;
  const tbl = (title, head, rows) => `${cap(title)}<table class="t"><thead><tr>${head.map((h, i) => `<th${i ? ' class="r"' : ''}>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class="r"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const txt = (title, head, rows) => `${cap(title)}<table class="t tx"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const kv = (rows) => `<table class="t kv"><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`;

  if (X) { fig = 0; const span = `${jdate(X.from)}〜${jdate(X.to)}`; const kd = (re) => X.kind.find(([k]) => re.test(k)), kHen = kd(/変更/), kKo = kd(/更新/);
    const over = X.bucket.filter(([k]) => /61|91/.test(k)).reduce((a, [, n]) => a + n, 0);
    out.push({ slug: 'zairyu-shinsa-nissu', title: '特定技能の在留申請　申請から許可までの日数', sub: `${X.n}件の実測（${span}）`, og: [`中央値 ${X.median}日`, `半数は ${X.p25}〜${X.p75}日`],
      points: [`申請から許可までの日数は、中央値${X.median}日（${X.n}件）。半数は${X.p25}〜${X.p75}日の間に収まった。`, `${over}件（${pct(over, X.n)}%）は、許可まで61日以上かかった。`, '初めて特定技能を受け入れる企業は、申請から許可まで2〜3か月が目安となる。'],
      outline: [['調査名', '特定技能の在留申請　申請から許可までの日数（BIGLIGHT 実測）'], ['対象', `BIGLIGHT株式会社が申請を支援した在留申請（特定技能1号・2号、特定活動など）のうち、${span}に許可を受けた${X.n}件`], ['日数の数え方', '申請日から許可日までの暦日'], ['含まないもの', `${asOf}時点で審査中の${X.pending}件`], ['集計日', asOf]],
      body: `${dist('申請から許可までの日数の分布', X.bucket, X.n, '件')}
        ${X.target && X.target.filter(([k]) => !/不明/.test(k)).length >= 2 ? dist('申請した在留資格', X.target, X.n, '件') : ''}
        ${tbl('申請の種類別', ['種類', '件数', '中央値', '半数が収まる範囲'], X.kind.map(([k, n, m, a, b]) => [k, n + '件', m + '日', `${a}〜${b}日`]))}
        ${tbl('申請の方法別', ['方法', '件数', '中央値'], X.method.map(([k, n, m]) => [k, n + '件', m + '日']))}
        ${txt('出入国在留管理庁の標準処理期間との比較', ['申請の種類', '標準処理期間', 'BIGLIGHT の実測（中央値）'], [['在留資格変更', ISA.henko, kHen ? `${kHen[2]}日（${kHen[1]}件）` : '—'], ['在留期間更新', ISA.koshin, kKo ? `${kKo[2]}日（${kKo[1]}件）` : '—']])}
        <p class="note">標準処理期間は出入国在留管理庁の手続案内による。目安であり、特定技能に限った数字ではない。</p>
        ${txt('ケース別の目安（BIGLIGHT の実務）', ['ケース', '申請から許可までの目安'], [['通常の進め方（先に特定活動を申請し、そのあと特定技能へ変更）', '約1か月半'], ['特定技能を直接申請（受入れ実績のある企業・書類がそろっている）', '1か月強'], ['特定技能の受入れが初めての企業', '2〜3か月']])}
        <p class="note">目安は担当者の実務にもとづくおおよその期間で、追加資料の求めがない場合。</p>`,
      sohyo: [`申請から許可までの日数は中央値${X.median}日であった。${kKo && kKo[2] > 31 ? `在留期間更新は中央値${kKo[2]}日で、標準処理期間（${ISA.koshin}）より長くかかっている。` : ''}${kHen ? `在留資格変更は中央値${kHen[2]}日で、標準処理期間（${ISA.henko}）の${kHen[2] > 61 ? '上限を超えている' : '範囲に収まっている'}。` : ''}`, '受入れ企業は「1か月で許可が出る」前提ではなく、2か月前後を見込んで入社日や更新の準備を組むのが現実的である。審査中の申請を含まないため、今後の集計で数字が変わる可能性がある。'] }); }

  if (A) { fig = 0; const T = A.workers, top = A.field[0], second = A.field[1]; const small = A.perCo.filter(([k]) => /^1名|^2〜3名/.test(k)).reduce((a, [, n]) => a + n, 0);
    out.push({ slug: 'ukeire-data', title: 'BIGLIGHT が支援する特定技能外国人のデータ', sub: `${num(T)}名・${num(A.companies)}社（${asOf}時点）`, og: [`${num(T)}名・${num(A.companies)}社`, `${top[0]} ${pct(top[1], T)}%`],
      points: [`${asOf}時点で、BIGLIGHT は${num(A.companies)}社で働く${num(T)}名を支援している。うち特定技能2号は${num(A.ssw2)}名。`, `分野は${top[0]}が${pct(top[1], T)}%で最も多い${second ? `。次いで${second[0]}が${pct(second[1], T)}%` : ''}。`, `受入れ企業の${pct(small, A.companies)}%（${small}社）は、受入れが1〜3名である。`],
      outline: [['調査名', 'BIGLIGHT が支援する特定技能外国人のデータ'], ['対象', `${asOf}時点で BIGLIGHT株式会社が支援し、受入れ企業に在籍している${num(T)}名（入社前・退職済みの方は含まない）`], ['分野・都道府県', '受入れ企業の分野と所在地'], ['まとめた区分', '10名未満の区分は「その他」などにまとめた'], ['集計日', asOf]],
      body: `${cap('分野別')}<table class="t"><thead><tr><th>分野</th><th class="r">人数</th><th class="r">割合</th><th class="r">企業数</th><th class="g"></th></tr></thead><tbody>${A.field.map(([k, n, c]) => `<tr><td>${esc(k)}</td><td class="r">${num(n)}名</td><td class="r">${pct(n, T)}%</td><td class="r">${num(c)}社</td><td class="g"><i style="width:${pct(n, T)}%"></i></td></tr>`).join('')}</tbody></table>
        ${dist('都道府県別', A.pref, T, '名')}${dist('国籍別', A.nat, T, '名')}${dist('年齢', A.age, T, '名')}
        ${A.ageJoin && A.ageJoin.length ? dist('いまの会社に入社したときの年齢', A.ageJoin, T, '名') : ''}${A.gender && A.gender.length ? dist('性別', A.gender, T, '名') : ''}${A.marital && A.marital.length ? dist('結婚の状況', A.marital, T, '名') : ''}
        ${dist('いまの会社での在籍期間', A.tenure, T, '名')}
        ${tbl('1社あたりの受入れ人数', ['人数', '企業数', '割合'], A.perCo.map(([k, n]) => [k, n + '社', pct(n, A.companies) + '%']))}`,
      sohyo: [`BIGLIGHT が支援する${num(T)}名は、${top[0]}${second ? `と${second[0]}で全体の${pct(top[1] + second[1], T)}%` : `が${pct(top[1], T)}%`}を占める。受入れ企業の${pct(small, A.companies)}%は1〜3名の受入れで、少人数から始める企業が中心である。`, 'BIGLIGHT 1社の記録であり、全国の構成とは異なる。同じ分野・地域で受入れを検討する企業の参考として利用されたい。'] }); }

  if (Q) { fig = 0; const N = Q.n, top = Q.reason[0], allEst = Q.est >= N, span = Q.from && Q.to ? (Q.from === Q.to ? `${Q.from}年` : `${Q.from}〜${Q.to}年`) : ''; const share = (n) => (Q.est ? wari(n, N) : pct(n, N) + '%'); const kind = Q.est ? '担当者の見立て' : '退職時の記録';
    const has = (k) => Q.reason.some(([x]) => x === k);
    const DEF = { '人間関係': '上司・同僚との関係。指示や注意の伝え方、相談のしにくさなど', '賃金・収入': '残業代や手当の計算・説明をめぐる行き違い、手取りが想定より少ないなど', '帰国（本人の希望）': '家族の事情や本人の都合による帰国。会社側の事情ではないもの', 'その他': '件数の少ない理由をまとめたもの' };
    out.push({ slug: 'taishoku-riyu', title: '特定技能外国人が退職する理由', sub: `${num(N)}件（${kind}）`, og: [`「${top[0]}」が${share(top[1])}`, `${num(N)}件・${kind}`],
      notice: Q.est ? `本レポートの内訳は、退職時の聞き取りを1件ずつ集計したものではない。${allEst ? `${num(N)}件すべて` : `${num(N)}件のうち${num(Q.est)}件`}について、担当者が会社ごとの傾向を見立て、その割合を件数に当てはめて推定した。割合はおおよその目安として示す。` : '',
      points: [`BIGLIGHT が支援し${span ? span + 'に' : ''}退職した${num(N)}件では、「${top[0]}」が${share(top[1])}で最も多い（${kind}）。`, '出入国在留管理庁の資料では、特定技能外国人の自己都合による離職率は全分野平均で16.1%。', '指示や注意の伝え方、賃金の計算の説明、定期面談での聞き取りが、受入れ企業にできる対策である。'],
      outline: [['調査名', `特定技能外国人が退職する理由（${kind}）`], ['対象', `BIGLIGHT株式会社が支援し、${span ? span + 'に' : ''}受入れ企業を退職した方のうち、理由が入っている${num(N)}件`], ['数字の性質', Q.est ? `${allEst ? 'すべて' : `${num(Q.est)}件は`}担当者の見立てによる推定。会社ごとに「どの理由が多いか」を担当者が判断し、その割合を件数に当てはめた` : '退職時に担当者が記録した理由の集計'], ['理由の区分', '1件につき最も大きい理由を1つ。BIGLIGHT の社内の区分'], ['集計日', asOf]],
      body: `${dist('退職の理由の内訳', Q.reason, N, '件', Q.est ? (n) => wari(n, N) : null)}
        ${txt('それぞれの理由の中身', ['理由', '中身'], Q.reason.map(([k]) => [k, DEF[k] || '']))}
        ${txt('受入れ企業ができること', ['項目', '内容'], [has('人間関係') ? ['上司との関係', '指示は短い文で一つずつ伝える。注意するときは人前を避け、理由も伝える。定期面談で母語で聞き取り、会社に伝える'] : null, has('賃金・収入') ? ['賃金の説明', '入社時に、残業代・手当・控除の計算を給与明細の見本で説明する。明細の見方を母語で渡す'] : null, has('帰国（本人の希望）') ? ['帰国の希望', '家族の事情による帰国は、一時帰国の休暇で対応できる場合がある。退職の前に本人と話す'] : null].filter(Boolean))}`,
      sohyo: [`${Q.est ? '担当者の見立てでは、' : ''}退職の理由は「${top[0]}」が最も多い。${has('人間関係') && has('賃金・収入') ? '職場の人間関係に加え、賃金の計算や説明をめぐる行き違いが目立つ。いずれも、入社前後の説明と日々の伝え方で減らせる可能性がある。' : ''}`, Q.est ? '本内訳は推定である。2026年12月から退職の手続きのときに理由を記録しており、記録がたまりしだい、実際の記録にもとづく数字に更新する。' : ''].filter(Boolean) }); }
  return out;
}

const CSS = `@page{size:A4;margin:22mm 20mm 20mm}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:"Noto Serif CJK JP","Noto Serif JP","Hiragino Mincho ProN","Yu Mincho","MS Mincho",serif;font-size:10.5pt;line-height:1.85;color:#000}
h1,h2,.hd,.cap,th,.pt b,.ct b{font-family:"Noto Sans CJK JP","Noto Sans JP","Hiragino Sans","Yu Gothic","MS Gothic",sans-serif}
.hd{display:flex;justify-content:space-between;font-size:9pt;border-bottom:1px solid #000;padding-bottom:4pt}
.hd span:last-child{text-align:right}
.kind{margin:22pt 0 4pt;text-align:center;font-size:10pt;letter-spacing:.3em}
h1{margin:0;text-align:center;font-size:18pt;line-height:1.5;font-weight:700}
.sub{margin:4pt 0 18pt;text-align:center;font-size:11pt}
.pt{border:1px solid #000;padding:10pt 14pt;margin:0 0 6pt}.pt b{display:block;font-size:10.5pt;margin-bottom:2pt}
.pt ul{margin:0;padding-left:1.3em}.pt li{margin:0}
.nt{border:1px solid #000;padding:8pt 14pt;margin:10pt 0 0;font-size:9.5pt}
h2{margin:20pt 0 8pt;font-size:12pt;font-weight:700;border-bottom:1px solid #000;padding-bottom:2pt;break-after:avoid}
p{margin:0 0 6pt;text-align:justify}
.cap{margin:12pt 0 4pt;font-size:9.5pt;font-weight:700;break-after:avoid}
.t{width:100%;border-collapse:collapse;font-size:9.5pt;break-inside:avoid}
.t th,.t td{border:1px solid #000;padding:3.5pt 7pt;text-align:left;vertical-align:top;line-height:1.6}
.t thead th{background:#e6e6e6;font-weight:700;text-align:center}
.t .r{text-align:right;white-space:nowrap}.t td.g,.t th.g{width:32%;padding:3.5pt 6pt;vertical-align:middle}
.t td.g i{display:block;height:8pt;background:#555}
.tx td:first-child{white-space:nowrap}.tx td{text-align:left}
.kv th{width:24%;background:#e6e6e6;font-weight:700;text-align:left}
.note{font-size:8.5pt;margin:4pt 0 0}
.sg{text-align:right;font-size:10pt}
.src{text-align:left;padding-left:2em;font-size:9.5pt}
.ct{margin-top:22pt;border:1px solid #000;padding:8pt 14pt;font-size:9.5pt;break-inside:avoid}.ct b{display:block;margin-bottom:2pt}
.end{margin-top:14pt;text-align:right;font-size:10pt}`;

function html(r, RS) {
  const asOf = jdate(RS.asOf); const url = `${SITE}/research/${r.slug}/`;
  const CM = require('./research-comment.cjs'); const cm = CM.comments(RS)[r.slug];
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>${esc(r.title)}｜BIGLIGHT リサーチ</title><style>${CSS}</style></head><body>
<div class="hd"><span>BIGLIGHT リサーチ　調査レポート</span><span>${asOf}<br>BIGLIGHT株式会社</span></div>
<p class="kind">調査レポート</p>
<h1>${esc(r.title)}</h1>
<p class="sub">${esc(r.sub)}</p>
<div class="pt"><b>【調査結果のポイント】</b><ul>${r.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
${r.notice ? `<div class="nt">【ご注意】${esc(r.notice)}</div>` : ''}
<h2>１．調査の概要</h2>
<table class="t kv"><tbody>${r.outline.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
<h2>２．調査結果</h2>
${r.body}
<h2>３．総評</h2>
${r.sohyo.map((t) => `<p>　${esc(t)}</p>`).join('')}
${cm ? `<h2>４．代表コメント</h2>
<p>　${esc(cm)}</p>
<p class="sg">${esc(CM.SIGN)}</p>` : ''}
<h2>${cm ? '５' : '４'}．利用上の注意</h2>
<p>　本レポートは、BIGLIGHT株式会社1社の業務記録を集計したものであり、全国の状況を代表するものではない。氏名・会社名は掲載せず、件数の少ない区分はほかの区分にまとめている。数字は四半期ごとに更新する。</p>
<p>　本レポートの数字は、出典を示せば引用できる。出典の表記例は次のとおり。</p>
<p class="src">BIGLIGHT株式会社「${esc(r.title)}」（特定技能ノート、${asOf}時点）<br>${url}</p>
<div class="ct"><b>本件に関するお問い合わせ先</b>BIGLIGHT株式会社（登録支援機関 21登-006596 ／ 有料職業紹介事業 23-ユ-302414）<br>所在地：愛知県名古屋市北区　　電話：0120-300-832（通話無料・平日 9:00〜18:00）<br>特定技能ノート：${SITE}/research/　　公式サイト：https://biglight.jp/</div>
<p class="end">以上</p>
</body></html>`;
}
function ogHtml(r, RS) {
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#fff;color:#000;font-family:"Noto Sans CJK JP","Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif}
.f{position:absolute;inset:28px;border:2px solid #000;padding:44px 56px;display:flex;flex-direction:column}
.k{font-size:24px;letter-spacing:.2em;border-bottom:1px solid #000;padding-bottom:14px;display:flex;justify-content:space-between}
h1{font-family:"Noto Serif CJK JP","Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;font-size:50px;line-height:1.45;margin:34px 0 0;font-weight:700;text-wrap:balance;word-break:auto-phrase}
.n{margin-top:auto;font-size:40px;font-weight:700;line-height:1.5}.n small{display:block;font-size:26px;font-weight:400}
.b{margin-top:18px;font-size:22px;display:flex;justify-content:space-between}
</style></head><body><div class="f"><div class="k"><span>BIGLIGHT リサーチ　調査レポート</span><span>${jdate(RS.asOf)}</span></div><h1>${esc(r.title)}</h1><div class="n">${esc(r.og[0])}<small>${esc(r.og[1])}</small></div><div class="b"><span>BIGLIGHT株式会社（登録支援機関）</span><span>tokutei.biglight.jp/research/</span></div></div></body></html>`;
}

(async () => {
  let RS = null; try { RS = JSON.parse(fs.readFileSync(DATA, 'utf8')); } catch (e) {}
  fs.rmSync(OUT, { recursive: true, force: true });
  if (!RS || !RS.asOf || !RS.active || !RS.shinsa) { console.log('research-pdf: chưa công bố — bỏ qua'); return; }
  let puppeteer; try { puppeteer = require('puppeteer-core'); } catch (e) { console.warn('::warning::research-pdf: không có puppeteer-core — bỏ qua PDF'); return; }
  const exe = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium-browser', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && fs.existsSync(p));
  if (!exe) { console.warn('::warning::research-pdf: không tìm thấy Chrome — bỏ qua PDF'); return; }
  fs.mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({ headless: 'new', executablePath: exe, args: ['--no-sandbox', '--font-render-hinting=none'] });
  try {
    for (const r of reports(RS)) {
      const p = await b.newPage();
      await p.setContent(html(r, RS), { waitUntil: 'load' });
      await p.pdf({ path: path.join(OUT, r.slug + '.pdf'), format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;text-align:center;font-size:8pt;font-family:serif">- <span class="pageNumber"></span> -</div>', margin: { top: '22mm', bottom: '20mm', left: '20mm', right: '20mm' } });
      await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
      await p.setContent(ogHtml(r, RS), { waitUntil: 'load' });
      await p.screenshot({ path: path.join(OUT, r.slug + '.png'), type: 'png' });
      await p.close();
      console.log('research-pdf:', r.slug, Math.round(fs.statSync(path.join(OUT, r.slug + '.pdf')).size / 1024) + 'KB');
    }
  } finally { await b.close(); }
})().catch((e) => { console.warn('::warning::research-pdf lỗi: ' + e.message); try { fs.rmSync(OUT, { recursive: true, force: true }); } catch (x) {} });
