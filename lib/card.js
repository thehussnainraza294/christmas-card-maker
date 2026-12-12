export const STYLES = {
  night: { name: 'Orange Night', bg: ['#0D0D0D', '#2a1206'], glow: '#FF6B00', accent: '#FF8C00', text: '#FFFFFF', sub: '#CCCCCC', tree: '#1f7a4d', star: '#FFB347' },
  classic: { name: 'Classic Red', bg: ['#8a1224', '#3b0610'], glow: '#ff5a5a', accent: '#f2c94c', text: '#fff7e6', sub: '#f0d9b5', tree: '#1f7a4d', star: '#f2c94c' },
  snow: { name: 'Snow Blue', bg: ['#16407a', '#0a1730'], glow: '#6fb7ff', accent: '#9fd3ff', text: '#ffffff', sub: '#cfe6ff', tree: '#2f9e6d', star: '#ffffff' },
  forest: { name: 'Forest Gold', bg: ['#14573f', '#07211a'], glow: '#e8c468', accent: '#e8c468', text: '#fffbea', sub: '#dfe9d8', tree: '#2fae72', star: '#e8c468' },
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
export function drawCard(canvas, { style = 'night', from = '', message = '' }) {
  const s = STYLES[style] || STYLES.night, W = 1080, H = 1350;
  canvas.width = W; canvas.height = H;
  const x = canvas.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, s.bg[0]); g.addColorStop(1, s.bg[1]);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const rg = x.createRadialGradient(W / 2, 260, 20, W / 2, 260, 620); rg.addColorStop(0, s.glow + '88'); rg.addColorStop(1, s.glow + '00');
  x.fillStyle = rg; x.fillRect(0, 0, W, H);
  const r = rng(7); x.fillStyle = '#ffffff';
  for (let i = 0; i < 70; i++) { x.globalAlpha = 0.2 + r() * 0.6; x.beginPath(); x.arc(r() * W, r() * H, 1.5 + r() * 4, 0, 7); x.fill(); }
  x.globalAlpha = 1;
  x.strokeStyle = s.accent; x.lineWidth = 3; x.globalAlpha = 0.7; x.strokeRect(36, 36, W - 72, H - 72); x.globalAlpha = 0.25; x.strokeRect(52, 52, W - 104, H - 104); x.globalAlpha = 1;
  const cx = W / 2;
  // small tree (left) and gift (right)
  x.save(); x.translate(cx - 305, 193); x.scale(0.5, 0.5); x.translate(-cx, 0); drawTree(x, cx, s); x.restore();
  drawGift(x, cx + 305, 395, s);
  // Santa (centre)
  x.save(); x.translate(cx, 22); x.scale(0.85, 0.85); drawSanta(x, s); x.restore();
  // heading
  x.textAlign = 'center'; x.fillStyle = s.text; x.font = 'italic 700 92px Georgia, "Times New Roman", serif'; x.fillText('Merry Christmas', cx, 520);
  x.fillStyle = s.accent; x.fillRect(cx - 70, 556, 140, 4);
  // message, shrink to fit
  const top = 620, bottom = 1130, maxW = 800; let size = 46, lines;
  for (; size >= 26; size -= 2) { x.font = `400 ${size}px Georgia, "Times New Roman", serif`; lines = wrap(x, message, maxW); if (lines.length * size * 1.42 <= bottom - top) break; }
  x.fillStyle = s.text; const lh = size * 1.42, startY = top + Math.max(0, (bottom - top - lines.length * lh) / 2) + size;
  lines.forEach((l, i) => x.fillText(l, cx, startY + i * lh));
  x.fillStyle = s.accent; x.font = 'italic 700 48px Georgia, serif'; x.fillText(`- ${from}`, cx, 1210);
  x.fillStyle = s.sub; x.globalAlpha = 0.6; x.font = '400 22px Arial, sans-serif'; x.fillText('Made with Christmas Card Maker', cx, 1290); x.globalAlpha = 1;
}
