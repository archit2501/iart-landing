/* Everything printed on or stamped into the volume is drawn here on 2D canvases. */
const PW = 1024, PH = 1448;
const INK = "#17191a", SOFT = "#4b5052", PAPER = "#f6f7f5";
const BODY = '"Tiro", "Times New Roman", serif';
const DISPLAY = '"Rozha", "Times New Roman", serif';
const TEXT = '"Anek", system-ui, sans-serif';

export function canvas(w = PW, h = PH) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return c;
}

function lines(ctx, text, width) {
  const out = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? line + " " + word : word;
    if (line && ctx.measureText(next).width > width) { out.push(line); line = word; }
    else line = next;
  }
  if (line) out.push(line);
  return out;
}

/* Largest size at which `text` fits the box, so any title a visitor types still fits. */
function fit(ctx, text, width, maxLines, max, min, family) {
  for (let size = max; size > min; size -= 3) {
    ctx.font = `400 ${size}px ${family}`;
    const ls = lines(ctx, text, width);
    if (ls.length <= maxLines && ls.every((l) => ctx.measureText(l).width <= width)) return { size, ls };
  }
  ctx.font = `400 ${min}px ${family}`;
  let ls = lines(ctx, text, width).flatMap((l) => {
    if (ctx.measureText(l).width <= width) return [l];
    const parts = []; let part = "";
    for (const ch of l) { if (ctx.measureText(part + ch).width > width) { parts.push(part); part = ""; } part += ch; }
    return [...parts, part];
  });
  if (ls.length > maxLines) { ls = ls.slice(0, maxLines); ls[maxLines - 1] = ls[maxLines - 1].replace(/.{2}$/, "\u2026"); }
  return { size: min, ls };
}

/* White where the foil goes, black where the cloth stays bare. */
export function drawCoverFoil(c, { title, name, line }, seal) {
  const ctx = c.getContext("2d");
  const { width: w, height: h } = c;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  const cx = w / 2;

  ctx.lineWidth = 7; ctx.strokeRect(56, 56, w - 112, h - 112);
  ctx.lineWidth = 2.5; ctx.strokeRect(74, 74, w - 148, h - 148);

  const t = fit(ctx, title, w - 260, 4, 104, 50, DISPLAY);
  const lh = t.size * 1.08;
  let y = 330 - ((t.ls.length - 1) * lh) / 2 + t.size * 0.32;
  for (const l of t.ls) { ctx.fillText(l, cx, y); y += lh; }

  ctx.font = `500 33px ${TEXT}`;
  const small = line.filter(Boolean);
  small.forEach((l, i) => ctx.fillText(l, cx, 612 + i * 42 - (small.length - 1) * 8));

  if (seal) {
    const s = 420;
    ctx.save();
    ctx.drawImage(tint(seal, s, "#fff"), cx - s / 2, 700);
    ctx.restore();
  }
  const n = fit(ctx, name, w - 280, 1, 60, 30, DISPLAY);
  ctx.fillText(n.ls[0], cx, 1238);
  ctx.font = `500 33px ${TEXT}`;
  ctx.fillText(String(new Date().getFullYear()), cx, 1300);
}

const tints = new Map();
function tint(img, s, colour) {
  const key = s + colour;
  if (tints.has(key)) return tints.get(key);
  const c = canvas(s, s), x = c.getContext("2d");
  x.drawImage(img, 0, 0, s, s);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = colour; x.fillRect(0, 0, s, s);
  tints.set(key, c);
  return c;
}

