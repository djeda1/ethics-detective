/* Графика «Этического детектива»: портреты персонажей и фоны сцен, нарисованные в SVG.
   ART.portrait(id, mood) — свидетель или подозреваемый; ART.scene(kind) — фон места.
   mood: neutral | smile | frown | smug | shock | grin */
window.ART = (() => {
let uid = 0;
const nid = p => p + (++uid);

/* ───────── персонажи ───────── */
const P = {
  kant:      { skin:'#efc9a8', hair:'wig', hc:'#ebe7df', cloth:'coat18', cc:'#2f3e66' },
  aristotle: { skin:'#d9a77c', hair:'curly', hc:'#cfcac0', beard:'full', bc:'#cfcac0', cloth:'toga', cc:'#ddd3bc' },
  mill:      { skin:'#eec6a2', hair:'sides', hc:'#6b5a4a', cloth:'victorian', cc:'#23222b' },
  fromm:     { skin:'#e9bf98', hair:'receding', hc:'#9b9b9b', glasses:'rect', cloth:'suit', cc:'#4a4f5a' },
  aristipp:  { skin:'#c99266', hair:'curly', hc:'#3b2a1e', beard:'short', bc:'#3b2a1e', hat:'laurel', cloth:'toga', cc:'#7b4a8a' },
  frankl:    { skin:'#e8bd96', hair:'receding', hc:'#3a3a3a', glasses:'rect', cloth:'suit', cc:'#3b4350' },
  rawls:     { skin:'#efc7a4', hair:'short', hc:'#7a6a5a', cloth:'suit', cc:'#5a5f6b' },
  hobbes:    { skin:'#e9c09c', hair:'long', hc:'#e4e0d8', mus:'thin', beard:'goatee', bc:'#e4e0d8', cloth:'collar', cc:'#1f1d22' },
  locke:     { skin:'#ecc49f', hair:'long', hc:'#6b4a32', cloth:'collar', cc:'#2a2420' },
  rousseau:  { skin:'#edc6a2', hair:'wig', hc:'#cfc8bd', cloth:'coat18', cc:'#7a3b2e' },
  hume:      { skin:'#f0c8a4', hair:'wig', hc:'#e2ddd4', w:1.13, cloth:'coat18', cc:'#8a6a3a' },
  descartes: { skin:'#e6bb94', hair:'long', hc:'#2a2018', mus:'thin', beard:'goatee', bc:'#2a2018', cloth:'collar', cc:'#1d1b20' },
  schopen:   { skin:'#efc8a6', hair:'wild', hc:'#f2f0ec', cloth:'victorian', cc:'#24232b' },
  nietzsche: { skin:'#e8bf99', hair:'swept', hc:'#4a3a2a', mus:'big', mc:'#4a3a2a', cloth:'suit', cc:'#2a2a2e' },
  camus:     { skin:'#dcae86', hair:'slick', hc:'#1e1a18', cloth:'trench', cc:'#a88b5c' },
  cherny:    { skin:'#ecc4a0', hair:'long', hc:'#4a3a2a', glasses:'round', beard:'short', bc:'#4a3a2a', cloth:'suit', cc:'#2e2a26' },
  tolstoy:   { skin:'#e9bf9c', hair:'sides', hc:'#eeece6', beard:'long', bc:'#eeece6', mus:'big', mc:'#eeece6', cloth:'rubakha', cc:'#d8d2c2' },
  gandhi:    { skin:'#a8774f', hair:'bald', glasses:'round', mus:'thin', mc:'#e8e8e8', cloth:'dhoti', cc:'#f1ede2' },
  hippo:     { skin:'#d4a079', hair:'sides', hc:'#eeeae2', beard:'full', bc:'#eeeae2', cloth:'toga', cc:'#efe9db' },
  potter:    { skin:'#efc7a4', hair:'short', hc:'#a8a8a8', glasses:'rect', cloth:'labcoat', cc:'#f4f4f2' },
  code:      { skin:'#e6bd98', hair:'slick', hc:'#2b2b2b', glasses:'rect', cloth:'suit', cc:'#3a3f4a', badge:1 },
  care:      { skin:'#e9bf9c', hair:'bun', hc:'#6b3a2a', fem:1, cloth:'cardigan', cc:'#c2255c' },
  // подозреваемые
  s_c1:      { skin:'#e9c5a6', hair:'sides', hc:'#9a9a9a', hat:'tophat', monocle:1, mus:'thin', mc:'#9a9a9a', cloth:'suit', cc:'#1a1a1e', tie:'#7a1d1d' },
  s_c2:      { skin:'#e6bf9a', hair:'slick', hc:'#151515', glasses:'rect', cloth:'suit', cc:'#2e3a52', tie:'#c9a227' },
  s_c3:      { skin:'#eed9c8', hair:'short', hc:'#1b1b1b', hat:'beret', beard:'goatee', bc:'#1b1b1b', cloth:'turtleneck', cc:'#141416' },
  s_c4:      { skin:'#e9b993', hair:'sides', hc:'#5a4a3a', w:1.16, mus:'big', mc:'#5a4a3a', cloth:'suit', cc:'#3a2e22', tie:'#e0b21b' },
  s_c5:      { skin:'#8fbf6a', hair:'hood', ears:'point', cloth:'hoodie', cc:'#3d3a4f' },
  det:       { skin:'#e6bd98', hair:'short', hc:'#2a2018', hat:'fedora', cloth:'trench', cc:'#8a7350' }
};

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), f = c => Math.max(0, Math.min(255, Math.round(c + (k < 0 ? c * k : (255 - c) * k))));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(c => c.toString(16).padStart(2, '0')).join('');
}

