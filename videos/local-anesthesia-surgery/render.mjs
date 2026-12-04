// 국소마취 수술 안내 영상 (천안본정형외과) - 무음 자막 영상 렌더러
// 사용법: node videos/local-anesthesia-surgery/render.mjs [출력.mp4] [--frame 초] (프레임 PNG만 저장)
// 의존: skills/directing-stickman-videos/node_modules (npm ci), ffmpeg, 한글 글꼴(WenQuanYi Zen Hei)
import { createCanvas, GlobalFonts, loadImage } from '../../skills/directing-stickman-videos/node_modules/@napi-rs/canvas/index.js';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const W = 1280, H = 720, FPS = 24, DUR = 108;
const OW = 1920, OH = 1080; // 출력 해상도(1080p): 그림은 1280x720 좌표로 그리고 1.5배 확대 렌더링
const LOGO = await loadImage(fs.readFileSync(new URL('../assets/bone-logo.jpg', import.meta.url)));
const FONT = process.env.KR_FONT || '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc';
GlobalFonts.registerFromPath(FONT, 'KR');

const RED = '#e53935', BLUE = '#4a90d9', GOLD = '#e8a317', INK = '#111111';
const GROUND = 560;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
const seg = (t, a, b) => smooth((t - a) / (b - a));

// ---------- 기본 도형 ----------
function line(c, pts, color = INK, w = 5) {
  c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
}
function rr(c, x, y, w, h, r, stroke = INK, fill = null, lw = 5) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function circle(c, x, y, r, stroke = INK, fill = null, lw = 5) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function glow(c, x, y, r, color, alpha) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color + 'aa'); g.addColorStop(1, color + '00');
  c.save(); c.globalAlpha = alpha; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore();
}

// ---------- 스틱맨 ----------
// pose: lean, legR{a,b}, legL{a,b}, armR{a,b}, armL{a,b}, face
function limb(a, b, l1, l2, ox, oy) {
  const mx = ox + l1 * Math.sin(a), my = oy + l1 * Math.cos(a);
  return [[ox, oy], [mx, my], [mx + l2 * Math.sin(b), my + l2 * Math.cos(b)]];
}
function walkPose(p, speed = 1) {
  const s = Math.sin(p), s2 = Math.sin(p + Math.PI);
  return {
    legR: { a: 0.5 * s, b: 0.5 * s - 0.5 * Math.max(0, Math.cos(p)) },
    legL: { a: 0.5 * s2, b: 0.5 * s2 - 0.5 * Math.max(0, Math.cos(p + Math.PI)) },
    armR: { a: -0.4 * s, b: -0.4 * s + 0.25 }, armL: { a: 0.4 * s, b: 0.4 * s + 0.25 },
  };
}
const STAND = { legR: { a: 0.08, b: 0.08 }, legL: { a: -0.08, b: -0.08 }, armR: { a: 0.12, b: 0.2 }, armL: { a: -0.12, b: -0.05 } };

function face(c, kind) {
  // 머리 중심 (0,-96), 단순한 선 표정 (눈은 짧은 선/점, 입은 곡선)
  c.save(); c.strokeStyle = INK; c.fillStyle = INK; c.lineWidth = 3; c.lineCap = 'round';
  const ey = -100;
  if (kind === 'wince') { line(c, [[-12, ey - 3], [-6, ey + 1]], INK, 3); line(c, [[12, ey - 3], [6, ey + 1]], INK, 3);
    c.beginPath(); c.moveTo(-7, -84); c.quadraticCurveTo(0, -90, 7, -84); c.stroke(); }
  else if (kind === 'puzzle') { circle(c, -9, ey, 2.5, null, INK); circle(c, 9, ey, 2.5, null, INK); line(c, [[-6, -86], [6, -88]], INK, 3); }
  else if (kind === 'smile') { circle(c, -9, ey, 2.5, null, INK); circle(c, 9, ey, 2.5, null, INK);
    c.beginPath(); c.arc(0, -90, 8, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
  else { circle(c, -9, ey, 2.5, null, INK); circle(c, 9, ey, 2.5, null, INK); line(c, [[-6, -86], [6, -86]], INK, 3); }
  c.restore();
}

// 반환: 무릎/손 좌표(월드)
function figure(c, x, y, pose = {}, opts = {}) {
  const P = { ...STAND, ...pose };
  const hipY = y - 95, lean = pose.lean || 0, dir = opts.dir || 1;
  c.save(); c.translate(x, 0); c.scale(dir, 1);
  // 다리
  const lr = limb(P.legR.a, P.legR.b, 48, 47, 0, hipY), ll = limb(P.legL.a, P.legL.b, 48, 47, 0, hipY);
  line(c, lr); line(c, ll);
  const knee = { x: x + dir * lr[1][0], y: lr[1][1] };
  // 상체 (hip 기준 회전)
  c.save(); c.translate(0, hipY); c.rotate(lean);
  line(c, [[0, 0], [0, -70]]);
  circle(c, 0, -96, 24, INK, '#ffffff');
  face(c, P.face || 'flat');
  const aR = limb(P.armR.a, P.armR.b, 38, 36, 0, -70), aL = limb(P.armL.a, P.armL.b, 38, 36, 0, -70);
  line(c, aR); line(c, aL);
  c.restore();
  // 손 월드 좌표
  const rot = (px, py) => ({ x: x + dir * (px * Math.cos(lean) - (py) * Math.sin(lean)), y: hipY + (px * Math.sin(lean) + py * Math.cos(lean)) });
  const handR = rot(aR[2][0], aR[2][1]), handL = rot(aL[2][0], aL[2][1]);
  c.restore();
  return { knee, handR, handL, head: rot(0, -96) };
}

// ---------- 아이콘 ----------
function stairs(c, x, y, s = 1, color = INK) {
  line(c, [[x, y], [x, y - 40 * s], [x + 80 * s, y - 40 * s], [x + 80 * s, y - 80 * s], [x + 160 * s, y - 80 * s], [x + 160 * s, y - 120 * s], [x + 240 * s, y - 120 * s], [x + 240 * s, y]], color);
}
function calendar(c, x, y, w = 170, h = 150) {
  rr(c, x, y, w, h, 10, INK, '#fff'); line(c, [[x, y + 36], [x + w, y + 36]]);
  line(c, [[x + 40, y - 12], [x + 40, y + 12]]); line(c, [[x + w - 40, y - 12], [x + w - 40, y + 12]]);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { circle(c, x + 28 + j * 38, y + 62 + i * 30, 3.2, null, INK); }
}
function hourglass(c, x, y, s = 1) {
  line(c, [[x - 30 * s, y - 50 * s], [x + 30 * s, y - 50 * s], [x - 30 * s, y + 50 * s], [x + 30 * s, y + 50 * s], [x - 30 * s, y - 50 * s]]);
  line(c, [[x - 36 * s, y - 50 * s], [x + 36 * s, y - 50 * s]]); line(c, [[x - 36 * s, y + 50 * s], [x + 36 * s, y + 50 * s]]);
}
function sweat(c, x, y) { c.save(); c.strokeStyle = INK; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x, y - 14); c.quadraticCurveTo(x + 10, y + 2, x, y + 8); c.quadraticCurveTo(x - 10, y + 2, x, y - 14); c.stroke(); c.restore(); }
function flash(c, x, y, t) {
  const p = 1 + 0.18 * Math.sin(t * 12);
  c.save(); c.translate(x, y); c.scale(p, p);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; line(c, [[Math.cos(a) * 22, Math.sin(a) * 22], [Math.cos(a) * 42, Math.sin(a) * 42]], RED, 6); }
  c.restore();
}
function tree(c, x, y) { line(c, [[x, y], [x, y - 70]]); circle(c, x, y - 100, 34, INK, '#fff'); }
function bench(c, x, y) { line(c, [[x - 55, y - 40], [x + 55, y - 40]]); line(c, [[x - 45, y - 40], [x - 45, y]]); line(c, [[x + 45, y - 40], [x + 45, y]]); line(c, [[x - 55, y - 75], [x + 55, y - 75]]); }
function clinic(c, x, y, s = 1) { // 건물 윤곽 (x=중심, y=바닥)
  rr(c, x - 130 * s, y - 190 * s, 260 * s, 190 * s, 6); line(c, [[x - 150 * s, y - 190 * s], [x, y - 250 * s], [x + 150 * s, y - 190 * s]]);
  rr(c, x - 32 * s, y - 100 * s, 64 * s, 100 * s, 4); circle(c, x + 18 * s, y - 50 * s, 3, null, INK);
  line(c, [[x - 95 * s, y - 150 * s], [x - 55 * s, y - 150 * s]], GOLD, 6); line(c, [[x - 75 * s, y - 170 * s], [x - 75 * s, y - 130 * s]], GOLD, 6);
}
function door(c, x, y, h = 230, w = 130) { rr(c, x, y - h, w, h, 6, INK, '#fff'); circle(c, x + w - 20, y - h / 2, 4, null, INK); }
function clipboard(c, x, y) { rr(c, x, y, 46, 60, 5, INK, '#fff', 4); rr(c, x + 12, y - 6, 22, 12, 3, INK, '#fff', 3); line(c, [[x + 10, y + 24], [x + 36, y + 24]], INK, 3); line(c, [[x + 10, y + 38], [x + 36, y + 38]], INK, 3); }
function earIcon(c, x, y, col) { c.save(); c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, 28, Math.PI * 0.9, Math.PI * 2.1); c.stroke(); c.beginPath(); c.arc(x + 4, y + 8, 12, Math.PI * 1.1, Math.PI * 2); c.stroke(); c.restore(); }
function examIcon(c, x, y, col) { rr(c, x - 28, y - 34, 56, 68, 8, col, null, 6); line(c, [[x - 14, y - 6], [x - 4, y + 6], [x + 14, y - 14]], col, 6); }
function talkIcon(c, x, y, col) { rr(c, x - 36, y - 26, 72, 46, 14, col, null, 6); line(c, [[x - 12, y + 20], [x - 22, y + 38], [x + 4, y + 20]], col, 6); }