export function drawSpineFoil(c, { title }, thick) {
  const ctx = c.getContext("2d"), { width: w, height: h } = c;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  for (const y of [70, 92, 250, h - 92, h - 70, h - 250]) ctx.fillRect(0, y - 4, w, y % 11 === 0 ? 4 : 8);
  ctx.save();
  ctx.translate(w / 2, h / 2); ctx.rotate(Math.PI / 2);
  /* the canvas is square to the spine, so undo the squeeze across its thickness */
  const squeeze = (w / h) / (thick / 3.08);
  ctx.scale(1, squeeze);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  /* a thick volume has room for two lines, a thin one for one */
  const deep = thick >= 0.4, f = fit(ctx, title, h - 600, deep ? 2 : 1, deep ? 145 * thick + 10 : 420 * thick, 20, DISPLAY);
  /* even out the two lines, so no word is left on its own */
  for (let width = h - 600; f.ls.length === 2 && width > 200; width -= 20) { const ls = lines(ctx, title, width); if (ls.length > 2 || ls.some((l) => ctx.measureText(l).width > width)) break; f.ls = ls; }
  f.ls.forEach((l, i) => ctx.fillText(l, 0, 4 + (i - (f.ls.length - 1) / 2) * f.size * 1.12));
  ctx.restore();
}

/* ---- Pages of the example thesis ---- */
function sheet(side) {
  const c = canvas(), ctx = c.getContext("2d");
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, PW, PH);
  ctx.fillStyle = INK; ctx.textBaseline = "alphabetic";
  const m = side === "right" ? { l: 170, r: 110 } : { l: 110, r: 170 };
  return { c, ctx, x: m.l, w: PW - m.l - m.r, side };
}
function finish(p, folio) {
  const { ctx, side } = p;
  if (folio) { ctx.font = `400 25px ${BODY}`; ctx.fillStyle = SOFT; ctx.textAlign = "center"; ctx.fillText(folio, p.x + p.w / 2, PH - 78); }
  /* the shade that falls into the gutter */
  const g = side === "right" ? ctx.createLinearGradient(0, 0, 190, 0) : ctx.createLinearGradient(PW, 0, PW - 190, 0);
  g.addColorStop(0, "rgba(20,24,26,.34)"); g.addColorStop(0.18, "rgba(20,24,26,.15)"); g.addColorStop(0.55, "rgba(20,24,26,.04)"); g.addColorStop(1, "rgba(20,24,26,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
  return p.c;
}
function para(p, text, y, { size = 29, lh = 46, indent = 0, align = "justify", colour = INK } = {}) {
  const { ctx } = p;
  ctx.font = `400 ${size}px ${BODY}`; ctx.fillStyle = colour; ctx.textAlign = "left";
  const words = text.split(/\s+/); let row = [], first = true;
  const flush = (last) => {
    const x0 = p.x + (first ? indent : 0), width = p.w - (first ? indent : 0);
    const natural = row.reduce((a, w) => a + ctx.measureText(w).width, 0);
    const space = last || align !== "justify" ? ctx.measureText(" ").width : (width - natural) / Math.max(1, row.length - 1);
    let x = x0;
    for (const w of row) { ctx.fillText(w, x, y); x += ctx.measureText(w).width + space; }
    y += lh; row = []; first = false;
  };
  for (const w of words) {
    const width = p.w - (first ? indent : 0);
    if (row.length && ctx.measureText([...row, w].join(" ")).width > width) flush(false);
    row.push(w);
  }
  flush(true);
  return y;
}
function heading(p, text, y, size = 42) {
  p.ctx.font = `400 ${size}px ${BODY}`; p.ctx.fillStyle = INK; p.ctx.textAlign = "left";
  p.ctx.fillText(text, p.x, y);
  return y + size * 1.35;
}
function chapter(p, n, title) {
  const { ctx } = p;
  ctx.textAlign = "center"; ctx.fillStyle = INK;
  ctx.font = `400 34px ${BODY}`; ctx.fillText(`Chapter ${n}`, p.x + p.w / 2, 200);
  ctx.font = `400 54px ${BODY}`; ctx.fillText(title, p.x + p.w / 2, 272);
  return 380;
}

export function titlePage({ title, name, line }, seal) {
  const p = sheet("right"), { ctx } = p, cx = p.x + p.w / 2;
  ctx.textAlign = "center";
  const t = fit(ctx, title, p.w - 60, 4, 70, 38, BODY);
  let y = 270;
  for (const l of t.ls) { ctx.fillText(l, cx, y); y += t.size * 1.2; }
  ctx.font = `400 31px ${BODY}`; ctx.fillStyle = SOFT;
  line.filter(Boolean).forEach((l, i) => ctx.fillText(l, cx, 620 + i * 44));
  if (seal) ctx.drawImage(tint(seal, 330, INK), cx - 165, 730);
  ctx.fillStyle = INK; ctx.font = `400 46px ${BODY}`; ctx.fillText(name, cx, 1190);
  return finish(p);
}

function declarationPage() {
  const p = sheet("left"), { ctx } = p;
  ctx.textAlign = "center"; ctx.font = `400 54px ${BODY}`; ctx.fillText("Declaration", p.x + p.w / 2, 300);
  let y = para(p, "I declare that this thesis is my own work. The question, the data and the conclusions are mine, and every source I have used is acknowledged.", 430, { size: 33, lh: 58, indent: 60 });
  y = para(p, "No part of it has been submitted for another degree.", y + 20, { size: 33, lh: 58, indent: 60 });
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x + 330, 960); ctx.lineTo(p.x + p.w, 960); ctx.stroke();
  ctx.font = `400 28px ${BODY}`; ctx.textAlign = "right"; ctx.fillStyle = SOFT; ctx.fillText("Signature of the candidate", p.x + p.w, 1004);
  return finish(p, "ii");
}

