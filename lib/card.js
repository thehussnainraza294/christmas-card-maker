export const STYLES = {
  night: { name: 'Orange Night', bg: ['#0D0D0D', '#2a1206'], glow: '#FF6B00', accent: '#FF8C00', text: '#FFFFFF', sub: '#CCCCCC', tree: '#1f7a4d', star: '#FFB347' },
  classic: { name: 'Classic Red', bg: ['#8a1224', '#3b0610'], glow: '#ff5a5a', accent: '#f2c94c', text: '#fff7e6', sub: '#f0d9b5', tree: '#1f7a4d', star: '#f2c94c' },
  snow: { name: 'Snow Blue', bg: ['#16407a', '#0a1730'], glow: '#6fb7ff', accent: '#9fd3ff', text: '#ffffff', sub: '#cfe6ff', tree: '#2f9e6d', star: '#ffffff' },
  sleigh: { name: 'Santa Sleigh', scene: 'sleigh', snow: 150, bg: ['#0b1236', '#24135a'], glow: '#7a6bff', accent: '#ffd166', text: '#ffffff', sub: '#d8d4ff', tree: '#2f9e6d', star: '#ffd166' },
  village: { name: 'Snowy Night', scene: 'village', snow: 130, bg: ['#12304f', '#08141f'], glow: '#8fc7ff', accent: '#ffb347', text: '#ffffff', sub: '#cfe0f2', tree: '#2f9e6d', star: '#ffb347' },
  forest: { name: 'Forest Gold', bg: ['#14573f', '#07211a'], glow: '#e8c468', accent: '#e8c468', text: '#fffbea', sub: '#dfe9d8', tree: '#2fae72', star: '#e8c468' },
  blush: { name: 'Pink Santa', scene: 'blush', snow: 40, flake: '#d9a6a6', bg: ['#fdeeee', '#f2cfcf'], glow: '#ffffff', accent: '#b3202a', text: '#b3202a', body: '#5a2e2e', sub: '#7a4a4a', tree: '#1f6b4a', star: '#b3202a' },
  moon: { name: 'Blue Moonlight', scene: 'moon', snow: 90, bg: ['#2c63b8', '#07173d'], glow: '#ffe6b0', accent: '#f3d9a0', text: '#ffffff', sub: '#cfe0f2', tree: '#2f9e6d', star: '#f3d9a0' },
};
const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
function wrap(ctx, text, maxW) {
  const lines = [];
  for (const para of text.split('\n')) {
    if (!para.trim()) { lines.push(''); continue; }
    let line = '';
    for (const w of para.split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    }
    lines.push(line);
  }
  return lines;
}

