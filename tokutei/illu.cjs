// Minh hoạ SVG cho trang /support/ (人材サポート). Phẳng, cùng bảng màu Step 1 (tk.css :root).
// Mỗi hàm trả về chuỗi <svg> (role="img" + <title>) — không dùng ảnh ngoài, nhẹ, nét khi phóng to.
const C = { ink: '#1c2b33', or: '#f08a24', orS: '#ffe9c7', bl: '#5aa9d6', blS: '#e6f3fa', li: '#c8d400', co: '#ff8f7a', te: '#7fd1c7', cream: '#fffaf2', job: '#e0383e', skin1: '#f3c9a5', skin2: '#d9a27a', skin3: '#b97f57', hair: '#2b2622', wh: '#ffffff', grey: '#e7e3dc' };

// người: (x,y) = tâm đầu. opt: skin, hair, shirt, helmet, tie, hairStyle('short'|'bob'|'long')
function person(x, y, s, o = {}) {
  const sk = o.skin || C.skin1, sh = o.shirt || C.bl, hr = o.hair || C.hair;
  const k = s;
  const hair = o.helmet
    ? `<path d="M${x - 19 * k} ${y - 2 * k}a${19 * k} ${19 * k} 0 0 1 ${38 * k} 0z" fill="${o.helmet}"/><rect x="${x - 23 * k}" y="${y - 3 * k}" width="${46 * k}" height="${5 * k}" rx="${2.5 * k}" fill="${o.helmet}"/><rect x="${x - 3 * k}" y="${y - 20 * k}" width="${6 * k}" height="${10 * k}" rx="${2 * k}" fill="${C.wh}" opacity=".55"/>`
    : o.hairStyle === 'bob'
      ? `<path d="M${x - 19 * k} ${y + 8 * k}c0-22 ${8 * k}-${29 * k} ${19 * k}-${29 * k}s${19 * k} ${7 * k} ${19 * k} ${29 * k}v${4 * k}h-${8 * k}c0-${10 * k}-${4 * k}-${16 * k}-${11 * k}-${19 * k}c-${7 * k} ${3 * k}-${12 * k} ${9 * k}-${12 * k} ${19 * k}h-${7 * k}z" fill="${hr}"/>`
      : `<path d="M${x - 17 * k} ${y - 1 * k}c0-${14 * k} ${7 * k}-${20 * k} ${17 * k}-${20 * k}s${17 * k} ${6 * k} ${17 * k} ${20 * k}c-${6 * k}-${5 * k}-${14 * k}-${7 * k}-${22 * k}-${7 * k}c-${5 * k} 0-${9 * k} ${2 * k}-${12 * k} ${7 * k}z" fill="${hr}"/>`;
  return `<g>
  <path d="M${x - 36 * k} ${y + 74 * k}c0-${26 * k} ${15 * k}-${42 * k} ${36 * k}-${42 * k}s${36 * k} ${16 * k} ${36 * k} ${42 * k}z" fill="${sh}"/>
  ${o.tie ? `<path d="M${x} ${y + 34 * k}l${4 * k} ${6 * k}-${4 * k} ${22 * k}-${4 * k}-${22 * k}z" fill="${o.tie}"/>` : ''}
  <rect x="${x - 7 * k}" y="${y + 14 * k}" width="${14 * k}" height="${20 * k}" rx="${5 * k}" fill="${sk}"/>
  <circle cx="${x}" cy="${y}" r="${18 * k}" fill="${sk}"/>
  <circle cx="${x - 6 * k}" cy="${y + 2 * k}" r="${1.8 * k}" fill="${C.ink}"/><circle cx="${x + 6 * k}" cy="${y + 2 * k}" r="${1.8 * k}" fill="${C.ink}"/>
  <path d="M${x - 5 * k} ${y + 9 * k}q${5 * k} ${4 * k} ${10 * k} 0" fill="none" stroke="${C.ink}" stroke-width="${1.6 * k}" stroke-linecap="round"/>
  ${hair}
</g>`;
}
const svg = (w, h, title, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title>${inner}</svg>`;
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Noto Sans JP,system-ui,sans-serif" font-size="${o.s || 12}" font-weight="${o.w || 700}" fill="${o.c || C.ink}"${o.a ? ` text-anchor="${o.a}"` : ''}>${t}</text>`;
const pill = (x, y, w, t, bg, fg = C.ink) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${bg}"/>${T(x + w / 2, y + 16.5, t, { s: 12, c: fg, a: 'middle' })}`;
const jobMark = (x, y, r = 9) => `<rect x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" rx="${r * 0.45}" fill="${C.wh}" stroke="${C.job}" stroke-width="1.5"/><path d="M${x - r * 0.45} ${y - r * 0.05}q${r * 0.45} ${r * 0.55} ${r * 0.9} 0" fill="none" stroke="${C.job}" stroke-width="${r * 0.2}" stroke-linecap="round"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.11}" fill="${C.job}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.11}" fill="${C.job}"/>`;

// 1. Phỏng vấn online trên app BIGLIGHT JOB (laptop, 3 ô video: 企業さま・本人・通訳)
function interview() {
  return svg(600, 430, 'BIGLIGHT JOB アプリのビデオ通話で行うオンライン面接のイメージ', `
  <circle cx="300" cy="215" r="200" fill="${C.orS}"/>
  <circle cx="520" cy="70" r="34" fill="${C.li}" opacity=".55"/><circle cx="70" cy="360" r="26" fill="${C.te}" opacity=".6"/>
  <!-- laptop -->
  <rect x="92" y="52" width="416" height="270" rx="18" fill="${C.ink}"/>
  <rect x="106" y="66" width="388" height="242" rx="8" fill="${C.wh}"/>
  <path d="M60 322h480l-26 30H86z" fill="#c9c3b8"/><rect x="250" y="322" width="100" height="8" rx="4" fill="#a9a296"/>
  <!-- app bar -->
  <rect x="106" y="66" width="388" height="34" rx="8" fill="${C.wh}"/><line x1="106" y1="100" x2="494" y2="100" stroke="${C.grey}"/>
  ${jobMark(124, 83)}${T(140, 88, 'BIGLIGHT', { s: 12.5, w: 800 })}${T(203, 88, 'JOB', { s: 12.5, w: 800, c: C.job })}
  <circle cx="404" cy="83" r="4" fill="${C.job}"/>${T(413, 87.5, '面接中 12:04', { s: 11, w: 700, c: C.job })}
  <!-- tile lớn: 企業さま -->
  <rect x="116" y="110" width="250" height="150" rx="10" fill="${C.blS}"/>
  ${person(241, 165, 1.05, { shirt: '#3c5566', tie: C.bl, skin: C.skin1 })}
  <rect x="124" y="234" width="78" height="20" rx="10" fill="${C.ink}" opacity=".78"/>${T(163, 248, '受入れ企業さま', { s: 10.5, c: C.wh, a: 'middle' })}
  <!-- tile nhỏ: 本人 -->
  <rect x="374" y="110" width="110" height="72" rx="10" fill="${C.orS}"/>
  <g transform="translate(429 128) scale(.55) translate(-429 -128)">${person(429, 128, 1, { shirt: C.or, skin: C.skin2 })}</g>
  <rect x="380" y="160" width="40" height="17" rx="8.5" fill="${C.ink}" opacity=".78"/>${T(400, 172, '本人', { s: 10, c: C.wh, a: 'middle' })}
  <!-- tile nhỏ: 通訳 BIGLIGHT -->
  <rect x="374" y="188" width="110" height="72" rx="10" fill="#eaf6e0"/>
  <g transform="translate(429 206) scale(.55) translate(-429 -206)">${person(429, 206, 1, { shirt: C.te, hairStyle: 'bob', skin: C.skin1 })}</g>
  <path d="M410 202a19 19 0 0 1 38 0" fill="none" stroke="${C.ink}" stroke-width="2.5"/><rect x="406" y="200" width="6" height="10" rx="3" fill="${C.ink}"/>
  <rect x="380" y="238" width="40" height="17" rx="8.5" fill="${C.ink}" opacity=".78"/>${T(400, 250, '通訳', { s: 10, c: C.wh, a: 'middle' })}
  <!-- thanh điều khiển -->
  <circle cx="256" cy="284" r="13" fill="${C.grey}"/><rect x="252" y="277" width="8" height="12" rx="4" fill="${C.ink}"/>
  <circle cx="300" cy="284" r="13" fill="${C.job}"/><path d="M292 285q8-6 16 0" fill="none" stroke="${C.wh}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="344" cy="284" r="13" fill="${C.grey}"/><rect x="337" y="279" width="11" height="10" rx="2" fill="${C.ink}"/><path d="M348 282l5-3v10l-5-3z" fill="${C.ink}"/>
  <!-- bong bóng phụ đề -->
  <g transform="translate(20 120)"><rect width="116" height="52" rx="16" fill="${C.wh}" stroke="${C.ink}" stroke-width="2"/>${T(58, 22, 'Xin chào!', { s: 12, a: 'middle', c: C.bl })}${T(58, 40, 'こんにちは', { s: 12, a: 'middle' })}</g>
  ${pill(470, 330, 104, '通訳が同席', C.li)}${pill(26, 300, 112, '海外からでも', C.bl)}`);
}

// 2. Hướng dẫn trực tiếp sau phỏng vấn (対面ガイダンス)
function guidance() {
  return svg(600, 400, '内定後に BIGLIGHT の担当者が対面で仕事と生活を説明するイメージ', `
  <circle cx="300" cy="210" r="185" fill="${C.blS}"/>
  <rect x="150" y="40" width="300" height="170" rx="14" fill="${C.wh}" stroke="${C.ink}" stroke-width="3"/>
  ${T(170, 74, '入社までの流れ', { s: 17, w: 900 })}
  <circle cx="182" cy="104" r="12" fill="${C.or}"/>${T(182, 109, '1', { s: 13, a: 'middle', w: 900 })}${T(202, 109, '仕事の内容・1日の流れ', { s: 13, w: 500 })}
  <circle cx="182" cy="136" r="12" fill="${C.bl}"/>${T(182, 141, '2', { s: 13, a: 'middle', w: 900 })}${T(202, 141, '給与・手取り・休み', { s: 13, w: 500 })}
  <circle cx="182" cy="168" r="12" fill="${C.li}"/>${T(182, 173, '3', { s: 13, a: 'middle', w: 900 })}${T(202, 173, '住まい・生活のルール', { s: 13, w: 500 })}
  <line x1="300" y1="210" x2="300" y2="250" stroke="${C.ink}" stroke-width="3"/>
  ${person(470, 200, 1.2, { shirt: C.or, hairStyle: 'bob' })}
  <path d="M440 245l-30-40" stroke="${C.skin1}" stroke-width="9" stroke-linecap="round"/>
  <rect x="60" y="300" width="480" height="16" rx="8" fill="#c9c3b8"/>
  ${person(170, 262, 1, { shirt: C.te, skin: C.skin2 })}${person(280, 262, 1, { shirt: C.co, skin: C.skin3 })}
  ${pill(40, 40, 96, '母国語で', C.or)}${pill(468, 330, 100, '対面で説明', C.li)}`);
}

// 3. Test tại công trường (現場での実技確認)
function onsite() {
  return svg(600, 400, '建設や製造の現場で実技を確認するイメージ', `
  <circle cx="300" cy="200" r="190" fill="${C.orS}"/>
  <!-- giàn giáo -->
  <g stroke="${C.or}" stroke-width="8" stroke-linecap="round"><line x1="70" y1="60" x2="70" y2="320"/><line x1="200" y1="60" x2="200" y2="320"/><line x1="70" y1="110" x2="200" y2="110"/><line x1="70" y1="200" x2="200" y2="200"/></g>
  <g stroke="${C.or}" stroke-width="4" opacity=".6"><line x1="70" y1="110" x2="200" y2="200"/><line x1="200" y1="110" x2="70" y2="200"/></g>
  <rect x="40" y="318" width="520" height="14" rx="7" fill="#c9c3b8"/>
  <!-- người lao động: mũ vàng, cầm thước -->
  ${person(270, 180, 1.25, { shirt: C.bl, helmet: '#ffd23f', skin: C.skin2 })}
  <rect x="300" y="226" width="70" height="12" rx="3" fill="${C.li}" transform="rotate(-18 300 226)"/>
  <g stroke="${C.ink}" stroke-width="1.5" transform="rotate(-18 300 226)"><line x1="310" y1="226" x2="310" y2="232"/><line x1="322" y1="226" x2="322" y2="232"/><line x1="334" y1="226" x2="334" y2="232"/><line x1="346" y1="226" x2="346" y2="232"/><line x1="358" y1="226" x2="358" y2="232"/></g>
  <!-- nhân viên BIGLIGHT: mũ trắng, bảng kiểm -->
  ${person(450, 190, 1.15, { shirt: '#dfe5e8', helmet: C.wh, skin: C.skin1 })}
  <rect x="396" y="232" width="60" height="78" rx="6" fill="${C.wh}" stroke="${C.ink}" stroke-width="2.5"/>
  <rect x="416" y="226" width="20" height="10" rx="3" fill="${C.ink}"/>
  <g fill="none" stroke="${C.li}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M404 252l5 5 9-10"/><path d="M404 274l5 5 9-10"/></g>
  <g stroke="${C.grey}" stroke-width="4" stroke-linecap="round"><line x1="424" y1="252" x2="446" y2="252"/><line x1="424" y1="274" x2="446" y2="274"/><line x1="424" y1="296" x2="446" y2="296"/></g>
  <rect x="403" y="290" width="12" height="12" rx="2" fill="none" stroke="${C.ink}" stroke-width="2"/>
  <!-- bóng nói OK -->
  <g transform="translate(470 72)"><rect width="96" height="46" rx="16" fill="${C.wh}" stroke="${C.ink}" stroke-width="2"/><path d="M24 46l-6 14 18-14" fill="${C.wh}" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/><rect x="20" y="44" width="18" height="4" fill="${C.wh}"/>${T(48, 30, 'できた！', { s: 14, a: 'middle', w: 900, c: C.or })}</g>
  ${pill(40, 30, 120, '担当者が同行', C.bl)}${pill(470, 346, 100, '安全を確認', C.li)}`);
}

// 4. 入国・生活の立ち上げ
function life() {
  return svg(600, 400, '空港の出迎えから住まい・役所の手続きまで生活の立ち上げを支えるイメージ', `
  <circle cx="300" cy="210" r="185" fill="#eaf6e0"/>
  <path d="M80 90l70-14 40-40 14 4-22 44 48-8 12-18 10 2-6 26 18 16-8 6-22-12-44 26-6 40-14-2-2-38-70 6z" fill="${C.bl}" opacity=".9" transform="translate(-10 0) scale(.9)"/>
  <!-- nhà -->
  <path d="M320 150l100-80 100 80z" fill="${C.co}"/><rect x="336" y="150" width="168" height="140" fill="${C.wh}" stroke="${C.ink}" stroke-width="3"/>
  <rect x="404" y="210" width="34" height="80" rx="4" fill="${C.or}"/><circle cx="430" cy="252" r="3" fill="${C.ink}"/>
  <rect x="352" y="170" width="38" height="34" rx="4" fill="${C.blS}" stroke="${C.ink}" stroke-width="2"/><rect x="452" y="170" width="38" height="34" rx="4" fill="${C.blS}" stroke="${C.ink}" stroke-width="2"/>
  <rect x="40" y="300" width="520" height="14" rx="7" fill="#c9c3b8"/>
  ${person(210, 200, 1.15, { shirt: C.or, skin: C.skin2 })}
  <!-- vali -->
  <rect x="130" y="236" width="44" height="64" rx="8" fill="${C.te}" stroke="${C.ink}" stroke-width="2.5"/><path d="M142 236v-12h20v12" fill="none" stroke="${C.ink}" stroke-width="3"/>
  <!-- chìa khoá -->
  <g transform="translate(262 220) rotate(-30)"><circle r="12" fill="none" stroke="${C.ink}" stroke-width="4"/><rect x="10" y="-3" width="34" height="6" rx="3" fill="${C.ink}"/><rect x="34" y="2" width="5" height="9" fill="${C.ink}"/></g>
  ${pill(330, 326, 110, '住まいの準備', C.or)}${pill(452, 326, 108, '役所に同行', C.bl)}${pill(56, 326, 120, '空港で出迎え', C.li)}`);
}

// 5. 24時間サポート (điện thoại + chat + đồng hồ/trăng)
function support24() {
  return svg(600, 420, '24時間いつでもアプリと電話で母国語の相談ができるイメージ', `
  <circle cx="300" cy="215" r="195" fill="${C.blS}"/>
  <circle cx="480" cy="90" r="56" fill="#28435a"/><path d="M492 60a34 34 0 1 0 22 56a28 28 0 1 1-22-56z" fill="#ffd23f"/>
  <circle cx="500" cy="150" r="3" fill="${C.wh}"/><circle cx="452" cy="124" r="2" fill="${C.wh}"/>
  <!-- điện thoại -->
  <rect x="200" y="40" width="200" height="350" rx="32" fill="${C.ink}"/><rect x="212" y="54" width="176" height="322" rx="22" fill="${C.wh}"/>
  <rect x="268" y="62" width="64" height="10" rx="5" fill="${C.ink}"/>
  <image href="/img/icon-portal.png" x="222" y="86" width="20" height="20"/>${T(248, 101, 'BIGLIGHT 担当', { s: 12 })}<circle cx="366" cy="96" r="5" fill="${C.li}"/>
  <line x1="212" y1="116" x2="388" y2="116" stroke="${C.grey}"/>
  ${T(300, 138, '02:14', { s: 10, a: 'middle', c: '#8a949b', w: 500 })}
  <rect x="222" y="148" width="132" height="44" rx="14" fill="${C.orS}"/>${T(232, 166, 'Em bị sốt cao,', { s: 11, w: 500 })}${T(232, 183, 'phải làm sao ạ?', { s: 11, w: 500 })}
  <rect x="250" y="202" width="128" height="62" rx="14" fill="${C.bl}"/>${T(260, 221, 'Đã gọi bệnh viện', { s: 11, w: 500, c: C.ink })}${T(260, 238, 'gần nhà, 15 phút', { s: 11, w: 500, c: C.ink })}${T(260, 255, 'nữa anh đến đón.', { s: 11, w: 500, c: C.ink })}
  <rect x="222" y="274" width="112" height="28" rx="14" fill="${C.orS}"/>${T(232, 293, 'Cảm ơn anh!', { s: 11, w: 500 })}
  <rect x="222" y="330" width="156" height="32" rx="16" fill="${C.cream}" stroke="${C.grey}"/><circle cx="362" cy="346" r="10" fill="${C.job}"/>
  <!-- đồng hồ -->
  <circle cx="110" cy="130" r="58" fill="${C.wh}" stroke="${C.ink}" stroke-width="4"/>
  <g stroke="${C.ink}" stroke-width="3" stroke-linecap="round"><line x1="110" y1="130" x2="110" y2="96"/><line x1="110" y1="130" x2="134" y2="142"/></g><circle cx="110" cy="130" r="5" fill="${C.or}"/>
  ${T(110, 168, '24h', { s: 15, a: 'middle', w: 900, c: C.or })}
  ${pill(48, 214, 124, '夜間・休日も', C.or)}${pill(430, 300, 140, '母国語で相談', C.li)}${pill(430, 336, 140, '会社にも共有', C.te)}`);
}

// 6. 定期面談
function mendan() {
  return svg(600, 400, '3か月に1回以上の定期面談のイメージ', `
  <circle cx="300" cy="210" r="185" fill="${C.orS}"/>
  <rect x="380" y="50" width="160" height="150" rx="14" fill="${C.wh}" stroke="${C.ink}" stroke-width="3"/>
  <rect x="380" y="50" width="160" height="38" rx="14" fill="${C.co}"/><rect x="380" y="72" width="160" height="16" fill="${C.co}"/>
  ${T(460, 76, '定期面談', { s: 14, a: 'middle', w: 900 })}
  ${[0, 1, 2, 3].map((i) => `<rect x="${396 + (i % 2) * 70}" y="${102 + Math.floor(i / 2) * 46}" width="58" height="36" rx="8" fill="${i === 0 ? C.li : C.cream}" stroke="${C.grey}"/>${T(425 + (i % 2) * 70, 125 + Math.floor(i / 2) * 46, ['1月', '4月', '7月', '10月'][i], { s: 12, a: 'middle' })}`).join('')}
  <rect x="70" y="282" width="400" height="16" rx="8" fill="#c9c3b8"/>
  ${person(150, 210, 1.15, { shirt: C.te, skin: C.skin2 })}${person(380, 210, 1.15, { shirt: C.or, hairStyle: 'bob' })}
  <g transform="translate(200 120)"><rect width="128" height="44" rx="16" fill="${C.wh}" stroke="${C.ink}" stroke-width="2"/>${T(64, 28, '困っていることは？', { s: 12, a: 'middle' })}</g>
  ${pill(60, 330, 150, '3か月に1回以上', C.li)}${pill(222, 330, 140, '企業さまへ報告', C.bl)}`);
}

module.exports = { interview, guidance, onsite, life, support24, mendan };