// ---------- 자막 ----------
function wrap(c, text, maxW) {
  const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
function caption(c, text, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  let size = 54, lines;
  for (; size >= 40; size -= 2) { c.font = `${size}px KR`; lines = wrap(c, text, 1180); if (lines.length <= 2) break; }
  const lh = Math.round(size * 1.3), y0 = 694 - (lines.length - 1) * lh;
  lines.forEach((l, i) => {
    c.lineWidth = 10; c.strokeStyle = '#ffffff'; c.strokeText(l, W / 2, y0 + i * lh);
    c.fillStyle = INK; c.fillText(l, W / 2, y0 + i * lh);
    c.lineWidth = 1.6; c.strokeStyle = INK; c.strokeText(l, W / 2, y0 + i * lh);
  });
  c.restore();
}
function fitText(c, text, maxW, size, x, y, color = INK, bold = false) {
  let s = size; do { c.font = `${bold ? 'bold ' : ''}${s}px KR`; s -= 2; } while (c.measureText(text).width > maxW && s > 20);
  c.fillStyle = color; c.textAlign = 'center'; c.fillText(text, x, y);
}
function drawCard(c, a, notes) {
  c.save(); c.globalAlpha = a; c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, 615);
  rr(c, 50, 20, 1180, 536, 24, GOLD, '#fffdf7', 6);
  const lh = 96, lw = LOGO.width * lh / LOGO.height; c.drawImage(LOGO, W / 2 - lw / 2, 30, lw, lh);
  fitText(c, '천안본정형외과', 1000, 62, W / 2, 186);
  line(c, [[260, 202], [1020, 202]], GOLD, 4);
  fitText(c, '충남 천안시 서북구 불당대로 272 (쌍용동 220-42)', 1100, 38, W / 2, 246, '#333333');
  fitText(c, '전화 041-575-6000', 1000, 54, W / 2, 308, INK, true);
  fitText(c, '평일(월·화·수·금) 09:00-18:00 (점심 13:00-14:00)', 1100, 38, W / 2, 362, '#333333');
  fitText(c, '목요일 09:00-13:00 / 토요일 09:00-12:00', 1100, 38, W / 2, 408, '#333333');
  fitText(c, '일요일·공휴일 휴진', 1100, 38, W / 2, 454, '#333333');
  notes.forEach((n, i) => fitText(c, n, 1100, 28, W / 2, 540 - (notes.length - 1 - i) * 34, '#555555'));
  c.restore();
}

// ---------- 수술 전 준비용 추가 아이콘 ----------
function check(c, x, y, s = 1, col = GOLD, w = 7) { line(c, [[x - 14 * s, y], [x - 4 * s, y + 11 * s], [x + 16 * s, y - 12 * s]], col, w); }
function checklist(c, cx, cy, sc = 1, ticks = [0, 0, 0, 0], alpha = 1, bar = -1, iconA = [0, 0, 0, 0]) {
  c.save(); c.globalAlpha = alpha; c.translate(cx, cy); c.scale(sc, sc);
  rr(c, -120, -160, 240, 320, 18, INK, '#ffffff', 5); rr(c, -36, -176, 72, 24, 8, INK, '#ffffff', 4);
  for (let i = 0; i < 4; i++) {
    const y = -95 + i * 65; rr(c, -88, y - 20, 40, 40, 6, bar === i ? BLUE : INK, null, 5);
    if (iconA[i] < 0.02) line(c, [[-26, y], [84, y]], '#bbbbbb', 6);
    else { c.save(); c.globalAlpha = alpha * iconA[i]; c.translate(30, y); ROW_ICONS[i](c); c.restore(); }
    if (ticks[i] > 0) { c.save(); c.globalAlpha = alpha * ticks[i]; check(c, -68, y, 1.1); c.restore(); }
  }
  c.restore();
}
function pill(c, x, y, ang = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); rr(c, -28, -12, 56, 24, 12, INK, '#ffffff', 4);
  c.save(); c.beginPath(); c.roundRect(-28, -12, 56, 24, 12); c.clip(); c.fillStyle = BLUE; c.fillRect(0, -12, 30, 24); c.restore(); rr(c, -28, -12, 56, 24, 12, INK, null, 4); line(c, [[0, -12], [0, 12]], INK, 3); c.restore(); }
