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
  // tree
  const cx = W / 2;
  x.fillStyle = s.tree;
  [[150, 150, 230], [200, 105, 300], [250, 60, 370]].forEach(([w, top, bot]) => { x.beginPath(); x.moveTo(cx, top + 40); x.lineTo(cx - w / 2 - 40, bot); x.lineTo(cx + w / 2 + 40, bot); x.closePath(); x.fill(); });
  x.fillStyle = '#5b3a1e'; x.fillRect(cx - 18, 370, 36, 34);
  x.fillStyle = s.star; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? 14 : 32; x.lineTo(cx + Math.cos(a) * rad, 160 + Math.sin(a) * rad); } x.closePath(); x.fill();
  [[cx - 40, 270, s.accent], [cx + 50, 300, '#ff5a5a'], [cx - 90, 360, '#ff5a5a'], [cx + 95, 366, s.accent], [cx + 5, 225, '#ffffff']].forEach(([a, b, c]) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); });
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