function drawTree(x, cx, s) {
  x.fillStyle = s.tree;
  [[150, 150, 230], [200, 105, 300], [250, 60, 370]].forEach(([w, top, bot]) => { x.beginPath(); x.moveTo(cx, top + 40); x.lineTo(cx - w / 2 - 40, bot); x.lineTo(cx + w / 2 + 40, bot); x.closePath(); x.fill(); });
  x.fillStyle = '#5b3a1e'; x.fillRect(cx - 18, 370, 36, 34);
  x.fillStyle = s.star; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? 14 : 32; x.lineTo(cx + Math.cos(a) * rad, 160 + Math.sin(a) * rad); } x.closePath(); x.fill();
  [[cx - 40, 270, s.accent], [cx + 50, 300, '#ff5a5a'], [cx - 90, 360, '#ff5a5a'], [cx + 95, 366, s.accent], [cx + 5, 225, '#ffffff']].forEach(([a, b, c]) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); });
}
function drawGift(x, cx, bottom, s) {
  const w = 96, h = 82, l = cx - w / 2, t = bottom - h;
  x.fillStyle = '#d6262b'; x.fillRect(l, t, w, h);
  x.fillStyle = s.accent; x.fillRect(cx - 9, t, 18, h); x.fillRect(l, t + h / 2 - 9, w, 18);
  x.fillStyle = '#b81d22'; x.fillRect(l - 6, t - 18, w + 12, 20);
  x.fillStyle = s.accent; x.fillRect(cx - 9, t - 18, 18, 20);
  x.strokeStyle = s.accent; x.lineWidth = 7; x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx, t - 18); x.bezierCurveTo(cx - 44, t - 66, cx - 50, t - 12, cx, t - 18); x.moveTo(cx, t - 18); x.bezierCurveTo(cx + 44, t - 66, cx + 50, t - 12, cx, t - 18); x.stroke();
}
function drawSanta(x, s) {
  const circle = (a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  const ell = (a, b, rx, ry, c, rot = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, rx, ry, rot, 0, 7); x.fill(); };
  // beard
  [[-92, 322, 46], [-48, 378, 50], [0, 400, 52], [48, 378, 50], [92, 322, 46], [0, 335, 104]].forEach(([a, b, r]) => circle(a, b, r, '#f4f4f8'));
  x.strokeStyle = '#d9d9e4'; x.lineWidth = 3;
  [[-30, 380], [0, 395], [30, 380]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 18, 0.2, 2.9); x.stroke(); });
  // face
  ell(0, 282, 84, 66, '#f6cba5'); circle(-52, 300, 15, '#f0a08f66'); circle(52, 300, 15, '#f0a08f66');
  // eyes and brows
  circle(-30, 268, 6.5, '#2b1b12'); circle(30, 268, 6.5, '#2b1b12');
  x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-46, 250); x.quadraticCurveTo(-30, 240, -14, 248); x.moveTo(46, 250); x.quadraticCurveTo(30, 240, 14, 248); x.stroke();
  // nose, moustache, smile
  circle(0, 296, 15, '#e98a78');
  ell(-34, 322, 40, 20, '#ffffff', 0.25); ell(34, 322, 40, 20, '#ffffff', -0.25);
  x.fillStyle = '#9b1c26'; x.beginPath(); x.ellipse(0, 348, 16, 11, 0, 0, Math.PI); x.fill();
  // hat
  x.fillStyle = '#d6262b'; x.beginPath(); x.moveTo(-108, 230); x.quadraticCurveTo(-100, 112, 6, 100); x.quadraticCurveTo(96, 98, 120, 168); x.lineTo(112, 230); x.closePath(); x.fill();
  x.fillStyle = '#00000022'; x.beginPath(); x.moveTo(40, 110); x.quadraticCurveTo(100, 120, 120, 168); x.lineTo(112, 230); x.lineTo(70, 230); x.closePath(); x.fill();
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(-128, 206, 256, 52, 26); x.fill();
  x.strokeStyle = '#e2e2ec'; x.lineWidth = 3; x.beginPath(); x.roundRect(-128, 206, 256, 52, 26); x.stroke();
  circle(120, 172, 24, '#ffffff'); x.strokeStyle = '#e2e2ec'; x.beginPath(); x.arc(120, 172, 24, 0, 7); x.stroke();
}