function bag(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, -14, 18, Math.PI, 0); c.stroke();
  rr(c, -34, -14, 68, 56, 10, INK, '#ffffff', 5); line(c, [[-12, 14], [12, 14]], BLUE, 6); line(c, [[0, 2], [0, 26]], BLUE, 6); c.restore(); }
function exclaim(c, x, y, s = 1, col = RED, dotDrop = 0) { c.save(); c.translate(x, y); c.scale(s, s); line(c, [[0, -34], [0, 6]], col, 9); circle(c, 0, 24 + dotDrop, 5.5, null, col); c.restore(); }
function clock(c, x, y, ang) { circle(c, x, y, 38, INK, '#ffffff', 5); line(c, [[x, y], [x, y - 24]], INK, 5); line(c, [[x, y], [x + 18 * Math.sin(ang), y - 18 * Math.cos(ang)]], INK, 5); }
function food(c, x, y) { circle(c, x - 22, y, 32, INK, '#ffffff', 5); circle(c, x - 22, y, 17, INK, null, 3); line(c, [[x + 26, y - 30], [x + 26, y + 30]], INK, 4); line(c, [[x + 38, y - 30], [x + 38, y + 30]], INK, 4); line(c, [[x + 50, y - 30], [x + 50, y + 30]], INK, 4); line(c, [[x + 26, y - 4], [x + 50, y - 4]], INK, 4); }
function cup(c, x, y) { line(c, [[x - 26, y - 36], [x - 20, y + 36], [x + 20, y + 36], [x + 26, y - 36], [x - 26, y - 36]], INK, 5); line(c, [[x - 23, y - 8], [x + 23, y - 8]], BLUE, 4); }
function noSign(c, x, y, a = 1, col = RED) { c.save(); c.globalAlpha = a; circle(c, x, y, 62, col, null, 8); line(c, [[x - 44, y - 44], [x + 44, y + 44]], col, 8); c.restore(); }
function paper(c, x, y, s = 1, open = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -60, -80, 120, 160, 8, INK, '#ffffff', 5); line(c, [[-60 + 12 * (1 - open), -80]], INK, 1); line(c, [[20, -80], [60, -40]], INK, 4); line(c, [[20, -80], [20, -40], [60, -40]], INK, 4);
  for (let i = 0; i < 4; i++) line(c, [[-38, -34 + i * 26], [34, -34 + i * 26]], '#bbbbbb', 5); c.restore(); }
function idCard(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -46, -30, 92, 60, 8, INK, '#ffffff', 5); circle(c, -22, -4, 10, INK, null, 4); line(c, [[0, -10], [34, -10]], '#999999', 4); line(c, [[0, 6], [34, 6]], '#999999', 4); c.restore(); }
function medList(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -32, -42, 64, 84, 6, INK, '#ffffff', 5); pill(c, 0, -14, 0.4, 0.5); line(c, [[-18, 8], [18, 8]], '#999999', 4); line(c, [[-18, 22], [18, 22]], '#999999', 4); c.restore(); }
function shirt(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); line(c, [[-20, -36], [-44, -22], [-34, -6], [-24, -12], [-24, 36], [24, 36], [24, -12], [34, -6], [44, -22], [20, -36], [8, -28], [-8, -28], [-20, -36]], INK, 5); c.restore(); }
function ring(c, x, y) { circle(c, x, y, 14, GOLD, null, 5); line(c, [[x - 6, y - 18], [x, y - 28], [x + 6, y - 18]], GOLD, 5); }
function watchI(c, x, y) { rr(c, x - 10, y - 30, 20, 60, 6, INK, null, 4); circle(c, x, y, 16, INK, '#ffffff', 4); line(c, [[x, y], [x, y - 8]], INK, 3); }

function necklace(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = GOLD; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(0, -8, 28, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); circle(c, 0, 26, 7, GOLD, null, 5); c.restore(); }
function earring(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); circle(c, 0, -14, 9, GOLD, null, 4); line(c, [[0, -5], [0, 12]], GOLD, 4); circle(c, 0, 20, 7, GOLD, '#fbe3a0', 4); c.restore(); }
function xMark(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); line(c, [[-16, -16], [16, 16]], RED, 6); line(c, [[16, -16], [-16, 16]], RED, 6); c.restore(); }
const withS = (c, x, y, s, fn) => { c.save(); c.translate(x, y); c.scale(s, s); fn(c); c.restore(); };
// 체크리스트 각 줄에 들어가는 아이콘 (1 약 / 2 금식 / 3 준비물 / 4 장신구 빼기)
const ROW_ICONS = [
  (c) => { pill(c, -34, 0, 0.3, 0.8); bag(c, 26, 4, 0.5); },
  (c) => { withS(c, -42, 0, 0.5, (k) => clock(k, 0, 0, 2.2)); withS(c, 4, 0, 0.36, (k) => food(k, 0, 0)); withS(c, 46, 0, 0.3, (k) => cup(k, 0, 0)); xMark(c, 8, 0, 0.8); },
  (c) => { idCard(c, -40, 0, 0.5); medList(c, 4, 0, 0.45); shirt(c, 46, 0, 0.5); },
  (c) => { withS(c, -42, 0, 0.8, (k) => ring(k, 0, 6)); necklace(c, 0, 0, 0.5); earring(c, 42, 0, 0.55); line(c, [[-58, 18], [58, -18]], RED, 5); },
];
// 화면 오른쪽 위에 계속 남는 진행 요약 패널
function panel(c, a, ticks, iconA) { if (a > 0) checklist(c, 1140, 200, 0.85, ticks, a, -1, iconA); }

// ---------- 진료 절차 영상용 추가 아이콘 ----------
function phoneI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -22, -40, 44, 80, 8, INK, '#ffffff', 5); line(c, [[-8, 28], [8, 28]], INK, 4); c.restore(); }
function monitorI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -46, -32, 92, 60, 6, INK, '#ffffff', 5); line(c, [[0, 28], [0, 42]], INK, 5); line(c, [[-22, 42], [22, 42]], INK, 5); c.restore(); }
function waves(c, x, y, t, col = GOLD) { for (let i = 0; i < 3; i++) { const a = 0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - i * 0.9)); c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, 18 + i * 14, -0.9, 0.9); c.stroke(); c.restore(); } }
function folderI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -34, -22, 68, 48, 6, INK, '#fff7e0', 5); line(c, [[-34, -22], [-24, -34], [-6, -34], [2, -22]], INK, 5); c.restore(); }
function discI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); circle(c, 0, 0, 26, INK, '#ffffff', 5); circle(c, 0, 0, 6, INK, null, 4); c.strokeStyle = BLUE; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 16, 3.6, 4.8); c.stroke(); c.restore(); }
function probeI(c, x, y, s = 1, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); rr(c, -11, -44, 22, 62, 9, INK, '#ffffff', 5); line(c, [[0, -44], [0, -64], [18, -76]], INK, 4); c.restore(); }
function tubeI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = RED; c.beginPath(); c.roundRect(-12, 6, 24, 34, [0, 0, 12, 12]); c.fill(); rr(c, -12, -40, 24, 80, [2, 2, 12, 12], INK, null, 5); c.beginPath(); c.moveTo(0, -64); c.quadraticCurveTo(11, -50, 0, -44); c.quadraticCurveTo(-11, -50, 0, -64); c.fillStyle = RED; c.fill(); c.restore(); }
function lampI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); line(c, [[0, 40], [0, -10]], INK, 5); line(c, [[0, -10], [0, -40]], INK, 5); circle(c, 0, -52, 28, INK, '#ffffff', 5); circle(c, 0, -52, 12, GOLD, null, 4); line(c, [[-30, 40], [30, 40]], INK, 5); c.restore(); }
function xray(c, x, y, w, h, a = 1) { // 영상(엑스레이) 화면: 어두운 바탕 + 뼈 윤곽 + 연골(파랑)
  c.save(); c.globalAlpha = a; c.translate(x, y); rr(c, 0, 0, w, h, 10, INK, '#1d2b3a', 6);
  const cx = w / 2; rr(c, cx - 70, 18, 140, h * 0.34, [0, 0, 30, 30], '#e8eef5', null, 4); rr(c, cx - 70, h - 18 - h * 0.34, 140, h * 0.34, [24, 24, 0, 0], '#e8eef5', null, 4);
  c.fillStyle = BLUE; c.beginPath(); c.roundRect(cx - 62, h * 0.5 - 14, 124, 12, 5); c.fill(); c.beginPath(); c.roundRect(cx - 62, h * 0.5 + 2, 124, 12, 5); c.fill(); c.restore(); }