function portrait(id, mood = 'neutral', accent = '#e03131') {
  const o = P[id] || P.rawls, sk = o.skin, sd = shade(sk, -.2), hc = o.hc || '#333', cc = o.cc, cd = shade(cc, -.3);
  const rx = 39 * (o.w || 1), L = 100 - rx, R = 100 + rx;
  let back = '', cloth = '', head = '', face = '', front = '';
  // одежда
  const base = `<path d="M10 240 Q14 180 70 166 L130 166 Q186 180 190 240Z" fill="${cc}"/>`;
  const tie = o.tie || accent;
  switch (o.cloth) {
    case 'suit': cloth = base + `<path d="M82 166 L100 206 L118 166Z" fill="#f2efe9"/><path d="M95 174 L105 174 L108 214 L100 224 L92 214Z" fill="${tie}"/><path d="M82 166 L94 214 L72 240 M118 166 L106 214 L128 240" stroke="${cd}" stroke-width="3" fill="none"/>` +
      (o.badge ? `<circle cx="146" cy="205" r="9" fill="#d4a72c" stroke="#8a6a14" stroke-width="2"/><path d="M146 199 l2 4 4 .5 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.5z" fill="#8a6a14"/>` : ''); break;
    case 'trench': cloth = `<path d="M10 240 Q12 178 68 164 L132 164 Q188 178 190 240Z" fill="${cc}"/><path d="M84 164 L100 200 L116 164Z" fill="#2a2a2e"/><path d="M68 164 L96 216 L78 240 M132 164 L104 216 L122 240" stroke="${cd}" stroke-width="5" fill="none"/><path d="M60 170 L82 196 L70 204Z M140 170 L118 196 L130 204Z" fill="${shade(cc, .12)}"/>`; break;
    case 'coat18': cloth = base + `<path d="M84 164 Q100 206 116 164 Q114 192 100 200 Q86 192 84 164Z" fill="#f6f3ec"/><path d="M90 178 q10 8 20 0 M92 188 q8 6 16 0" stroke="#d8d2c4" stroke-width="2" fill="none"/><circle cx="76" cy="212" r="3" fill="#d4a72c"/><circle cx="74" cy="228" r="3" fill="#d4a72c"/><circle cx="124" cy="212" r="3" fill="#d4a72c"/><circle cx="126" cy="228" r="3" fill="#d4a72c"/>`; break;
    case 'victorian': cloth = base + `<path d="M84 162 L100 196 L116 162Z" fill="#f2efe9"/><path d="M80 160 L92 176 L100 168 L108 176 L120 160" fill="#fff" stroke="#ddd" stroke-width="1"/><path d="M90 172 L100 177 L110 172 L110 182 L100 177 L90 182Z" fill="#111"/><path d="M84 162 L94 214 L74 240 M116 162 L106 214 L126 240" stroke="${cd}" stroke-width="3" fill="none"/>`; break;
    case 'collar': cloth = base + `<path d="M64 168 Q100 196 136 168 L140 184 Q100 214 60 184Z" fill="#f4f1ea" stroke="#d8d2c4" stroke-width="1.5"/>`; break;
    case 'toga': cloth = base + `<path d="M30 206 Q100 192 168 168 L182 200 Q100 214 34 232Z" fill="${cd}" opacity=".45"/><path d="M60 180 Q100 200 150 172" stroke="${cd}" stroke-width="2" fill="none" opacity=".5"/>`; break;
    case 'turtleneck': cloth = base + `<path d="M78 150 L122 150 L124 176 Q100 184 76 176Z" fill="${shade(cc, .08)}"/><path d="M80 160 h40 M80 168 h40" stroke="${shade(cc, .18)}" stroke-width="1.5"/>`; break;
    case 'hoodie': cloth = base + `<path d="M74 168 Q100 192 126 168" stroke="${cd}" stroke-width="5" fill="none"/><path d="M90 178 L88 214 M110 178 L112 214" stroke="#ddd" stroke-width="2.5"/><circle cx="88" cy="216" r="3" fill="#ddd"/><circle cx="112" cy="216" r="3" fill="#ddd"/>`; break;
    case 'labcoat': cloth = base + `<path d="M84 164 L100 200 L116 164Z" fill="#7aa6c9"/><path d="M95 172 L105 172 L107 206 L100 214 L93 206Z" fill="${accent}"/><path d="M84 164 L96 220 L80 240 M116 164 L104 220 L120 240" stroke="#c9c9c4" stroke-width="3" fill="none"/><rect x="128" y="200" width="22" height="14" rx="2" fill="#e8e8e2" stroke="#c9c9c4"/><path d="M134 192 v22" stroke="#3b5bdb" stroke-width="3"/>`; break;
    case 'rubakha': cloth = base + `<path d="M100 168 L100 200" stroke="${cd}" stroke-width="2"/><path d="M10 226 Q100 236 190 226 L190 234 Q100 244 10 234Z" fill="#5a3e28"/>`; break;
    case 'dhoti': cloth = `<path d="M10 240 Q14 180 70 166 L130 166 Q186 180 190 240Z" fill="${sd}"/><path d="M40 240 Q60 180 120 166 Q170 176 186 240Z" fill="${cc}"/><path d="M120 166 Q100 210 60 240" stroke="#d8d2c2" stroke-width="3" fill="none"/>`; break;
    case 'cardigan': cloth = base + `<path d="M80 166 Q100 196 120 166 L114 240 L86 240Z" fill="#f3e9df"/><path d="M84 168 L92 240 M116 168 L108 240" stroke="${cd}" stroke-width="3"/><circle cx="96" cy="214" r="2.5" fill="${cd}"/><circle cx="104" cy="228" r="2.5" fill="${cd}"/><circle cx="100" cy="186" r="4" fill="#d4a72c"/>`; break;
    default: cloth = base;
  }
  // волосы сзади
  if (o.hair === 'long') back += `<path d="M${L - 4} 100 Q${L - 12} 152 ${L} 176 L${R} 176 Q${R + 12} 152 ${R + 4} 100Z" fill="${hc}"/>`;
  if (o.hair === 'wig') back += [[L - 2, 90], [L - 2, 110], [R + 2, 90], [R + 2, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${hc}" stroke="${shade(hc, -.12)}" stroke-width="2"/>`).join('') + `<path d="M94 132 Q100 150 106 132" fill="${hc}"/>`;
  if (o.hair === 'hood') back += `<path d="M42 160 Q30 36 100 30 Q170 36 158 160Z" fill="${cc}"/>`;
  if (o.hair === 'bun') back += `<circle cx="100" cy="42" r="17" fill="${hc}"/>`;
  // голова
  const ear = o.ears === 'point'
    ? `<path d="M${L + 4} 92 L${L - 18} 76 L${L + 2} 116Z M${R - 4} 92 L${R + 18} 76 L${R - 2} 116Z" fill="${sk}" stroke="${sd}" stroke-width="2"/>`
    : `<ellipse cx="${L + 1}" cy="101" rx="7" ry="11" fill="${sd}"/><ellipse cx="${R - 1}" cy="101" rx="7" ry="11" fill="${sd}"/>`;
  head = `<path d="M86 122 L86 158 Q100 166 114 158 L114 122Z" fill="${sd}"/>${ear}<ellipse cx="100" cy="95" rx="${rx}" ry="47" fill="${sk}"/>
    <path d="M${R - 11} 58 Q${R + 7} 95 ${R - 11} 134 Q${R - 1} 95 ${R - 11} 58Z" fill="${accent}" opacity=".35"/>`;
  // лицо
  const worried = mood === 'shock' || mood === 'frown';
  const brow = o.fem ? 1.6 : 3.2, bc = o.hair === 'bald' ? '#555' : shade(o.hc || '#444', -.25);
  face += worried
    ? `<path d="M76 84 Q85 84 94 80 M106 80 Q115 84 124 84" stroke="${bc}" stroke-width="${brow}" stroke-linecap="round" fill="none"/>`
    : mood === 'smug' ? `<path d="M76 85 Q85 81 94 85 M106 82 Q115 76 124 80" stroke="${bc}" stroke-width="${brow}" stroke-linecap="round" fill="none"/>`
    : `<path d="M76 86 Q85 81 94 85 M106 85 Q115 81 124 86" stroke="${bc}" stroke-width="${brow}" stroke-linecap="round" fill="none"/>`;
  const ey = mood === 'shock' ? 4.8 : mood === 'smug' ? 2.2 : 3.6;
  face += `<ellipse cx="85" cy="97" rx="3.6" ry="${ey}" fill="#1e1a22"/><ellipse cx="115" cy="97" rx="3.6" ry="${ey}" fill="#1e1a22"/>`;
  if (o.fem) face += `<path d="M79 93 l-3 -3 M121 93 l3 -3" stroke="#1e1a22" stroke-width="1.6"/>`;
  face += `<path d="M100 99 Q95 112 99 116 Q103 118 107 115" stroke="${sd}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if (o.fem || mood === 'smile') face += `<ellipse cx="80" cy="113" rx="7" ry="4" fill="#e8788a" opacity=".25"/><ellipse cx="120" cy="113" rx="7" ry="4" fill="#e8788a" opacity=".25"/>`;
  const mc = o.fem ? '#b5485a' : shade(sk, -.45);
  const mouth = {
    smile: `<path d="M87 126 Q100 137 113 126" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    frown: `<path d="M88 132 Q100 123 112 132" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    smug:  `<path d="M89 129 Q103 133 114 123" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    shock: `<ellipse cx="100" cy="130" rx="6" ry="8" fill="#3a1e24"/>`,
    grin:  `<path d="M80 122 Q100 146 120 122Z" fill="#3a1e24"/><path d="M84 124 L116 124 L114 129 L86 129Z" fill="#fff"/>`,
    neutral: `<path d="M90 128 Q100 130 110 128" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  }[mood] || '';
  // борода и усы
  const bc2 = o.bc || hc, BD = {
    full:  `<path d="M${L + 1} 100 Q${L} 150 100 168 Q${R} 150 ${R - 1} 100 Q${R - 6} 120 124 124 Q100 116 76 124 Q${L + 6} 120 ${L + 1} 100Z" fill="${bc2}"/>`,
    long:  `<path d="M${L + 1} 100 Q${L - 4} 172 100 222 Q${R + 4} 172 ${R - 1} 100 Q${R - 6} 120 124 124 Q100 116 76 124 Q${L + 6} 120 ${L + 1} 100Z" fill="${bc2}"/><path d="M90 150 Q92 190 100 214 M110 150 Q108 190 100 214" stroke="${shade(bc2, -.12)}" stroke-width="2" fill="none"/>`,
    short: `<path d="M${L + 3} 104 Q${L + 4} 146 100 158 Q${R - 4} 146 ${R - 3} 104 Q${R - 8} 126 120 128 Q100 122 80 128 Q${L + 8} 126 ${L + 3} 104Z" fill="${bc2}" opacity=".92"/>`,
    goatee:`<path d="M90 134 Q100 160 110 134 Q100 140 90 134Z" fill="${bc2}"/>`
  };
  let beard = BD[o.beard] || '';
  const mcol = o.mc || hc;
  const mus = o.mus === 'big' ? `<path d="M76 122 Q100 106 124 122 Q129 136 115 129 Q100 121 85 129 Q71 136 76 122Z" fill="${mcol}"/>`
    : o.mus === 'thin' ? `<path d="M85 122 Q100 115 115 122" stroke="${mcol}" stroke-width="4" fill="none" stroke-linecap="round"/>` : '';
  // волосы спереди
  const H = {
    short:    `<path d="M${L + 1} 96 Q${L - 1} 44 100 44 Q${R + 1} 44 ${R - 1} 96 Q${R - 4} 70 116 62 Q96 72 ${L + 5} 80 Q${L + 2} 88 ${L + 1} 96Z" fill="${hc}"/>`,
    slick:    `<path d="M${L + 2} 92 Q${L + 1} 46 100 42 Q${R - 1} 44 ${R - 2} 92 Q${R - 6} 62 100 58 Q${L + 18} 58 ${L + 2} 92Z" fill="${hc}"/><path d="M84 50 Q104 52 126 64" stroke="${shade(hc, .25)}" stroke-width="2" fill="none"/>`,
    curly:    [[L + 3, 90], [L + 4, 72], [L + 14, 56], [86, 48], [100, 46], [114, 48], [R - 14, 56], [R - 4, 72], [R - 3, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${hc}"/>`).join(''),
    wig:      `<path d="M${L + 1} 94 Q${L + 1} 46 100 46 Q${R - 1} 46 ${R - 1} 94 Q${R - 8} 62 100 60 Q${L + 8} 62 ${L + 1} 94Z" fill="${hc}"/><path d="M78 56 Q100 50 122 56" stroke="${shade(hc, -.1)}" stroke-width="2" fill="none"/>`,
    long:     `<path d="M${L + 1} 100 Q${L - 2} 42 100 42 Q${R + 2} 42 ${R - 1} 100 Q${R - 4} 68 112 60 Q88 70 ${L + 4} 86Z" fill="${hc}"/>`,
    sides:    `<path d="M${L + 1} 108 Q${L - 4} 80 ${L + 8} 68 L${L + 10} 104Z M${R - 1} 108 Q${R + 4} 80 ${R - 8} 68 L${R - 10} 104Z" fill="${hc}"/>`,
    wild:     [[L - 4, 80, 17], [L - 9, 100, 15], [L + 2, 64, 12], [R + 4, 80, 17], [R + 9, 100, 15], [R - 2, 64, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hc}"/>`).join(''),
    swept:    `<path d="M${L + 1} 92 Q${L - 4} 34 104 34 Q${R + 6} 40 ${R - 1} 92 Q${R - 2} 60 100 56 Q${L + 12} 58 ${L + 1} 92Z" fill="${hc}"/>`,
    receding: `<path d="M${L + 2} 92 Q${L + 2} 50 100 48 Q${R - 2} 50 ${R - 2} 92 Q${R - 8} 72 ${R - 12} 64 Q100 56 ${L + 12} 64 Q${L + 8} 72 ${L + 2} 92Z" fill="${hc}" opacity=".85"/>`,
    bun:      `<path d="M${L + 1} 100 Q${L} 46 100 46 Q${R} 46 ${R - 1} 100 Q${R - 6} 66 100 62 Q${L + 6} 66 ${L + 1} 100Z" fill="${hc}"/>`,
    hood:     `<path d="M54 124 Q48 54 100 48 Q152 54 146 124" stroke="${shade(cc, -.35)}" stroke-width="9" fill="none"/>`,
    bald:     `<ellipse cx="88" cy="62" rx="12" ry="6" fill="#fff" opacity=".18"/>`
  };
  front += H[o.hair] || '';
  if (o.glasses === 'round') front += `<g stroke="#222" stroke-width="2.6" fill="#ffffff22"><circle cx="85" cy="97" r="10"/><circle cx="115" cy="97" r="10"/><path d="M95 96 Q100 92 105 96" fill="none"/></g>`;
  if (o.glasses === 'rect') front += `<g stroke="#1a1a1a" stroke-width="3" fill="#ffffff1a"><rect x="73" y="89" width="22" height="16" rx="3"/><rect x="105" y="89" width="22" height="16" rx="3"/><path d="M95 95 L105 95 M73 94 L${L + 2} 92 M127 94 L${R - 2} 92" fill="none"/></g>`;
  if (o.monocle) front += `<circle cx="115" cy="97" r="11" stroke="#d4a72c" stroke-width="2.5" fill="#ffffff26"/><path d="M126 100 Q136 140 128 170" stroke="#d4a72c" stroke-width="1.5" fill="none"/>`;
  if (o.hat === 'tophat') front += `<rect x="62" y="0" width="76" height="50" rx="3" fill="#111"/><rect x="62" y="36" width="76" height="9" fill="${o.tie || accent}"/><ellipse cx="100" cy="52" rx="54" ry="9" fill="#111"/>`;
  if (o.hat === 'fedora') front += `<path d="M64 62 Q60 16 100 14 Q140 16 136 62Z" fill="#2a2420"/><path d="M84 18 Q100 30 116 18" stroke="#16120f" stroke-width="4" fill="none"/><path d="M64 50 Q100 56 136 50 L137 60 Q100 66 63 60Z" fill="#7a1d1d"/><path d="M36 64 Q100 46 164 64 Q156 76 100 68 Q44 76 36 64Z" fill="#2a2420"/>`;
  if (o.hat === 'beret') front += `<path d="M50 62 Q56 28 104 30 Q150 32 146 58 Q100 70 50 62Z" fill="#111"/><circle cx="104" cy="28" r="4" fill="#111"/>`;
  if (o.hat === 'laurel') front += [...Array(7)].map((_, i) => { const a = Math.PI * (1.05 + i * .13), x = 100 + Math.cos(a) * 42, y = 76 + Math.sin(a) * 34;
    const b = Math.PI * (1.95 - i * .13), x2 = 100 + Math.cos(b) * 42, y2 = 76 + Math.sin(b) * 34;
    return `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" transform="rotate(${a * 57 + 60} ${x} ${y})" fill="#6a9a3a"/><ellipse cx="${x2}" cy="${y2}" rx="8" ry="4" transform="rotate(${b * 57 - 60} ${x2} ${y2})" fill="#6a9a3a"/>`; }).join('');
  const sweat = mood === 'shock' ? `<path d="M${R - 4} 70 q6 10 0 14 q-6 -4 0 -14Z M${L + 6} 78 q5 8 0 11 q-5 -3 0 -11Z" fill="#9bd3ff"/>` : '';
  return `<svg class="pt" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${o.hair === 'long' || o.hair === 'hood' ? `<g transform="translate(0 10)">${back}</g>` : ''}${cloth}<g transform="translate(0 10)">${o.hair === 'long' || o.hair === 'hood' ? '' : back}${head}${face}${beard}${mouth}${mus}${front}${sweat}</g></svg>`;
}

/* ───────── фоны сцен ───────── */
const KIND = { wallet:'stair', briefcase:'office', building:'ruins', coin:'meeting', compass:'roof', trees:'island', door:'door', camera:'street',
  pill:'pharm', flame:'chat', 'heart-handshake':'street', 'cloud-rain':'busstop', route:'cross', robot:'lab', speakerphone:'protest', school:'class',
  stethoscope:'hosp', bed:'ward', 'message-circle':'chat', flask:'lab', 'building-bank':'bank', book:'class', users:'meeting', mask:'hall', scale:'dorm' };
const RAINY = { street:1, busstop:1, cross:1, hub:1 };

const rnd = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
function skyline(y, col, seed = 7, lit = '#f6d77a') {
  const r = rnd(seed); let s = '', x = -20;
  while (x < 1620) { const w = 60 + r() * 110, h = 80 + r() * 260;
    s += `<rect x="${x}" y="${y - h}" width="${w}" height="${h + 400}" fill="${col}"/>`;
    for (let wy = y - h + 18; wy < y - 10; wy += 26) for (let wx = x + 10; wx < x + w - 14; wx += 22) if (r() > .72) s += `<rect x="${wx}" y="${wy}" width="9" height="13" fill="${lit}" opacity="${.35 + r() * .5}"/>`;
    x += w + 4 + r() * 10; }
  return s;
}
const grad = (id, a, b, v = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const glow = (id, c) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
function room(wall, floor, light = '#ffd9a0', lx = 800) {
  const g = nid('g'), f = nid('f');
  return `<defs>${glow(g, light)}${grad(f, floor, shade(floor, -.5))}</defs><rect width="1600" height="900" fill="${wall}"/>
    <rect y="0" width="1600" height="660" fill="url(#${g})" transform="translate(${lx - 800} -120) scale(1 1.1)" opacity=".8"/>
    <rect y="650" width="1600" height="250" fill="url(#${f})"/><rect y="640" width="1600" height="14" fill="${shade(wall, -.4)}"/>`;
}
const win = (x, y, w, h, night = 1) => { const id = nid('w');
  return `<defs>${grad(id, night ? '#0d1530' : '#9cc3e8', night ? '#2a2347' : '#e8d5b0')}</defs><rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" fill="#2a2030"/>
  <svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><rect width="${w}" height="${h}" fill="url(#${id})"/>${skyline(h, night ? '#141225' : '#7b8aa0', x | 0, night ? '#f6d77a' : '#cfd8e3')}</svg>
  <path d="M${x + w / 2} ${y} v${h} M${x} ${y + h / 2} h${w}" stroke="#2a2030" stroke-width="10"/>`; };
const blinds = (x, y, w, h) => { let s = `<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" fill="#2a2030"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2e2b8" opacity=".85"/>`;
  for (let i = y + 8; i < y + h; i += 22) s += `<rect x="${x}" y="${i}" width="${w}" height="10" fill="#6b5a48" opacity=".55"/>`; return s; };
const desk = (x, y, w, c = '#4a3426') => `<rect x="${x}" y="${y}" width="${w}" height="24" fill="${shade(c, .15)}"/><rect x="${x + 16}" y="${y + 24}" width="${w - 32}" height="${900 - y}" fill="${c}"/><rect x="${x + 30}" y="${y + 40}" width="${w / 2 - 50}" height="60" fill="${shade(c, -.2)}"/>`;
const monitor = (x, y, txt = '') => `<rect x="${x}" y="${y}" width="190" height="120" rx="8" fill="#16131c"/><rect x="${x + 10}" y="${y + 10}" width="170" height="100" fill="#3a5a8a"/>${txt}<rect x="${x + 85}" y="${y + 120}" width="20" height="28" fill="#16131c"/><rect x="${x + 55}" y="${y + 146}" width="80" height="8" rx="3" fill="#16131c"/>`;
const plant = (x, y) => `<path d="M${x} ${y} l-16 -70 M${x} ${y} l18 -80 M${x} ${y} l-40 -40 M${x} ${y} l40 -46 M${x} ${y} l2 -96" stroke="#3f7a3a" stroke-width="12" stroke-linecap="round"/><path d="M${x - 30} ${y} h60 l-8 60 h-44z" fill="#a0583a"/>`;
const door = (x, y, c = '#5a3a2a') => `<rect x="${x - 14}" y="${y - 14}" width="208" height="${654 - y}" fill="${shade(c, -.35)}"/><rect x="${x}" y="${y}" width="180" height="${640 - y}" fill="${c}"/><rect x="${x + 20}" y="${y + 24}" width="140" height="150" fill="none" stroke="${shade(c, -.2)}" stroke-width="5"/><rect x="${x + 20}" y="${y + 200}" width="140" height="${640 - y - 230}" fill="none" stroke="${shade(c, -.2)}" stroke-width="5"/><circle cx="${x + 150}" cy="${y + 200}" r="9" fill="#d4a72c"/>`;
const bulb = (x, y) => `<path d="M${x} 0 v${y}" stroke="#111" stroke-width="3"/><circle cx="${x}" cy="${y + 14}" r="14" fill="#ffe9a8"/><circle cx="${x}" cy="${y + 14}" r="60" fill="#ffe9a8" opacity=".12"/>`;
const chalk = (x, y, w, h, txt) => `<rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" fill="#7a5638"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2f4a3a"/>${txt}`;
const bed = (x, y) => `<rect x="${x}" y="${y}" width="460" height="70" rx="10" fill="#e9eef2"/><rect x="${x}" y="${y + 60}" width="460" height="30" fill="#b9c4cc"/><rect x="${x + 10}" y="${y - 30}" width="120" height="44" rx="18" fill="#fff"/><path d="M${x} ${y + 90} v80 M${x + 460} ${y + 90} v80" stroke="#8a96a0" stroke-width="10"/><rect x="${x - 14}" y="${y - 70}" width="14" height="250" fill="#8a96a0"/>`;
const tape = (y) => `<g transform="rotate(-4 800 ${y})"><rect x="-50" y="${y}" width="1700" height="34" fill="#ffd43b"/>${[...Array(10)].map((_, i) => `<text x="${i * 190 - 20}" y="${y + 25}" font-family="Oswald,sans-serif" font-size="20" font-weight="700" fill="#111">НЕ ПЕРЕСЕКАТЬ</text>`).join('')}</g>`;
const lamp = (x, y, h = 300) => `<rect x="${x - 6}" y="${y}" width="12" height="${h}" fill="#1c1a22"/><path d="M${x - 40} ${y} q40 -40 80 0z" fill="#2a2632"/><circle cx="${x}" cy="${y + 6}" r="10" fill="#ffe9a8"/><path d="M${x - 30} ${y + 6} L${x - 160} ${y + h} L${x + 160} ${y + h} L${x + 30} ${y + 6}Z" fill="#ffe9a8" opacity=".09"/>`;

function scene(kind) {
  const W = '<rect width="1600" height="900" fill="#000" opacity="0"/>';
  let s = '';
  switch (kind) {
    case 'hub': s = room('#2b1e2e', '#3a2a22', '#ffcf80', 1250) +
      [...Array(24)].map((_, i) => `<rect x="${i * 68}" y="0" width="30" height="640" fill="#000" opacity=".08"/>`).join('') +
      win(110, 120, 380, 400) + `<rect x="80" y="520" width="440" height="20" fill="#3a2a30"/>` + lamp(1350, 360, 280) + desk(900, 640, 700, '#3a2618') +
      `<rect x="1280" y="610" width="70" height="34" fill="#5a4a3a"/><rect x="1160" y="616" width="90" height="26" fill="#d8cfb8" transform="rotate(-6 1200 630)"/>
       <g transform="translate(560 520)"><path d="M-60 380 Q-70 200 0 180 Q70 200 60 380Z" fill="#141018"/><ellipse cx="0" cy="150" rx="40" ry="46" fill="#141018"/><path d="M-80 130 Q0 110 80 130 L56 118 Q50 76 0 74 Q-50 76 -56 118Z" fill="#0c0a10"/></g>`; break;
    case 'stair': s = room('#5d7a5a', '#6b625a', '#ffe7a8', 900) + `<rect width="1600" height="300" fill="#d9d2b8"/><rect y="300" width="1600" height="10" fill="#3d5a3a"/>` +
      [...Array(9)].map((_, i) => `<rect x="${980 + i * 70}" y="${640 - i * 62}" width="${700}" height="62" fill="${i % 2 ? '#7a7066' : '#857a70'}"/>`).join('') +
      `<path d="M980 560 L1600 60" stroke="#2a2a2a" stroke-width="8"/>` + [...Array(4)].map((_, i) => `<rect x="${220 + i * 92}" y="360" width="80" height="60" fill="#5a5a62" stroke="#3a3a42" stroke-width="3"/><rect x="${236 + i * 92}" y="376" width="48" height="6" fill="#222"/>`).join('') +
      [...Array(4)].map((_, i) => `<rect x="${220 + i * 92}" y="428" width="80" height="60" fill="#5a5a62" stroke="#3a3a42" stroke-width="3"/>`).join('') + bulb(640, 120) +
      `<g transform="translate(700 690)"><rect width="120" height="70" rx="10" fill="#6b3d22"/><rect x="0" y="0" width="120" height="30" rx="10" fill="#7a4a2a"/><rect x="88" y="22" width="18" height="18" rx="3" fill="#d4a72c"/></g>
       <circle cx="1500" cy="70" r="18" fill="#111"/><circle cx="1500" cy="70" r="7" fill="#e03131"/>`; break;
    case 'office': case 'meeting': s = room('#c9c0b0', '#6b5a48', '#fff2d0', 800) + blinds(140, 120, 420, 320) +
      (kind === 'meeting'
        ? `<rect x="700" y="130" width="560" height="300" fill="#f4f4f0" stroke="#aaa" stroke-width="8"/><path d="M740 380 L840 300 L940 330 L1060 220 L1200 180" stroke="#e03131" stroke-width="8" fill="none"/><text x="740" y="190" font-family="PT Mono,monospace" font-size="34" fill="#3b5bdb">ГРАНТ: 300 000 ₽</text>` + desk(260, 640, 1080, '#5a3e2a')
        : monitor(840, 470) + desk(620, 640, 760, '#5a3e2a') + plant(1460, 640) + `<rect x="880" y="140" width="320" height="220" fill="#f4efe2" stroke="#7a6a5a" stroke-width="10"/><path d="M900 330 L960 260 L1010 300 L1080 200 L1180 240" stroke="#2b8a3e" stroke-width="7" fill="none"/>`); break;
    case 'ruins': { const g = nid('s'); s = `<defs>${grad(g, '#3a2a4a', '#e8865a')}</defs><rect width="1600" height="900" fill="url(#${g})"/>` + skyline(600, '#2a1e30', 3, '#ffb070') +
      `<path d="M520 640 L520 260 L700 200 L760 300 L820 230 L900 330 L1000 250 L1080 640Z" fill="#5a4a48"/>` + [...Array(5)].map((_, i) => [...Array(4)].map((_, j) => `<rect x="${560 + j * 120}" y="${300 + i * 66}" width="60" height="40" fill="#1a1418"/>`).join('')).join('') +
      `<path d="M600 640 L640 560 L720 600 L800 520 L880 590 L960 540 L1040 640Z" fill="#7a6a60"/><rect y="640" width="1600" height="260" fill="#3a3030"/>` + tape(700) +
      `<path d="M300 760 l30 -100 l30 100z M1260 760 l30 -100 l30 100z" fill="#f76707"/><rect x="306" y="700" width="48" height="12" fill="#fff"/><rect x="1266" y="700" width="48" height="12" fill="#fff"/>`; break; }
    case 'roof': { const g = nid('s'); s = `<defs>${grad(g, '#05081a', '#2a2a5a')}</defs><rect width="1600" height="900" fill="url(#${g})"/>` +
      [...Array(80)].map((_, i) => { const r = rnd(i + 3); return `<circle cx="${r() * 1600}" cy="${r() * 420}" r="${r() * 2 + .6}" fill="#fff" opacity="${r() * .8 + .2}"/>`; }).join('') +
      `<circle cx="1240" cy="170" r="70" fill="#f4ecd0"/><circle cx="1270" cy="150" r="66" fill="#0c1030"/>` + skyline(720, '#121027', 11) +
      `<rect y="700" width="1600" height="200" fill="#1c1a24"/><rect y="690" width="1600" height="16" fill="#2c2834"/><path d="M200 700 v-120 h40 v120 M1300 700 v-90 h60 v90" fill="#2c2834"/>`; break; }
    case 'island': { const g = nid('s'), q = nid('q'); s = `<defs>${grad(g, '#ff9a62', '#ffd8a0')}${grad(q, '#2a7aa0', '#0a3a5a')}</defs><rect width="1600" height="900" fill="url(#${g})"/>
      <circle cx="800" cy="470" r="110" fill="#fff0c0" opacity=".9"/><rect y="470" width="1600" height="200" fill="url(#${q})"/>` +
      [...Array(8)].map((_, i) => `<path d="M${i * 220} ${500 + i % 3 * 40} q30 -10 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".4"/>`).join('') +
      `<path d="M0 640 Q400 580 800 640 T1600 630 L1600 900 L0 900Z" fill="#e8c88a"/>
       <path d="M1180 760 Q1190 520 1250 360" stroke="#6b4a2a" stroke-width="26" fill="none"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M1250 360 q${-160 + i * 80} ${-60 + Math.abs(i - 2) * 30} ${-220 + i * 110} ${40 + Math.abs(i - 2) * 50}" stroke="#2f6a2a" stroke-width="26" fill="none" stroke-linecap="round"/>`).join('') +
      `<path d="M260 720 L560 720 L520 780 L300 780Z" fill="#6b4a2a"/><path d="M410 720 v-180 l90 140z" fill="#efe6d0"/>`; break; }
    case 'door': case 'hall': s = room('#6a5a6e', '#4a3a32', '#ffe0a0', 700) + door(610, 220, kind === 'door' ? '#6b2e22' : '#4a4a5a') +
      `<circle cx="700" cy="330" r="7" fill="#111"/>` + bulb(400, 140) + (kind === 'door'
        ? `<path d="M610 640 L780 640 L1100 900 L900 900Z" fill="#000" opacity=".35"/><ellipse cx="1000" cy="820" rx="80" ry="14" fill="#000" opacity=".3"/>`
        : `<rect x="1040" y="200" width="260" height="180" fill="#2a2a30"/><rect x="1056" y="216" width="228" height="148" fill="#efe6d0"/><text x="1080" y="300" font-family="Oswald" font-size="40" fill="#c2255c">СТАЖЁРЫ</text>`) + plant(1450, 640); break;
    case 'street': case 'protest': case 'cross': case 'busstop': { const g = nid('s'); const day = kind === 'protest';
      s = `<defs>${grad(g, day ? '#6a8ab0' : '#0b0f24', day ? '#c8d4e0' : '#3a2a4a')}</defs><rect width="1600" height="900" fill="url(#${g})"/>` + skyline(560, day ? '#4a5a70' : '#15132a', kind.length, day ? '#e8eef4' : '#f6d77a') +
        `<rect y="560" width="1600" height="90" fill="${day ? '#8a8a8e' : '#2a2832'}"/><rect y="650" width="1600" height="250" fill="${day ? '#55555c' : '#16141c'}"/>` +
        (day ? '' : `<rect y="650" width="1600" height="250" fill="#f6d77a" opacity=".05"/>`);
      if (kind === 'street') s += [300, 1300].map(x => lamp(x, 260, 390)).join('') + `<rect x="560" y="330" width="480" height="230" fill="#2a2030"/><rect x="580" y="350" width="440" height="160" fill="#f6d77a" opacity=".6"/><text x="640" y="320" font-family="Oswald" font-size="46" fill="#ff6b8a">КАФЕ 24</text>`;
      if (kind === 'busstop') s += `<rect x="460" y="320" width="680" height="20" fill="#2a2a34"/><rect x="470" y="340" width="10" height="250" fill="#555"/><rect x="1120" y="340" width="10" height="250" fill="#555"/><rect x="490" y="350" width="620" height="200" fill="#9ab" opacity=".18"/><rect x="560" y="520" width="480" height="18" fill="#4a4a54"/><rect x="1180" y="300" width="70" height="70" rx="35" fill="#3b5bdb"/><text x="1197" y="350" font-family="Oswald" font-size="40" fill="#fff">А</text>` + lamp(260, 260, 390);
      if (kind === 'cross') s += `<path d="M800 650 L600 900 M800 650 L1000 900 M800 650 L800 900" stroke="#f6d77a" stroke-width="10" stroke-dasharray="40 30" opacity=".7"/><rect x="784" y="300" width="16" height="360" fill="#5a4a3a"/><path d="M800 340 h220 l30 30 l-30 30 h-220z" fill="#c9a26a"/><path d="M784 430 h-220 l-30 30 l30 30 h220z" fill="#c9a26a"/><text x="820" y="382" font-family="Oswald" font-size="32" fill="#2a1e14">МЕЧТА ПАПЫ</text><text x="570" y="472" font-family="Oswald" font-size="32" fill="#2a1e14">МОЯ МЕЧТА</text>`;
      if (kind === 'protest') s += `<rect x="420" y="220" width="760" height="40" fill="#e8e0d0"/><path d="M400 220 L800 120 L1200 220Z" fill="#d8d0c0"/>` + [...Array(6)].map((_, i) => `<rect x="${450 + i * 140}" y="260" width="40" height="300" fill="#efe8da"/>`).join('') +
        `<g transform="rotate(-6 560 700)"><rect x="440" y="600" width="240" height="120" fill="#fff"/><text x="460" y="672" font-family="Oswald" font-size="40" fill="#e03131">ЧЕСТНО!</text><rect x="552" y="720" width="14" height="140" fill="#7a5a3a"/></g><g transform="rotate(5 1060 700)"><rect x="940" y="610" width="240" height="110" fill="#ffd43b"/><text x="962" y="680" font-family="Oswald" font-size="38" fill="#111">ПРАВО ГОЛОСА</text><rect x="1052" y="720" width="14" height="140" fill="#7a5a3a"/></g>`;
      break; }
    case 'pharm': s = room('#e8f0ee', '#b0b8b6', '#ffffff', 800) + [0, 1, 2].map(r => `<rect x="160" y="${150 + r * 140}" width="1280" height="16" fill="#8a9a98"/>` +
      [...Array(16)].map((_, i) => `<rect x="${180 + i * 78}" y="${88 + r * 140}" width="60" height="62" fill="${['#4dabf7', '#ff8787', '#69db7c', '#ffd43b', '#da77f2'][(i + r) % 5]}"/>`).join('')).join('') +
      `<rect x="160" y="540" width="1280" height="110" fill="#d0dad8"/><rect x="680" y="420" width="240" height="140" fill="#fff" stroke="#e03131" stroke-width="6"/><text x="712" y="510" font-family="Oswald" font-size="64" fill="#e03131">Plus+</text><path d="M1420 60 h60 v20 h20 v60 h-20 v20 h-60 v-20 h-20 v-60 h20z" fill="#2b8a3e"/>`; break;
    case 'chat': s = room('#1e1a2e', '#2a2236', '#7aa2ff', 800) + win(120, 120, 300, 340) + desk(500, 640, 600, '#2e2420') +
      `<rect x="640" y="360" width="320" height="200" rx="10" fill="#111"/><rect x="654" y="374" width="292" height="172" fill="#2a3a6a"/><path d="M600 560 h400 l30 40 h-460z" fill="#222"/>
       <rect x="676" y="392" width="170" height="32" rx="14" fill="#e9ecef"/><rect x="760" y="436" width="170" height="32" rx="14" fill="#4dabf7"/><rect x="676" y="480" width="200" height="32" rx="14" fill="#ff8787"/>
       <g transform="translate(1180 220)"><rect width="230" height="400" rx="34" fill="#111"/><rect x="14" y="40" width="202" height="320" rx="10" fill="#f1f3f5"/>` +
      [0, 1, 2, 3, 4].map(i => `<rect x="${i % 2 ? 80 : 26}" y="${60 + i * 58}" width="${i % 2 ? 122 : 140}" height="40" rx="16" fill="${i % 2 ? '#4dabf7' : (i === 4 ? '#ff8787' : '#dee2e6')}"/>`).join('') + `</g><circle cx="800" cy="460" r="300" fill="#7aa2ff" opacity=".06"/>`; break;
    case 'lab': s = room('#d8e2e8', '#8a969e', '#e8f4ff', 800) + `<rect x="0" y="520" width="1600" height="30" fill="#4a5a64"/><rect x="0" y="550" width="1600" height="100" fill="#a8b4bc"/>` +
      [[300, '#69db7c'], [380, '#4dabf7'], [470, '#ff8787'], [1180, '#ffd43b'], [1260, '#da77f2']].map(([x, c]) => `<path d="M${x} 400 v50 l-34 70 h88 l-34 -70 v-50z" fill="#fff" opacity=".7" stroke="#8a969e" stroke-width="3"/><path d="M${x - 28} 505 l20 -40 h36 l20 40z" fill="${c}"/>`).join('') +
      `<rect x="620" y="150" width="360" height="300" rx="16" fill="#1a1e26"/><rect x="640" y="170" width="320" height="220" rx="6" fill="#0e2a3a"/><circle cx="740" cy="270" r="26" fill="#4dabf7"/><circle cx="860" cy="270" r="26" fill="#4dabf7"/><path d="M740 340 q60 24 120 0" stroke="#4dabf7" stroke-width="8" fill="none"/><rect x="760" y="450" width="80" height="70" fill="#1a1e26"/><path d="M800 150 v-50" stroke="#1a1e26" stroke-width="8"/><circle cx="800" cy="92" r="12" fill="#e03131"/>`; break;
    case 'class': s = room('#e0d6c0', '#8a6a48', '#fff0c8', 800) + chalk(360, 110, 880, 330, `<text x="420" y="210" font-family="PT Serif" font-style="italic" font-size="52" fill="#fff" opacity=".9">Контрольная: этика</text><path d="M420 260 h600 M420 320 h480 M420 380 h540" stroke="#fff" stroke-width="4" opacity=".5"/>`) +
      [0, 1].map(r => [0, 1, 2].map(c => `<rect x="${220 + c * 440}" y="${640 + r * 130}" width="300" height="20" fill="#a0784a"/><rect x="${240 + c * 440}" y="${660 + r * 130}" width="14" height="90" fill="#5a4030"/><rect x="${486 + c * 440}" y="${660 + r * 130}" width="14" height="90" fill="#5a4030"/><rect x="${300 + c * 440}" y="${620 + r * 130}" width="90" height="22" fill="#f4efe2"/>`).join('')).join(''); break;
    case 'hosp': case 'ward': s = room('#cfe6de', '#9aaaa4', '#f4fffa', 800) + `<rect y="380" width="1600" height="12" fill="#5aa08a"/>` + (kind === 'hosp'
      ? door(160, 200, '#e8f0ee') + `<rect x="1100" y="160" width="320" height="230" fill="#111"/><path d="M1110 280 h60 l20 -60 l26 120 l24 -90 l16 30 h150" stroke="#69db7c" stroke-width="6" fill="none" class="ekg"/>` + desk(560, 640, 520, '#e8ecee') + `<rect x="650" y="580" width="160" height="60" fill="#fff"/><rect x="660" y="590" width="140" height="8" fill="#aaa"/><rect x="660" y="606" width="100" height="8" fill="#aaa"/>`
      : bed(520, 600) + `<rect x="1120" y="300" width="180" height="140" rx="10" fill="#111"/><path d="M1130 380 h30 l14 -40 l18 80 l16 -60 l12 20 h90" stroke="#69db7c" stroke-width="5" fill="none" class="ekg"/><rect x="1204" y="440" width="12" height="200" fill="#8a96a0"/>` + win(160, 140, 280, 300, 0)); break;
    case 'bank': s = room('#e8e0d0', '#b8aa90', '#fff4d8', 800) + [...Array(5)].map((_, i) => `<rect x="${140 + i * 320}" y="80" width="70" height="560" fill="#f4eee2"/><rect x="${126 + i * 320}" y="70" width="98" height="20" fill="#d8cfbc"/>`).join('') +
      `<rect x="420" y="480" width="760" height="170" fill="#6b4a32"/><rect x="420" y="470" width="760" height="20" fill="#8a6a4a"/>` + monitor(705, 300, `<text x="726" y="364" font-family="Oswald" font-size="30" fill="#ff8787">ОТКАЗАНО</text>`) +
      `<text x="560" y="50" font-family="Oswald" font-size="44" fill="#6b5a3a" letter-spacing="10">БАНК «ДОВЕРИЕ»</text>`; break;
    case 'dorm': s = room('#b8c8e0', '#7a6a5a', '#fff0d0', 800) + win(640, 120, 320, 260, 1) +
      `<rect x="140" y="300" width="380" height="20" fill="#5a4a3a"/><rect x="140" y="320" width="380" height="50" fill="#4dabf7"/><rect x="140" y="560" width="380" height="20" fill="#5a4a3a"/><rect x="140" y="580" width="380" height="60" fill="#ff8787"/><rect x="130" y="200" width="16" height="460" fill="#5a4a3a"/><rect x="514" y="200" width="16" height="460" fill="#5a4a3a"/>
       <rect x="1080" y="150" width="380" height="280" fill="#fff8e8" stroke="#aaa" stroke-width="6"/><text x="1110" y="210" font-family="Oswald" font-size="34" fill="#5f3dc4">ПРАВИЛА:</text>` + [0, 1, 2, 3].map(i => `<path d="M1110 ${250 + i * 44} h${300 - i * 40}" stroke="#888" stroke-width="5"/>`).join('') + desk(1000, 640, 500, '#6b4a32'); break;
    case 'interro': s = room('#3a4048', '#22262c', '#fff2c0', 800) + [...Array(12)].map((_, i) => `<rect x="0" y="${i * 54}" width="1600" height="3" fill="#000" opacity=".15"/>`).join('') +
      `<rect x="70" y="140" width="420" height="300" fill="#0b0d12" stroke="#55606a" stroke-width="12"/><path d="M90 160 L250 420" stroke="#fff" stroke-width="18" opacity=".05"/>
       <rect x="1180" y="120" width="300" height="420" fill="#2a2e34"/><rect x="1200" y="140" width="260" height="380" fill="#1e2228"/><circle cx="1430" cy="340" r="9" fill="#888"/>
       <g class="swing"><path d="M800 0 v160" stroke="#111" stroke-width="4"/><path d="M740 210 q60 -70 120 0z" fill="#1a1a1a"/><ellipse cx="800" cy="212" rx="40" ry="9" fill="#fff6c8"/><path d="M760 212 L520 900 L1080 900 L840 212Z" fill="#fff6c8" opacity=".1"/></g>`; break;
    case 'desk': s = `<rect width="1600" height="900" fill="#3a2618"/>` + [...Array(10)].map((_, i) => `<rect x="0" y="${i * 92}" width="1600" height="3" fill="#000" opacity=".25"/><path d="M${(i * 377) % 1600} ${i * 92 + 40} q200 -14 400 0" stroke="#000" stroke-width="2" fill="none" opacity=".12"/>`).join('') +
      `<circle cx="800" cy="350" r="700" fill="#ffd9a0" opacity=".12"/><circle cx="800" cy="350" r="380" fill="#ffd9a0" opacity=".1"/>`; break;
  }
  return `<svg class="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}${W}</svg>`;
}

return { portrait, scene, kindOf: icon => KIND[icon] || 'office', rainy: k => !!RAINY[k] };
})();