function sparkle(x, cx, cy, r, c) {
  x.fillStyle = c; x.beginPath();
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, rad = i % 2 ? r * 0.28 : r; x.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); }
  x.closePath(); x.fill();
}
function moon(x, cx, cy, r) {
  const g = x.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 3); g.addColorStop(0, '#fff6d699'); g.addColorStop(1, '#fff6d600');
  x.fillStyle = g; x.fillRect(cx - r * 3, cy - r * 3, r * 6, r * 6);
  x.fillStyle = '#fff3cf'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = '#eadba8'; [[-0.35, -0.2, 0.2], [0.3, 0.25, 0.26], [0.1, -0.5, 0.12]].forEach(([a, b, k]) => { x.beginPath(); x.arc(cx + a * r, cy + b * r, k * r, 0, 7); x.fill(); });
}
function drawReindeer(x, ox, oy, k, sil) {
  x.save(); x.translate(ox, oy); x.scale(k, k); x.lineCap = 'round'; x.lineJoin = 'round';
  const C = (c) => sil || c; // sil = single colour for a silhouette
  const brown = C('#8b5a3c'), dark = C('#5e3a24');
  x.strokeStyle = dark; x.lineWidth = 9;
  [[28, 16, 64, 30], [18, 18, 48, 42], [-26, 16, -62, 30], [-16, 18, -44, 42]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
  x.fillStyle = brown; x.beginPath(); x.ellipse(0, 0, 46, 25, 0, 0, 7); x.fill();
  x.fillStyle = C('#d9b48f'); x.beginPath(); x.ellipse(2, 12, 30, 10, 0, 0, 7); x.fill();
  x.strokeStyle = brown; x.lineWidth = 20; x.beginPath(); x.moveTo(30, -6); x.lineTo(54, -34); x.stroke();
  x.fillStyle = brown; x.beginPath(); x.ellipse(66, -40, 19, 12, 0.45, 0, 7); x.fill();
  x.fillStyle = C('#1b1b1b'); x.beginPath(); x.arc(82, -34, 4, 0, 7); x.fill(); x.beginPath(); x.arc(63, -44, 2.6, 0, 7); x.fill();
  x.strokeStyle = C('#e8d7b8'); x.lineWidth = 5;
  [[[58, -50], [50, -78], [40, -92]], [[50, -78], [60, -92]], [[66, -50], [78, -76], [90, -88]], [[78, -76], [72, -92]]].forEach((pts) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); });
  x.fillStyle = C('#ffffff'); x.beginPath(); x.arc(-46, -6, 7, 0, 7); x.fill();
  x.restore();
}
function branch(x, ox, oy, ang, len) {
  x.save(); x.translate(ox, oy); x.rotate(ang); x.lineCap = 'round';
  x.strokeStyle = '#4a2f1a'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 0); x.lineTo(len, 0); x.stroke();
  for (let p = 14; p < len; p += 13) {
    const nl = 46 * (1 - (p / len) * 0.55);
    [-1, 1].forEach((d) => { x.strokeStyle = (p / 13) % 2 ? '#1f6b4a' : '#2f8f5f'; x.lineWidth = 5; x.beginPath(); x.moveTo(p, 0); x.lineTo(p + nl * 0.55, d * nl); x.stroke(); });
  }
  [[len * 0.28, 22, 20], [len * 0.55, -26, 17], [len * 0.8, 20, 15]].forEach(([a, b, r]) => {
    const g = x.createRadialGradient(a - r * 0.3, b - r * 0.3, r * 0.1, a, b, r); g.addColorStop(0, '#ff6b6b'); g.addColorStop(1, '#a8161e');
    x.fillStyle = g; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill();
    x.fillStyle = '#e8c468'; x.fillRect(a - 4, b - r - 5, 8, 7);
  });
  x.restore();
}
function giftPile(x, cx, bottom, flip) {
  const f = flip ? -1 : 1;
  giftBox(x, cx, bottom, 110, 84, '#d6262b', '#f2c94c');
  giftBox(x, cx + f * 78, bottom, 78, 62, '#2f9e6d', '#ffffff');
  giftBox(x, cx - f * 8, bottom - 84, 74, 56, '#f2c94c', '#d6262b');
  [[cx - f * 8, bottom - 140], [cx, bottom - 84]].forEach(([a, b]) => { x.strokeStyle = '#d6262b'; x.lineWidth = 6; x.beginPath(); x.moveTo(a, b); x.bezierCurveTo(a - 26, b - 34, a - 30, b - 2, a, b); x.moveTo(a, b); x.bezierCurveTo(a + 26, b - 34, a + 30, b - 2, a, b); x.stroke(); });
}
function drawBlushScene(x, cx, s) {
  branch(x, 70, 70, 0.62, 300); x.save(); x.translate(cx * 2, 0); x.scale(-1, 1); branch(x, 70, 70, 0.62, 300); x.restore();
  [[170, 330, 7], [900, 340, 7], [240, 120, 6], [840, 130, 6]].forEach(([a, b, r]) => sparkle(x, a, b, r, '#d9a6a6'));
  giftPile(x, cx - 270, 412, false); giftPile(x, cx + 270, 412, true);
  x.save(); x.translate(cx, 30); x.scale(0.85, 0.85); drawSanta(x, s); x.restore();
}
function frostPine(x, px, base, k) {
  x.save(); x.translate(px, base); x.scale(k, k);
  const tiers = [[110, 0, -90], [92, -80, -170], [74, -160, -250], [56, -240, -325], [38, -315, -395]];
  tiers.forEach(([w, y0, y1]) => { x.fillStyle = '#081d4a'; x.beginPath(); x.moveTo(0, y1); x.lineTo(-w, y0); x.lineTo(w, y0); x.closePath(); x.fill(); x.fillStyle = '#9cc4ff44'; x.beginPath(); x.moveTo(0, y1); x.lineTo(-w * 0.5, y1 + (y0 - y1) * 0.45); x.lineTo(0, y1 + (y0 - y1) * 0.3); x.closePath(); x.fill(); });
  x.fillRect(-8, 0, 16, 18);
  x.restore();
}
function flake(x, cx, cy, r) {
  x.strokeStyle = '#e8f2ff'; x.lineWidth = 3; x.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3, ex = cx + Math.cos(a) * r, ey = cy + Math.sin(a) * r;
    x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey);
    const mx = cx + Math.cos(a) * r * 0.62, my = cy + Math.sin(a) * r * 0.62;
    x.moveTo(mx, my); x.lineTo(mx + Math.cos(a + 0.8) * r * 0.3, my + Math.sin(a + 0.8) * r * 0.3);
    x.moveTo(mx, my); x.lineTo(mx + Math.cos(a - 0.8) * r * 0.3, my + Math.sin(a - 0.8) * r * 0.3); x.stroke();
  }
}
function drawMoonScene(x, cx, s) {
  const mg = x.createRadialGradient(cx, 240, 60, cx, 240, 330); mg.addColorStop(0, '#fff2cc'); mg.addColorStop(0.45, '#ffe6b088'); mg.addColorStop(1, '#ffe6b000');
  x.fillStyle = mg; x.fillRect(cx - 340, 0, 680, 580);
  x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(cx, 240, 150, 0, 7); x.fill();
  // frosty ground that fades into the card
  const hg = x.createLinearGradient(0, 400, 0, 470); hg.addColorStop(0, '#cfe3ff00'); hg.addColorStop(0.55, '#cfe3ff44'); hg.addColorStop(1, '#cfe3ff00');
  x.fillStyle = hg; x.fillRect(53, 400, 974, 70);
  frostPine(x, 120, 440, 0.95); frostPine(x, 215, 448, 0.62); frostPine(x, 960, 440, 0.95); frostPine(x, 865, 448, 0.62);
  [[300, 120, 24], [800, 90, 30], [180, 230, 18], [930, 250, 22], [420, 60, 16], [680, 380, 18]].forEach(([a, b, r]) => flake(x, a, b, r));
  // sleigh and four reindeer as a silhouette across the moon
  const N = '#0a1a3d';
  x.save(); x.translate(340, 262); x.rotate(-0.06); x.scale(0.7, 0.7);
  x.strokeStyle = N; x.lineWidth = 3; x.beginPath(); x.moveTo(138, 0); x.lineTo(700, -4); x.stroke();
  [380, 500, 620, 740].forEach((px, i) => drawReindeer(x, px, 8 - i * 2, 0.95, N));
  x.fillStyle = N; x.lineCap = 'round'; x.strokeStyle = N; x.lineWidth = 7;
  x.beginPath(); x.moveTo(-122, 74); x.lineTo(100, 74); x.quadraticCurveTo(146, 74, 138, 30); x.stroke();
  x.beginPath(); x.moveTo(-70, 74); x.lineTo(-70, 40); x.moveTo(48, 74); x.lineTo(48, 40); x.stroke();
  x.beginPath(); x.moveTo(-128, -26); x.quadraticCurveTo(-136, 30, -98, 44); x.lineTo(104, 44); x.quadraticCurveTo(146, 40, 140, -14); x.quadraticCurveTo(112, -2, 92, -26); x.closePath(); x.fill();
  x.beginPath(); x.ellipse(-70, -62, 56, 44, -0.2, 0, 7); x.fill(); // sack of gifts
  x.beginPath(); x.ellipse(40, -34, 30, 34, 0, 0, 7); x.fill(); // Santa body
  x.beginPath(); x.arc(46, -82, 18, 0, 7); x.fill(); // head
  x.beginPath(); x.moveTo(28, -90); x.quadraticCurveTo(40, -128, 72, -112); x.lineTo(66, -92); x.closePath(); x.fill(); // hat
  x.beginPath(); x.arc(74, -112, 7, 0, 7); x.fill();
  x.restore();
}
function giftBox(x, cx, bottom, w, h, c, ribbon) {
  x.fillStyle = c; x.fillRect(cx - w / 2, bottom - h, w, h); x.fillStyle = ribbon; x.fillRect(cx - 4, bottom - h, 8, h); x.fillRect(cx - w / 2, bottom - h / 2 - 4, w, 8);
}
function drawSleighScene(x, cx, s) {
  moon(x, 190, 165, 40);
  [[150, 100, 11], [300, 85, 8], [470, 120, 9], [640, 80, 10], [900, 110, 9], [980, 250, 8], [130, 300, 7], [820, 60, 7]].forEach(([a, b, r]) => sparkle(x, a, b, r, '#ffffffcc'));
  x.save(); x.translate(400, 295); x.scale(1.25, 1.25);
  // sparkle trail
  for (let i = 0; i < 14; i++) { x.globalAlpha = 1 - i / 16; x.fillStyle = i % 3 ? s.accent : '#ffffff'; x.beginPath(); x.arc(-135 - i * 9, 62 - Math.sin(i / 3) * 12 + i * 0.6, 4.2 - i * 0.1, 0, 7); x.fill(); }
  x.globalAlpha = 1;
  [[-175, 38, 9], [-215, 78, 7], [-160, 98, 6]].forEach(([a, b, r]) => sparkle(x, a, b, r, s.accent));
  // harness
  x.strokeStyle = '#e8c468'; x.lineWidth = 3; x.beginPath(); x.moveTo(138, 0); x.lineTo(200, -6); x.lineTo(268, -2); x.lineTo(330, 4); x.stroke();
  drawReindeer(x, 380, 8, 0.95); drawReindeer(x, 248, 2, 1);
  // runner and struts
  x.lineCap = 'round'; x.strokeStyle = '#f2c94c'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(-122, 74); x.lineTo(100, 74); x.quadraticCurveTo(146, 74, 138, 30); x.stroke();
  x.lineWidth = 6; [[-70, 74, -70, 40], [48, 74, 48, 40]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
  // gifts and Santa behind the body
  giftBox(x, -92, -22, 44, 42, '#2f9e6d', '#ffffff'); giftBox(x, -50, -22, 34, 56, s.accent, '#d6262b'); giftBox(x, -108, -64, 30, 30, '#4aa3ff', '#ffffff');
  x.save(); x.translate(60, -176); x.scale(0.33, 0.33); drawSanta(x, s); x.restore();
  // sleigh body
  x.fillStyle = '#d6262b'; x.beginPath(); x.moveTo(-128, -26); x.quadraticCurveTo(-136, 30, -98, 44); x.lineTo(104, 44); x.quadraticCurveTo(146, 40, 140, -14); x.quadraticCurveTo(112, -2, 92, -26); x.closePath(); x.fill();
  x.strokeStyle = '#f2c94c'; x.lineWidth = 5; x.beginPath(); x.moveTo(-128, -26); x.lineTo(92, -26); x.quadraticCurveTo(112, -2, 140, -14); x.stroke();
  x.fillStyle = '#00000022'; x.beginPath(); x.moveTo(-100, 20); x.lineTo(110, 20); x.lineTo(104, 44); x.lineTo(-98, 44); x.closePath(); x.fill();
  x.restore();
}
function pine(x, px, base, k, snow) {
  x.save(); x.translate(px, base); x.scale(k, k);
  x.fillStyle = '#5b3a1e'; x.fillRect(-8, -14, 16, 20);
  [[-52, -14, -92], [-42, -52, -128], [-30, -88, -160]].forEach(([w, y0, y1]) => { x.fillStyle = '#1f6b4a'; x.beginPath(); x.moveTo(0, y1); x.lineTo(-w - 8, y0); x.lineTo(w + 8, y0); x.closePath(); x.fill(); x.fillStyle = '#f4f8ff'; x.beginPath(); x.moveTo(0, y1); x.lineTo(-w * 0.55, y1 + (y0 - y1) * 0.5); x.quadraticCurveTo(0, y1 + (y0 - y1) * 0.4, w * 0.55, y1 + (y0 - y1) * 0.5); x.closePath(); x.fill(); });
  x.restore();
}
function drawVillageScene(x, cx, s) {
  moon(x, 200, 160, 38);
  [[140, 90, 9], [330, 100, 8], [560, 80, 10], [760, 120, 8], [940, 90, 9], [980, 230, 7], [120, 280, 7]].forEach(([a, b, r]) => sparkle(x, a, b, r, '#ffffffcc'));
  // snowy hill that fades into the card
  const hg = x.createLinearGradient(0, 330, 0, 452); hg.addColorStop(0, '#eaf3ffff'); hg.addColorStop(1, '#eaf3ff00');
  x.fillStyle = hg; x.beginPath(); x.moveTo(53, 452); x.lineTo(53, 395); x.quadraticCurveTo(300, 330, 540, 380); x.quadraticCurveTo(780, 330, 1027, 390); x.lineTo(1027, 452); x.closePath(); x.fill();
  pine(x, 150, 420, 0.75, true); pine(x, 215, 432, 0.55, true); pine(x, 930, 425, 0.8, true);
  // house
  const hx = cx + 175, hy = 420;
  x.fillStyle = '#7a4326'; x.fillRect(hx - 80, hy - 100, 160, 100);
  x.fillStyle = '#d6262b'; x.beginPath(); x.moveTo(hx - 100, hy - 98); x.lineTo(hx, hy - 170); x.lineTo(hx + 100, hy - 98); x.closePath(); x.fill();
  x.fillStyle = '#f4f8ff'; x.beginPath(); x.moveTo(hx - 100, hy - 98); x.lineTo(hx, hy - 170); x.lineTo(hx + 100, hy - 98); x.lineTo(hx + 86, hy - 98); x.quadraticCurveTo(hx + 50, hy - 118, hx, hy - 110); x.quadraticCurveTo(hx - 50, hy - 118, hx - 86, hy - 98); x.closePath(); x.fill();
  x.fillStyle = '#5b3a1e'; x.fillRect(hx - 14, hy - 56, 28, 56);
  [[hx - 56, hy - 78], [hx + 28, hy - 78]].forEach(([a, b]) => { const g = x.createRadialGradient(a + 14, b + 14, 2, a + 14, b + 14, 46); g.addColorStop(0, '#ffe08a99'); g.addColorStop(1, '#ffe08a00'); x.fillStyle = g; x.fillRect(a - 30, b - 30, 88, 88); x.fillStyle = '#ffd36b'; x.fillRect(a, b, 28, 28); x.fillStyle = '#7a4326'; x.fillRect(a + 13, b, 2, 28); x.fillRect(a, b + 13, 28, 2); });
  x.fillStyle = '#5b3a1e'; x.fillRect(hx + 46, hy - 150, 20, 40); x.fillStyle = '#f4f8ff'; x.fillRect(hx + 44, hy - 154, 24, 8);
  // snowman
  const sx = cx - 120, sy = 424;
  const ball = (a, b, r) => { const g = x.createRadialGradient(a - r * 0.3, b - r * 0.3, r * 0.1, a, b, r); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfe0f2'); x.fillStyle = g; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  x.strokeStyle = '#5b3a1e'; x.lineWidth = 6; x.lineCap = 'round';
  x.beginPath(); x.moveTo(sx - 30, sy - 120); x.lineTo(sx - 96, sy - 160); x.moveTo(sx - 78, sy - 150); x.lineTo(sx - 90, sy - 178); x.moveTo(sx + 30, sy - 120); x.lineTo(sx + 96, sy - 160); x.stroke();
  ball(sx, sy - 52, 56); ball(sx, sy - 124, 42); ball(sx, sy - 186, 31);
  x.fillStyle = '#1b1b1b'; [[-10, -192], [10, -192]].forEach(([a, b]) => { x.beginPath(); x.arc(sx + a, sy + b + 2, 3.6, 0, 7); x.fill(); });
  [[0, -128], [0, -108], [0, -86]].forEach(([a, b]) => { x.beginPath(); x.arc(sx + a, sy + b, 4.5, 0, 7); x.fill(); });
  x.fillStyle = '#ff7a00'; x.beginPath(); x.moveTo(sx, sy - 184); x.lineTo(sx + 30, sy - 178); x.lineTo(sx, sy - 172); x.closePath(); x.fill();
  x.fillStyle = s.accent; x.fillRect(sx - 34, sy - 160, 68, 13); x.fillRect(sx + 12, sy - 150, 14, 34);
  x.fillStyle = '#1b1b1b'; x.fillRect(sx - 24, sy - 222, 48, 26); x.fillRect(sx - 36, sy - 198, 72, 7);
  x.fillStyle = '#d6262b'; x.fillRect(sx - 24, sy - 205, 48, 7);
}
export function drawCard(canvas, { style = 'night', from = '', message = '' }) {
  const s = STYLES[style] || STYLES.night, W = 1080, H = 1350;
  canvas.width = W; canvas.height = H;
  const x = canvas.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, s.bg[0]); g.addColorStop(1, s.bg[1]);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const rg = x.createRadialGradient(W / 2, 260, 20, W / 2, 260, 620); rg.addColorStop(0, s.glow + '88'); rg.addColorStop(1, s.glow + '00');
  x.fillStyle = rg; x.fillRect(0, 0, W, H);
  const r = rng(7); x.fillStyle = s.flake || '#ffffff';
  for (let i = 0; i < (s.snow ?? 70); i++) { x.globalAlpha = 0.2 + r() * 0.6; x.beginPath(); x.arc(r() * W, r() * H, 1.5 + r() * (s.snow ? 5 : 4), 0, 7); x.fill(); }
  x.globalAlpha = 1;
  x.strokeStyle = s.accent; x.lineWidth = 3; x.globalAlpha = 0.7; x.strokeRect(36, 36, W - 72, H - 72); x.globalAlpha = 0.25; x.strokeRect(52, 52, W - 104, H - 104); x.globalAlpha = 1;
  const cx = W / 2;
  if (s.scene === 'sleigh') drawSleighScene(x, cx, s);
  else if (s.scene === 'village') drawVillageScene(x, cx, s);
  else if (s.scene === 'blush') drawBlushScene(x, cx, s);
  else if (s.scene === 'moon') drawMoonScene(x, cx, s);
  else {
    // small tree (left) and gift (right)
    x.save(); x.translate(cx - 305, 193); x.scale(0.5, 0.5); x.translate(-cx, 0); drawTree(x, cx, s); x.restore();
    drawGift(x, cx + 305, 395, s);
    // Santa (centre)
    x.save(); x.translate(cx, 22); x.scale(0.85, 0.85); drawSanta(x, s); x.restore();
  }
  // heading
  x.textAlign = 'center'; x.fillStyle = s.text; x.font = 'italic 700 92px Georgia, "Times New Roman", serif'; x.fillText('Merry Christmas', cx, 520);
  x.fillStyle = s.accent; x.fillRect(cx - 70, 556, 140, 4);
  // message, shrink to fit
  const top = 620, bottom = 1130, maxW = 800; let size = 46, lines;
  for (; size >= 26; size -= 2) { x.font = `400 ${size}px Georgia, "Times New Roman", serif`; lines = wrap(x, message, maxW); if (lines.length * size * 1.42 <= bottom - top) break; }
  x.fillStyle = s.body || s.text; const lh = size * 1.42, startY = top + Math.max(0, (bottom - top - lines.length * lh) / 2) + size;
  lines.forEach((l, i) => x.fillText(l, cx, startY + i * lh));
  x.fillStyle = s.accent; x.font = 'italic 700 48px Georgia, serif'; x.fillText(`- ${from}`, cx, 1210);
 
}