function sceneGround(c, y = GROUND, x0 = 0, x1 = W) { line(c, [[x0, y], [x1, y]], INK, 4); }
function speech(c, x, y, w, h, tailX, a = 1) { c.save(); c.globalAlpha = a; rr(c, x, y, w, h, 18, INK, '#ffffff', 5); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(tailX - 12, y + h - 2); c.lineTo(tailX + 4, y + h + 24); c.lineTo(tailX + 18, y + h - 2); c.fill(); line(c, [[tailX - 12, y + h], [tailX + 4, y + h + 24], [tailX + 18, y + h]], INK, 5); c.restore(); }


// ---------- 입원 절차 영상용 추가 아이콘 ----------
function labelTxt(c, x, y, txt, a = 1, size = 44) { c.save(); c.globalAlpha = a; c.font = `${size}px KR`; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(txt, x, y); c.restore(); }
function insuranceCard(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -46, -30, 92, 60, 8, INK, '#ffffff', 5); line(c, [[-30, -8], [-14, -8]], GOLD, 7); line(c, [[-22, -16], [-22, 0]], GOLD, 7); line(c, [[0, -10], [34, -10]], '#999999', 4); line(c, [[0, 6], [34, 6]], '#999999', 4); c.restore(); }
function referralI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -34, -42, 68, 84, 6, INK, '#ffffff', 5); line(c, [[-20, -22], [20, -22]], '#999999', 4); line(c, [[-20, -8], [20, -8]], '#999999', 4); line(c, [[-20, 6], [8, 6]], '#999999', 4); line(c, [[6, 26], [26, 26]], GOLD, 6); line(c, [[18, 18], [28, 26], [18, 34]], GOLD, 6); c.restore(); }
function bedI(c, x, y, s = 1, patient = false) { c.save(); c.translate(x, y); c.scale(s, s);
  line(c, [[-90, 0], [90, 0]], INK, 5); line(c, [[-90, 0], [-90, -50]], INK, 5); line(c, [[90, 0], [90, -22]], INK, 5); rr(c, -88, -28, 178, 24, 6, INK, '#fff7e0', 5);
  if (patient) { circle(c, -62, -54, 18, INK, '#ffffff', 5); line(c, [[-44, -44], [60, -38]], INK, 5); line(c, [[60, -38], [84, -34]], INK, 5); }
  c.restore(); }
function deskI(c, x, y, w = 200) { rr(c, x, y - 70, w, 70, 6, INK, '#ffffff', 5); }
function planCard(c, cx, cy, sc, a, ticks) {
  c.save(); c.globalAlpha = a; c.translate(cx, cy); c.scale(sc, sc); rr(c, -130, -150, 260, 300, 18, INK, '#ffffff', 5); rr(c, -40, -166, 80, 24, 8, INK, '#ffffff', 4);
  const icons = [
    (k) => { rr(k, -40, -24, 80, 48, 6, INK, '#1d2b3a', 4); k.fillStyle = BLUE; k.fillRect(-26, -3, 52, 6); line(k, [[-26, -14], [26, -14]], '#e8eef5', 4); line(k, [[-26, 14], [26, 14]], '#e8eef5', 4); },
    (k) => { pill(k, -26, 0, 0.3, 0.8); lampI(k, 28, 14, 0.5); },
    (k) => { withS(k, 0, 40, 0.38, (kk) => figure(kk, 0, 0, { ...STAND, face: 'smile' })); },
  ];
  [0, 1, 2].forEach((i) => { const y = -88 + i * 88; rr(c, -108, y - 24, 48, 48, 8, INK, null, 5); c.save(); c.translate(26, y); icons[i](c); c.restore(); if (ticks[i] > 0) { c.save(); c.globalAlpha = a * ticks[i]; check(c, -84, y, 1.2); c.restore(); } });
  c.restore();
}

// ---------- 국소마취 수술 영상용 추가 아이콘 ----------
function zipperI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -11, -40, 22, 80, 4, INK, '#ffffff', 5); for (let i = 0; i < 6; i++) line(c, [[-11, -28 + i * 11], [11, -28 + i * 11]], '#999999', 3); circle(c, 0, -46, 8, INK, '#ffffff', 4); c.restore(); }
function buckleI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -36, -24, 72, 48, 6, INK, '#ffffff', 5); rr(c, -22, -12, 44, 24, 4, INK, null, 4); line(c, [[0, -12], [0, 12]], INK, 5); c.restore(); }
function buttonI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); circle(c, 0, 0, 22, INK, '#ffffff', 5); [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(([a, b]) => circle(c, a, b, 2.5, null, INK)); c.restore(); }
function trouserI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); line(c, [[-36, -70], [36, -70], [40, 64], [8, 64], [0, -16], [-8, 64], [-40, 64], [-36, -70]], INK, 5); line(c, [[-36, -58], [36, -58]], INK, 4); c.restore(); }
function towelI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -44, -14, 88, 28, 6, INK, '#fff7e0', 4); line(c, [[-22, -14], [-22, 14]], '#d9b86a', 3); line(c, [[0, -14], [0, 14]], '#d9b86a', 3); line(c, [[22, -14], [22, 14]], '#d9b86a', 3); c.restore(); }
function iceI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -40, -24, 80, 48, 14, BLUE, '#e3f1ff', 5); [[-20, -4], [4, 6], [20, -8]].forEach(([a, b]) => rr(c, a - 8, b - 8, 16, 16, 3, BLUE, '#ffffff', 3)); line(c, [[-28, -14], [-18, -14]], BLUE, 3); c.restore(); }
function thermoI(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -9, -44, 18, 70, 9, INK, '#ffffff', 5); circle(c, 0, 34, 14, INK, '#ffffff', 5); c.fillStyle = BLUE; c.fillRect(-4, 6, 8, 22); circle(c, 0, 34, 9, null, BLUE); line(c, [[-20, 6], [-12, 6]], INK, 3); line(c, [[-20, -10], [-12, -10]], INK, 3); c.restore(); }
function heartI(c, x, y, s = 1, pulse = 0) { c.save(); c.translate(x, y); const k = s * (1 + 0.12 * Math.sin(pulse)); c.scale(k, k); c.fillStyle = RED; c.beginPath(); c.moveTo(0, 14); c.bezierCurveTo(-30, -6, -20, -28, 0, -13); c.bezierCurveTo(20, -28, 30, -6, 0, 14); c.fill(); c.restore(); }
function pillows(c, x, yBase, n, w = 84, h = 18) { for (let k = 0; k < n; k++) rr(c, x - w / 2, yBase - h * (k + 1), w, h, 8, INK, '#ffffff', 4); }
function bandage(c, x, y, ang = 0) { c.save(); c.translate(x, y); c.rotate(ang); rr(c, -16, -9, 32, 18, 4, INK, '#ffffff', 3); line(c, [[-8, -9], [-8, 9]], '#aaaaaa', 3); line(c, [[0, -9], [0, 9]], '#aaaaaa', 3); line(c, [[8, -9], [8, 9]], '#aaaaaa', 3); c.restore(); }