function contentsPage() {
  const p = sheet("right"), { ctx } = p;
  ctx.textAlign = "center"; ctx.font = `400 54px ${BODY}`; ctx.fillText("Contents", p.x + p.w / 2, 230);
  const rows = [["1", "Introduction", "1", 0], ["1.1", "From a broad area to one question", "4", 1], ["2", "Review of literature", "11", 0], ["2.1", "How the studies were found", "12", 1], ["2.2", "What they agree on", "19", 1], ["2.3", "What nobody has asked", "27", 1], ["3", "Method", "33", 0], ["3.1", "Who was asked, and how", "34", 1], ["3.2", "Plan of analysis", "41", 1], ["4", "Results", "49", 0], ["4.1", "The sample", "50", 1], ["4.2", "Sleep and semester marks", "56", 1], ["5", "Discussion", "71", 0], ["6", "Conclusion", "88", 0], ["", "References", "93", 0]];
  let y = 350;
  for (const [n, t, f, d] of rows) {
    ctx.font = `400 ${d ? 29 : 33}px ${BODY}`; ctx.fillStyle = d ? SOFT : INK; ctx.textAlign = "left";
    const x = p.x + (d ? 54 : 0); ctx.fillText(n, x, y); ctx.fillText(t, x + (d ? 66 : 54), y);
    const from = x + (d ? 66 : 54) + ctx.measureText(t).width + 16; ctx.textAlign = "right"; ctx.fillText(f, p.x + p.w, y);
    const to = p.x + p.w - ctx.measureText(f).width - 16;
    for (let q = to; q > from; q -= 13) { ctx.beginPath(); ctx.arc(q, y - 3, 1.7, 0, 7); ctx.fill(); }
    y += d ? 54 : 66;
  }
  return finish(p, "iv");
}