// 누워 있는 스틱맨: handLift/footLift 0~1 (1 = 심장 높이선 위로 올림)
function lying(c, x, top, handLift, footLift, opts = {}) {
  const hy = top - 14; // 가슴(심장) 높이
  // 침대
  line(c, [[x - 190, top], [x + 230, top]], INK, 5); line(c, [[x - 190, top], [x - 190, top - 50]], INK, 5); line(c, [[x + 230, top], [x + 230, top - 22]], INK, 5);
  rr(c, x - 186, top - 24, 412, 24, 6, INK, '#fff7e0', 5);
  // 머리·몸통
  circle(c, x - 150, top - 50, 24, INK, '#ffffff', 5); c.save(); c.translate(x - 150, top - 50 + 96); face(c, 'smile'); c.restore();
  line(c, [[x - 124, hy - 22], [x + 76, hy - 22]], INK, 5);
  const bodyY = hy - 22;
  // 팔
  const shoulder = [x - 80, bodyY], hand = [x - 30, lerp(bodyY + 10, bodyY - 92, handLift)], elbow = [x - 50, lerp(bodyY + 6, bodyY - 40, handLift)];
  if (handLift > 0.3) pillows(c, x - 21, bodyY - 6, 2, 70, 14); // 팔꿈치가 베개 위에 얹힘
  line(c, [shoulder, elbow, hand], INK, 5);
  // 다리
  const hip = [x + 76, bodyY], knee = [x + 120, lerp(bodyY + 2, bodyY - 30, footLift)], foot = [x + 176, lerp(bodyY + 14, bodyY - 52, footLift)];
  if (footLift > 0.3) pillows(c, x + 181, bodyY + 12, 3, 70); // 종아리·발목이 베개 위에 얹힘
  line(c, [hip, knee, foot], INK, 5);
  // 심장 + 높이선
  heartI(c, x - 40, bodyY, 0.7, opts.t || 0);
  if (opts.level) { c.save(); c.globalAlpha = opts.level; c.setLineDash([16, 10]); line(c, [[x - 230, bodyY - 18], [x + 300, bodyY - 18]], GOLD, 4); c.setLineDash([]); c.restore(); }
  return { hand, foot, hy: bodyY };
}

// 화면 위 진행 띠: 챙길 것 → 주의사항 → 얼음찜질 → 올려 두기 (지나간 단계는 금색으로 남음)
function drawStrip(c, time, alpha) {
  if (alpha <= 0) return; const labels = ['챙길 것', '주의사항', '얼음찜질', '올려 두기'], starts = [10, 24.8, 30, 40], ends = [24.8, 30, 40, 50];
  c.save(); c.globalAlpha = alpha;
  labels.forEach((lb, i) => {
    const cx = 490 + 200 * i, cy = 62;
    const done = seg(time, ends[i], ends[i] + 0.6), act = seg(time, starts[i], starts[i] + 0.6) * (1 - done);
    const pulse = 1 + 0.08 * Math.sin(time * 6) * act;
    c.save(); c.translate(cx, cy); c.scale(pulse, pulse);
    circle(c, 0, 0, 27, done > 0.5 || act > 0.5 ? GOLD : '#bbbbbb', done > 0.5 ? GOLD : (act > 0.5 ? '#fff4d6' : '#ffffff'), act > 0.5 ? 7 : 5);
    c.font = 'bold 34px KR'; c.textAlign = 'center'; c.fillStyle = done > 0.5 ? '#ffffff' : (act > 0.5 ? INK : '#aaaaaa'); c.fillText(String(i + 1), 0, 12); c.restore();
    c.font = '28px KR'; c.textAlign = 'left'; c.fillStyle = (done > 0.5 || act > 0.5) ? INK : '#999999'; c.fillText(lb, cx + 38, cy + 10);
  });
  c.restore();
}

function plusI(c, x, y, s = 1) { line(c, [[x - 11 * s, y], [x + 11 * s, y]], GOLD, 6); line(c, [[x, y - 11 * s], [x, y + 11 * s]], GOLD, 6); }
function nurse(c, x, y, pose, dir = 1) { const f = figure(c, x, y, { ...pose, face: 'smile' }, { dir }); plusI(c, f.head.x, f.head.y - 38, 1); return f; }

// ---------- 장면 ----------
function S1(c, t) { // 훅: 금식이 필요 없는 국소마취 수술
  sceneGround(c);
  const wx = t < 3 ? lerp(-80, 330, seg(t, 0, 3)) : 330;
  const up = seg(t, 3.2, 3.9) * (1 - seg(t, 8.4, 9.0));
  const pose = t < 3 ? { ...walkPose(t * 8), face: 'smile' } : { ...STAND, armR: { a: lerp(0.12, 2.7, up), b: lerp(0.2, 2.7, up) }, face: 'smile' };
  const f = figure(c, wx, GROUND, pose);
  const bc = seg(t, 1.2, 1.9); if (bc > 0) { c.save(); c.globalAlpha = bc; circle(c, f.handR.x, f.handR.y + 4, 16, BLUE, 'rgba(74,144,217,0.25)', 4); c.restore(); }
  const fd = seg(t, 3.6, 4.4) * (1 - seg(t, 8.8, 9.6)); if (fd > 0) { c.save(); c.globalAlpha = fd; food(c, 520, 330); cup(c, 660, 330); check(c, 590, 250, 1.6, GOLD, 11); clock(c, 1020, 330, t * 2); noSign(c, 1020, 330, 1, RED); labelTxt(c, 590, 440, '먹어도 됩니다', 1, 40); labelTxt(c, 1020, 440, '금식 필요 없음', 1, 40); c.restore(); }
  const sh = seg(t, 8.8, 9.6); if (sh > 0) { c.save(); c.globalAlpha = sh; shirt(c, 860, 330, 1.8); c.restore(); }
  const ta = seg(t, 0.4, 1.4); if (ta > 0) { c.save(); c.globalAlpha = ta; c.font = '84px KR'; c.fillStyle = INK; c.textAlign = 'center'; c.fillText('국소마취 수술', 640, 190); line(c, [[420, 214], [860, 214]], GOLD, 6); c.restore(); }
}

function S2(c, t) { // 챙길 것: 금속이 없는 편한 옷, 팔 수술은 팔이 잘 올라가는 상의
  sceneGround(c);
  const up = seg(t, 5.2, 6.2) * (1 - seg(t, 8.6, 9.4));
  figure(c, 290, GROUND, { ...STAND, armR: { a: lerp(0.12, 2.8, up), b: lerp(0.2, 2.8, up) }, face: 'smile' });
  if (up > 0.1) { c.save(); c.globalAlpha = up; line(c, [[370, 300], [370, 230]], GOLD, 7); line(c, [[352, 250], [370, 226], [388, 250]], GOLD, 7); c.restore(); }
  shirt(c, 700, 250, 2.0);
  const ck = seg(t, 3.6, 4.2); if (ck > 0) { c.save(); c.globalAlpha = ck; check(c, 790, 180, 1.4, GOLD, 10); c.restore(); }
  [[0.4, zipperI, 520], [1.0, buckleI, 700], [1.6, buttonI, 880]].forEach(([st, fn, x]) => { const a = seg(t, st, st + 0.5) * (1 - seg(t, 3.0, 3.6)); if (a > 0) { c.save(); c.globalAlpha = a; fn(c, x, 440, 1.2); const xm = seg(t, st + 0.6, st + 1.0); c.globalAlpha = a * xm; xMark(c, x, 440, 1.6); c.restore(); } });
  const lb = seg(t, 3.6, 4.4); if (lb > 0) labelTxt(c, 700, 460, '금속 없는 편한 옷', lb, 44);
  const ar = seg(t, 5.0, 5.8); if (ar > 0) labelTxt(c, 1000, 330, '팔이 잘 올라가는 상의', ar, 40);
}

function S3(c, t) { // 하의 + 주의사항(약, 장신구)
  sceneGround(c);
  const tr = seg(t, 0.3, 1.0) * (1 - seg(t, 4.4, 4.9));
  if (tr > 0) { c.save(); c.globalAlpha = tr; trouserI(c, 560, 330, 2.0); c.setLineDash([14, 10]); line(c, [[440, 360], [700, 360]], GOLD, 4); c.setLineDash([]);
    line(c, [[760, 420], [760, 300]], GOLD, 8); line(c, [[740, 322], [760, 296], [780, 322]], GOLD, 8); labelTxt(c, 560, 525, '무릎 위까지 올라가는 하의', 1, 40); labelTxt(c, 870, 360, '무릎', 1, 38);
    const ck = seg(t, 2.6, 3.2); if (ck > 0) { c.globalAlpha = tr * ck; check(c, 640, 200, 1.5, GOLD, 10); } c.restore(); }
  const b = seg(t, 4.8, 5.6); if (b > 0) {
    c.save(); c.globalAlpha = b;
    const pf = figure(c, 300, GROUND, { ...STAND, armR: { a: 1.0, b: 1.6 }, face: 'smile' });
    pill(c, pf.handR.x + 20, pf.handR.y - 6, 0.3, 1.3);
    const stop = seg(t, 5.4, 6.0), wave = stop * (1 - seg(t, 7.0, 7.4));
    nurse(c, 640, GROUND, { ...STAND, armL: { a: lerp(-0.12, -2.5, wave), b: lerp(-0.05, -2.5, wave) } }, -1); clipboard(c, 588, GROUND - 175);
    const ck2 = seg(t, 7.0, 7.6); if (ck2 > 0) { c.globalAlpha = b * ck2; check(c, 360, 240, 1.4, GOLD, 10); }
    c.restore();
    labelTxt(c, 470, 300, '약은 끊지 마세요', b, 40);
    const j = seg(t, 7.2, 8.0); if (j > 0) { c.save(); c.globalAlpha = j; ring(c, 900, 440); necklace(c, 990, 430, 1.1); earring(c, 1080, 430, 1.2); [900, 990, 1080].forEach((x) => xMark(c, x, 360, 0.7)); labelTxt(c, 990, 520, '장신구는 빼고', 1, 40); c.restore(); }
  }
}

function S4(c, t) { // 수술 후 얼음찜질: 수건을 대고 얼음팩
  sceneGround(c);
  c.save(); c.translate(300, GROUND); c.scale(1.7, 1.7); c.translate(-300, -GROUND);
  bedI(c, 300, GROUND, 1.5);
  const top = GROUND - 42, hx = 330;
  // 앉은 스틱맨
  circle(c, hx, top - 120, 24, INK, '#ffffff', 5); c.save(); c.translate(hx, top - 120 + 96); face(c, 'smile'); c.restore();
  line(c, [[hx, top - 96], [hx, top]], INK, 5);
  line(c, [[hx, top - 78], [hx + 36, top - 60], [hx + 78, top - 56]], INK, 5);            // 팔
  line(c, [[hx, top], [hx + 74, top], [hx + 74, top + 38]], INK, 5);                      // 다리
  const hand = { x: hx + 78, y: top - 56 }, foot = { x: hx + 74, y: top + 38 };
  const bd = seg(t, 0.3, 1.0); if (bd > 0) { c.save(); c.globalAlpha = bd; bandage(c, hand.x, hand.y, 0.05); bandage(c, foot.x, foot.y - 14, 1.55); c.restore(); }
  const tw1 = seg(t, 1.2, 1.8); if (tw1 > 0) { c.save(); c.globalAlpha = tw1; towelI(c, hand.x + 4, hand.y - 6, 0.7); c.restore(); }
  const ic1 = seg(t, 2.0, 2.7); if (ic1 > 0) { c.save(); c.globalAlpha = ic1; iceI(c, hand.x + 4, hand.y - 34, 0.8); c.restore(); }
  const tw2 = seg(t, 2.9, 3.4); if (tw2 > 0) { c.save(); c.globalAlpha = tw2; towelI(c, foot.x + 6, foot.y - 10, 0.7); c.restore(); }
  const ic2 = seg(t, 3.6, 4.2); if (ic2 > 0) { c.save(); c.globalAlpha = ic2; iceI(c, foot.x + 8, foot.y - 36, 0.8); c.restore(); }
  const rp = seg(t, 2.4, 3.2) * (1 - seg(t, 4.8, 5.4)); if (rp > 0) { c.save(); c.globalAlpha = rp * 0.6; [0, 1, 2].forEach((i) => { c.strokeStyle = BLUE; c.lineWidth = 3; c.beginPath(); c.arc(hand.x + 4, hand.y - 34, 34 + i * 12 + (t * 18) % 12, -0.6, 0.6); c.stroke(); }); c.restore(); }
  c.restore();
  labelTxt(c, 300, 215, '수건 + 얼음팩', seg(t, 1.2, 2.0), 44);
  // 시간·횟수는 정해져 있지 않음, 너무 차갑지 않게만
  const clk = seg(t, 5.2, 6.0); if (clk > 0) { c.save(); c.globalAlpha = clk; clock(c, 780, 290, 2.2); line(c, [[720, 360], [750, 370], [780, 360], [810, 370], [840, 360]], GOLD, 5); labelTxt(c, 780, 430, '시간·횟수 자유', 1, 38); c.restore(); }
  const th = seg(t, 7.2, 8.0); if (th > 0) { c.save(); c.globalAlpha = th; thermoI(c, 1090, 290, 1.4); check(c, 1150, 220, 1.4, GOLD, 10); labelTxt(c, 1090, 430, '너무 차갑지 않게', 1, 38); c.restore(); }
}