function questionPage() {
  const p = sheet("left"), { ctx } = p;
  let y = heading(p, "1.1 From a broad area to one question", 190);
  y = para(p, "Student sleep is too wide a subject for one thesis. Each step below removes something that this study cannot answer with the time and access available.", y + 10);
  const steps = [["Sleep in young adults", 1], ["Sleep in university students", 0.84], ["Sleep in hostel students", 0.68], ["Sleep and semester marks", 0.56]];
  y += 30;
  steps.forEach(([t, k], i) => {
    const w = p.w * k, x = p.x + (p.w - w) / 2;
    ctx.strokeStyle = INK; ctx.lineWidth = i === 3 ? 5 : 2; ctx.strokeRect(x, y, w, 104);
    ctx.font = `400 ${i === 3 ? 30 : 31}px ${BODY}`; ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.fillText(t, p.x + p.w / 2, y + 63);
    if (i < 3) { ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x + p.w / 2, y + 104); ctx.lineTo(p.x + p.w / 2, y + 150); ctx.moveTo(p.x + p.w / 2 - 9, y + 138); ctx.lineTo(p.x + p.w / 2, y + 150); ctx.lineTo(p.x + p.w / 2 + 9, y + 138); ctx.stroke(); }
    y += 152;
  });
  ctx.font = `400 26px ${BODY}`; ctx.fillStyle = SOFT; ctx.fillText("Figure 1.1 Narrowing the question", p.x + p.w / 2, y + 12);
  para(p, "The question for this thesis is therefore: do hostel students who sleep longer also earn higher semester marks?", y + 84);
  return finish(p, "4");
}

function literaturePage() {
  const p = sheet("right");
  let y = chapter(p, 2, "Review of literature");
  y = para(p, "This chapter reviews the studies that bear on the question set out in Chapter 1. It first records how they were found, so that another reader could repeat the search and reach the same list.", y, { indent: 50 });
  y = para(p, "It then compares them on four points: who was studied, how sleep was measured, how marks were recorded, and what was concluded.", y + 6, { indent: 50 });
  y = heading(p, "2.1 How the studies were found", y + 50, 38);
  y = para(p, "Three databases were searched with the same string. Titles were screened first, then abstracts, then full papers. The reason for each exclusion was written down at the time.", y + 6);
  y = para(p, "Studies were kept if they measured sleep directly or by diary, reported marks from university records, and gave enough detail to compare the size of the effect.", y + 6, { indent: 50 });
  para(p, "Reviews and opinion pieces were read for background but were not counted.", y + 6, { indent: 50 });
  return finish(p, "11");
}

function tablePage() {
  const p = sheet("left"), { ctx } = p;
  ctx.font = `400 27px ${BODY}`; ctx.fillStyle = INK; ctx.textAlign = "left"; ctx.fillText("Table 2.1 How the studies compare", p.x, 190);
  const cols = [0, 190, 400, 580], head = ["Study", "Sleep by", "Marks from", "Design"];
  const rows = [["Study 1", "Diary", "Records", "One time"], ["Study 2", "Recall", "Self-report", "One time"], ["Study 3", "Wrist device", "Records", "Two terms"], ["Study 4", "Recall", "Records", "One time"], ["Study 5", "Diary", "Self-report", "One time"], ["Study 6", "Diary", "Records", "Two terms"]];
  let y = 226; const rule = (lw) => { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(p.x, y); ctx.lineTo(p.x + p.w, y); ctx.stroke(); };
  rule(4); y += 50; ctx.font = `400 30px ${BODY}`; head.forEach((h, i) => ctx.fillText(h, p.x + cols[i], y)); y += 24; rule(2); y += 52;
  for (const r of rows) { ctx.font = `400 29px ${BODY}`; r.forEach((v, i) => ctx.fillText(v, p.x + cols[i], y)); y += 56; }
  y -= 22; rule(4);
  y = heading(p, "2.3 What nobody has asked", y + 100, 38);
  y = para(p, "None of these studies looked only at students who live in a hostel, where the hours of sleep depend on roommates, mess timings and shared rooms.", y + 6);
  para(p, "That is the gap this thesis sets out to fill.", y + 6, { indent: 50 });
  return finish(p, "27");
}

function methodPage() {
  const p = sheet("right");
  let y = chapter(p, 3, "Method");
  y = para(p, "A one-time survey was chosen because it could be completed within a single semester. It can show whether sleep and marks move together. It cannot show that one causes the other.", y, { indent: 50 });
  y = heading(p, "3.1 Who was asked, and how", y + 50, 38);
  y = para(p, "Every student in four hostels was invited. Sleep was recorded for seven nights in a diary, and semester marks were taken from the examination office with written consent.", y + 6);
  y = heading(p, "3.2 Plan of analysis", y + 50, 38);
  y = para(p, "The plan was fixed before any data were seen. The relation between sleep and marks is tested with a correlation coefficient, reported with its confidence interval.", y + 6);
  para(p, "The null hypothesis is that there is no association between the two.", y + 6, { indent: 50 });
  return finish(p, "33");
}

/* 212 made-up points whose correlation is exactly the 0.31 quoted in the text. */
export function samplePoints(n = 212, r = 0.31) {
  let seed = 20260704;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return (seed + 0.5) / 4294967296; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const unit = (v) => { const m = v.reduce((a, b) => a + b) / n; const d = v.map((q) => q - m); const s = Math.sqrt(d.reduce((a, b) => a + b * b, 0) / n); return d.map((q) => q / s); };
  const a = unit(Array.from({ length: n }, gauss)), b = unit(Array.from({ length: n }, gauss));
  const ab = a.reduce((t, q, i) => t + q * b[i], 0) / n;
  const e = unit(b.map((q, i) => q - ab * a[i]));
  return a.map((q, i) => [q, r * q + Math.sqrt(1 - r * r) * e[i]]);
}
function figurePage() {
  const p = sheet("left"), { ctx } = p;
  let y = heading(p, "4.1 The sample", 190);
  y = para(p, "Of the students invited, 212 returned a complete diary. Figure 4.1 plots each of them once.", y + 6);
  const x0 = p.x + 80, y0 = y + 30, w = p.w - 90, h = 560;
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 + h); ctx.lineTo(x0 + w, y0 + h); ctx.stroke();
  const X = (z) => x0 + w * (0.5 + z / 6.4), Y = (z) => y0 + h * (0.5 - z / 6.4);
  ctx.fillStyle = "rgba(23,25,26,.62)";
  for (const [a, b] of samplePoints()) { ctx.beginPath(); ctx.arc(X(a), Y(b), 5.4, 0, 7); ctx.fill(); }
  ctx.strokeStyle = "#a3111f"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X(-3), Y(-0.93)); ctx.lineTo(X(3), Y(0.93)); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = `400 26px ${BODY}`; ctx.textAlign = "center";
  [4, 5, 6, 7, 8, 9].forEach((v, i) => ctx.fillText(v, x0 + (w * (i + 0.5)) / 6, y0 + h + 38));
  ctx.fillText("Hours of sleep a night", x0 + w / 2, y0 + h + 82);
  ctx.save(); ctx.translate(p.x + 22, y0 + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText("Semester marks", 0, 0); ctx.restore();
  ctx.fillStyle = SOFT; ctx.fillText("Figure 4.1 Sleep and marks for 212 students", p.x + p.w / 2, y0 + h + 150);
  return finish(p, "55");
}
function resultsPage() {
  const p = sheet("right");
  let y = heading(p, "4.2 Sleep and semester marks", 190);
  y = para(p, "The survey was completed by 212 hostel students. Sleep duration and semester marks were significantly correlated (r = 0.31), which proves that sleeping longer improves marks. Many studies have reported similar findings [14]. Therefore the null hypothesis is accepted.", y + 10, { size: 33, lh: 60 });
  y = heading(p, "4.3 Marks by hostel", y + 60, 42);
  y = para(p, "Marks were compared across the four hostels to check that no single building explains the pattern in Figure 4.1.", y + 8, { size: 33, lh: 60 });
  para(p, "The order of the hostels was the same in both semesters.", y + 8, { size: 33, lh: 60, indent: 50 });
  return finish(p, "56");
}

/* Fronts are right-hand pages, backs are the left-hand page you see after the turn. */
export function buildPages(cover, seal) {
  return {
    fronts: [titlePage(cover, seal), contentsPage(), literaturePage(), methodPage()],
    backs: [declarationPage(), questionPage(), tablePage(), figurePage()],
    last: resultsPage(),
  };
}