function S5(c, t) { // 손은 심장보다 높이, 발도 누워서 심장보다 높이
  sceneGround(c);
  const top = GROUND - 2, x0 = 470;
  c.save(); c.translate(470, GROUND); c.scale(1.6, 1.6); c.translate(-470, -GROUND);
  const hl = seg(t, 2.0, 4.0) , fl = seg(t, 5.0, 7.0);
  const lv = seg(t, 0.4, 1.2);
  const st = lying(c, x0, top, hl, fl, { level: lv, t: t * 6 });
  const hand = st.hand, foot = st.foot;
  c.save(); towelI(c, hand[0], hand[1] - 4, 0.5); iceI(c, hand[0], hand[1] - 26, 0.55); towelI(c, foot[0], foot[1] - 4, 0.5); iceI(c, foot[0], foot[1] - 26, 0.55); c.restore();
  if (lv > 0) labelTxt(c, x0 - 190, st.hy - 96, '심장 높이', lv, 38);
  const ah = seg(t, 3.0, 3.8); if (ah > 0) { c.save(); c.globalAlpha = ah; line(c, [[x0 + 24, st.hy - 40], [x0 + 24, st.hy - 120]], GOLD, 7); line(c, [[x0 + 6, st.hy - 98], [x0 + 24, st.hy - 122], [x0 + 42, st.hy - 98]], GOLD, 7); check(c, x0 + 70, st.hy - 120, 1.2, GOLD, 9); c.restore(); }
  const af = seg(t, 6.2, 7.0); if (af > 0) { c.save(); c.globalAlpha = af; line(c, [[x0 + 300, st.hy - 40], [x0 + 300, st.hy - 120]], GOLD, 7); line(c, [[x0 + 282, st.hy - 98], [x0 + 300, st.hy - 122], [x0 + 318, st.hy - 98]], GOLD, 7); check(c, x0 + 350, st.hy - 120, 1.2, GOLD, 9); c.restore(); }
  c.restore();
}

function S6(c, t) { // 올리면 ○, 내리면 ×: 붓고 통증
  sceneGround(c);
  const one = (x, scale, footLift, swell, check_) => {
    c.save(); c.translate(x, GROUND); c.scale(scale, scale); c.translate(-470, -GROUND);
    const st = lying(c, 470, GROUND - 2, 1, footLift, { level: 1, t: t * 6 });
    iceI(c, st.hand[0], st.hand[1] - 26, 0.55);
    if (swell > 0) { c.save(); c.globalAlpha = swell; c.strokeStyle = RED; c.lineWidth = 6; c.beginPath(); c.arc(st.foot[0], st.foot[1], 22 + 12 * swell, 0, Math.PI * 2); c.stroke(); for (let i = 0; i < 5; i++) { const a = -0.4 + i * 0.5; line(c, [[st.foot[0] + Math.cos(a) * 44, st.foot[1] + Math.sin(a) * 44 - 10], [st.foot[0] + Math.cos(a) * 62, st.foot[1] + Math.sin(a) * 62 - 10]], RED, 5); } c.restore(); }
    if (check_ > 0) { c.save(); c.globalAlpha = check_; check(c, st.foot[0] + 20, st.foot[1] - 56, 1.6, GOLD, 11); c.restore(); }
    c.restore();
  };
  const lowerK = seg(t, 0.6, 2.0), back = seg(t, 7.0, 8.2);
  one(330, 0.95, clamp(lerp(1, 0, lowerK) + back), seg(t, 2.0, 3.0) * (1 - back), 0);
  one(950, 0.95, 1, 0, seg(t, 3.0, 3.6));
  line(c, [[640, 200], [640, 520]], GOLD, 4);
  const xk = seg(t, 3.0, 3.6) * (1 - back); if (xk > 0) { c.save(); c.globalAlpha = xk; xMark(c, 330, 270, 3.4); c.restore(); labelTxt(c, 330, 385, '내리면', xk, 46); }
  const ok = seg(t, 3.0, 3.6); if (ok > 0) { c.save(); c.globalAlpha = ok; circle(c, 950, 270, 52, GOLD, null, 13); c.restore(); labelTxt(c, 950, 385, '올리면', ok, 46); }
}

// 장면 위 큰 소제목: 번호(0이면 번호 없음) + 핵심 한 줄
function header(c, num, text, a) {
  c.save(); c.globalAlpha = a; c.font = '58px KR'; const w = c.measureText(text).width, off = num ? 70 : 0, x0 = 640 - (off + w) / 2;
  if (num) { circle(c, x0 + 28, 130, 30, GOLD, GOLD, 4); c.font = 'bold 40px KR'; c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.fillText(String(num), x0 + 28, 144); }
  c.font = '58px KR'; c.textAlign = 'left'; c.lineJoin = 'round'; c.lineWidth = 8; c.strokeStyle = '#ffffff'; c.strokeText(text, x0 + off, 148); c.fillStyle = INK; c.fillText(text, x0 + off, 148); c.restore();
}
const HEADS = [
  [],
  [[0.3, 9.7, 1, '챙길 것 · 편한 옷']],
  [[0.3, 4.6, 1, '챙길 것 · 하의'], [4.8, 9.7, 2, '주의사항']],
  [[0.3, 9.7, 3, '수술 후 · 얼음찜질']],
  [[0.3, 9.7, 4, '손·발은 심장보다 높이']],
  [[0.3, 9.7, 4, '올리면 ○ · 내리면 ×']],
  [[0.3, 9.7, 0, '꼭 기억하세요']],
  [],
];

function S7(c, t) { // 꼭 기억하세요: 핵심 요약 카드
  const cards = [
    [0.8, 240, 262, '편한 옷', (cx, cy) => shirt(c, cx, cy - 18, 1.1), 'ok'],
    [1.8, 640, 262, '약은 그대로', (cx, cy) => { pill(c, cx, cy - 18, 0.3, 1.6); }, 'ok'],
    [2.8, 1040, 262, '장신구는 빼기', (cx, cy) => { ring(c, cx - 70, cy - 14); necklace(c, cx, cy - 22, 0.9); earring(c, cx + 70, cy - 24, 1.0); }, 'x'],
    [4.4, 440, 450, '수술 후 얼음찜질', (cx, cy) => { towelI(c, cx - 38, cy - 8, 0.7); iceI(c, cx + 38, cy - 22, 0.8); }, 'ok'],
    [6.0, 840, 450, '손·발은 심장보다 높이', (cx, cy) => { heartI(c, cx - 36, cy - 10, 1.0, t * 6); line(c, [[cx + 40, cy + 6], [cx + 40, cy - 46]], GOLD, 8); line(c, [[cx + 24, cy - 28], [cx + 40, cy - 50], [cx + 56, cy - 28]], GOLD, 8); }, 'ok'],
  ];
  cards.forEach(([st, cx, cy, lb, icon, mark]) => {
    const a = seg(t, st, st + 0.7); if (a <= 0) return;
    c.save(); c.globalAlpha = a; const pop = 0.92 + 0.08 * a; c.translate(cx, cy); c.scale(pop, pop); c.translate(-cx, -cy);
    rr(c, cx - 180, cy - 84, 360, 168, 18, INK, '#ffffff', 5); icon(cx, cy);
    fitText(c, lb, 320, 38, cx, cy + 66, INK);
    const mk = seg(t, st + 0.7, st + 1.3); if (mk > 0) { c.globalAlpha = a * mk; if (mark === 'ok') check(c, cx + 140, cy - 54, 1.1, GOLD, 9); else xMark(c, cx + 140, cy - 54, 0.9); }
    c.restore();
  });
}

function S8(c, t) { // 마무리: 배웅 + 안내 카드
  sceneGround(c);
  door(c, 200, GROUND, 200);
  const wv = seg(t, 0.6, 1.2) * (1 - seg(t, CARD_AT - 0.6, CARD_AT));
  c.save(); c.globalAlpha = 1 - seg(t, CARD_AT, CARD_AT + 0.6); nurse(c, 400, GROUND, { ...STAND, armL: { a: lerp(-0.12, -2.5 - 0.35 * Math.sin(t * 12), wv), b: lerp(-0.05, -2.5 - 0.35 * Math.sin(t * 12), wv) } }, -1); c.restore();
  glow(c, 265, GROUND - 100, 220, '#e8a317', seg(t, 0.2, 1.0) * (1 - seg(t, CARD_AT - 0.5, CARD_AT + 0.5)));
  const card = seg(t, CARD_AT, CARD_AT + 1.0); if (card > 0) drawCard(c, card, ['일반 안내이며 개인 상태에 따라 다를 수 있습니다.', '정확한 안내는 김진일 원장님께 확인하세요.']);
}

const CAPS = [
  [[0.4, 4.8, '국소마취 수술은 금식이 필요 없지만,'], [5.0, 9.6, '알아 둘 것이 있습니다.']],
  [[0.3, 4.6, '금속이 들어가지 않은 편한 옷을 입고 오세요.'], [4.8, 9.7, '팔 수술은 팔이 잘 올라가는 상의를 입어 주세요.']],
  [[0.3, 4.6, '다리 수술은 무릎 위까지 올라가는 하의를 입으세요.'], [4.8, 9.7, '약은 임의로 끊지 말고, 장신구는 빼고 오세요.']],
  [[0.3, 4.8, '수술 후에는 수술 부위에 수건을 대고 얼음찜질을 해 주세요.'], [5.0, 9.7, '시간과 횟수는 정해져 있지 않고, 너무 차갑지 않게만 해 주세요.']],
  [[0.3, 4.6, '손은 심장보다 높이,'], [4.8, 9.7, '발도 누워서 심장보다 높이 올려 주세요.']],
  [[0.3, 9.7, '내리면 붓고 통증이 생깁니다.']],
  [[0.3, 2.6, '꼭 기억하세요.'], [2.8, 6.2, '편한 옷, 약은 그대로, 장신구는 빼고,'], [6.4, 9.7, '수술 후에는 얼음찜질, 손과 발은 심장보다 높이.']],
  [[0.3, 9.7, '궁금한 점은 김진일 원장님께 확인하세요.']],
];

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];

// 장면별 실제 길이(초). 장면 안의 동작·자막은 0~10 기준 시간으로 설계했고, 길이에 맞춰 천천히 늘려 재생한다.
const DURS = [13, 14, 14, 15, 14, 13, 13, 12];
const LAST = DURS.length - 1, CARD_AT = 3.0; // 마지막 장면: 안내 카드가 뜨는 시점(0~10 기준)
if (DURS.reduce((a, b) => a + b, 0) !== DUR) throw new Error('DURS 합계와 DUR이 다릅니다');
function drawFrame0(c, time) {
  let si = 0, acc = 0; while (si < DURS.length - 1 && time >= acc + DURS[si]) { acc += DURS[si]; si++; }
  const tl = time - acc, t = tl * 10 / DURS[si];
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
  SCENES[si](c, t);
  // 장면 경계 페이드
  const fadeIn = si > 0 ? 1 - seg(tl, 0, 0.35) : 0, fadeOut = seg(tl, DURS[si] - (si < LAST ? 0.35 : 1.0), DURS[si]);
  const f = Math.max(fadeIn, fadeOut);
  if (f > 0) { c.save(); c.globalAlpha = f; c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.restore(); }
  // 진행 띠 (1~4단계)
  { const sa = si === 0 ? seg(t, 3, 4.5) : si === LAST ? 1 - seg(t, CARD_AT, CARD_AT + 1.0) : 1; drawStrip(c, si * 10 + t, sa); }
  // 병원 로고 (왼쪽 위, 안내 카드가 나오면 카드 안 로고로 대체)
  { const la = si === LAST ? 1 - seg(t, CARD_AT, CARD_AT + 1.0) : 1; if (la > 0) { c.save(); c.globalAlpha = la; const lh = 100, lw = LOGO.width * lh / LOGO.height; c.drawImage(LOGO, 28, 12, lw, lh); c.restore(); } }
  // 장면 소제목 (번호 + 핵심 한 줄)
  for (const [a, b, num, txt] of HEADS[si]) { if (t >= a && t <= b) header(c, num, txt, Math.max(Math.min(seg(t, a, a + 0.4), 1 - seg(t, b - 0.3, b)), 0)); }
  // 자막
  for (const [a, b, txt] of CAPS[si]) {
    if (t >= a && t <= b) { const al = Math.min(seg(t, a, a + 0.3), 1 - seg(t, b - 0.3, b)); caption(c, txt, Math.max(al, 0)); }
  }
}

function drawFrame(c, time) { c.save(); c.scale(OW / W, OH / H); drawFrame0(c, time); c.restore(); }

// ---------- 실행 ----------
const args = process.argv.slice(2);
const frameIdx = args.indexOf('--frame');
const canvas = createCanvas(OW, OH), ctx = canvas.getContext('2d');
if (frameIdx >= 0) {
  const secs = args.slice(frameIdx + 1).map(Number);
  for (const s of secs) { drawFrame(ctx, s); fs.writeFileSync(`${process.env.FRAME_DIR || '.'}/frame_${String(s).replace('.', '_')}.png`, canvas.toBuffer('image/png')); }
  console.log('frames saved:', secs.join(', '));
} else {
  const out = args[0] || 'videos/local-anesthesia-surgery/local-anesthesia-surgery.mp4';
  fs.mkdirSync(out.split('/').slice(0, -1).join('/') || '.', { recursive: true });
  const ff = spawn(process.env.FFMPEG || 'ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${OW}x${OH}`, '-r', String(FPS), '-i', '-',
    '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = FPS * DUR;
  for (let i = 0; i < total; i++) {
    drawFrame(ctx, i / FPS);
    const buf = Buffer.from(canvas.data());
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', (code) => (code === 0 ? res() : rej(new Error('ffmpeg exit ' + code)))));
  console.log('done:', out);
}
