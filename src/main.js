import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import Lenis from "lenis";
import { WORKS } from "./works.js";
import { state, on, applyWork } from "./enquiry.js";
import { createVolume } from "./book.js";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Draggable, InertiaPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const html = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const wide = matchMedia("(min-width: 60.01rem)");
/* text beside the volume, also on a phone held sideways */
const beside = matchMedia("(min-width: 60.01rem), (min-width: 30rem) and (min-aspect-ratio: 23/20)");
const clamp = gsap.utils.clamp(0, 1);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const glide = gsap.parseEase("power2.inOut");
const mix = (a, b, t) => a + (b - a) * t;

const el = { canvas: $("#volume"), veil: $(".veil"), bar: $("#bar"), hero: $(".hero"), story: $(".story"), storyText: $(".story-text"), inside: $("#inside"), enquiry: $("#enquiry"), stand: $("#stand"), heroStand: $(".hero .stand"), h1: $("#headline"), motto: $(".motto"), row: $("#row") };

/* ---- The screen ----
   A phone changes height all the time: the address bar slides away, and in some apps the keyboard squeezes the page.
   The layout is built on one measure of the screen that only changes when the phone is turned or the window is resized. */
const screen = { small: 0, tall: 0, width: 0 };
const probe = document.createElement("div");
probe.style.cssText = "position:absolute;top:0;width:0;visibility:hidden;pointer-events:none"; probe.setAttribute("aria-hidden", "true");
document.body.append(probe);
const units = CSS.supports("height", "1svh"), typing = () => document.activeElement?.matches("input, textarea");
function readScreen() {
  const size = (value) => { probe.style.height = value; return probe.offsetHeight; };
  const width = window.innerWidth, turned = width !== screen.width;
  const small = units ? size("100svh") : window.innerHeight, tall = units ? size("100lvh") : Math.max(size("100vh"), small);
  probe.style.height = "0";
  if (!turned && ((small === screen.small && tall === screen.tall) || (!fine && (!units || (typing() && small < screen.small))))) return false;
  Object.assign(screen, { small, tall, width });
  if (!fine) { html.style.setProperty("--screen", small + "px"); html.style.setProperty("--tall", tall + "px"); }
  html.classList.toggle("is-low", width <= 640 && small <= 800); html.classList.toggle("is-tiny", width <= 640 && small <= 600);
  fitMarking();
  return true;
}
/* hold the marked-up page still only if all of it fits */
function fitMarking() {
  html.classList.remove("is-loose");
  const stage = $(".marking-stage"), pad = getComputedStyle(stage);
  html.classList.toggle("is-loose", $(".marking-grid").offsetHeight + parseFloat(pad.paddingTop) + parseFloat(pad.paddingBottom) > stage.clientHeight + 1);
}
if (!still) readScreen(); else Object.assign(screen, { small: window.innerHeight, tall: window.innerHeight });

/* ---- Scrolling ---- */
let lenis = null;
if (!still && fine) {
  lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function goTo(target, { focus = target, offset = 0 } = {}) {
  const y = target.getBoundingClientRect().top + window.scrollY - offset;
  if (lenis) lenis.scrollTo(y, { duration: 1.6, easing: gsap.parseEase("power3.inOut"), force: true });
  else window.scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
  if (focus) {
    if (!focus.matches("input, textarea, a, button")) focus.setAttribute("tabindex", "-1");
    focus.focus({ preventScroll: true });
  }
}
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey) return;
  const target = $(link.getAttribute("href"));
  if (!target) return;
  event.preventDefault(); closeMenu();
  if (link.dataset.pick) applyWork(link.dataset.pick);
  const topic = $("#topic");
  goTo(target, { offset: ["enquiry", "top"].includes(target.id) ? 0 : 40, focus: link.dataset.pick && fine ? topic : target });
  history.replaceState(null, "", link.getAttribute("href"));
});
$("#starter").addEventListener("submit", (event) => {
  event.preventDefault();
  /* on a phone, moving to a field would bring the keyboard up while the page is still travelling */
  goTo(el.enquiry, { focus: !fine ? el.enquiry : $("#topic").value.trim() ? $("#name") : $("#topic") });
});

/* ---- Top bar ---- */
const menuButton = $(".menu-button");
function closeMenu() { html.classList.remove("menu-open"); el.bar.classList.remove("is-open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.firstElementChild.textContent = "Menu"; }
menuButton.addEventListener("click", () => {
  const open = el.bar.classList.toggle("is-open"); html.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open)); menuButton.firstElementChild.textContent = open ? "Close" : "Menu";
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && el.bar.classList.contains("is-open")) { closeMenu(); menuButton.focus(); } });
let surface = "";
function dressBar(inside, enquiry) {
  const edge = 40, next = inside.top <= edge && inside.bottom > edge ? "paper" : enquiry.top <= edge ? "cloth" : (window.scrollY < 12 ? "clear" : scene.veil > 0.4 ? "paper" : "cloth");
  if (next !== surface) { surface = next; el.bar.dataset.on = next; }
}
const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
  const link = $(`#menu a[href="#${e.target.id}"]`);
  if (e.isIntersecting) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
}), { rootMargin: "-45% 0px -50% 0px" });
["services", "process", "questions"].forEach((id) => spy.observe(document.getElementById(id)));

/* ---- The volume ---- */
let volume = null;
const scene = { t: 0, target: 0, spin: 0, enter: still ? 1 : 0, mode: "", drift: 0 };
const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
if (fine && !still) window.addEventListener("pointermove", (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });

let vw = 1, vh = 1;
function anchored(rect, tilt) {
  const h = Math.min(rect.height * 0.93, rect.width * (beside.matches ? 1.34 : 1.2)) / vh;
  return { x: ((rect.left + rect.width / 2) / vw - 0.5) * 2, y: (0.5 - (rect.top + rect.height / 2) / vh) * 2, h, ...tilt, open: 0, turn: 0 };
}
const HERO = { rx: 0.07, ry: 0.5, rz: -0.045 }, DESK = { rx: 0.05, ry: 0.3, rz: -0.02 };
const storyStage = $(".story-stage"), room = { top: 0, height: 1 };
let heroRest = null, heroEnd = 1;
function measure() {
  vw = el.canvas.clientWidth; vh = el.canvas.clientHeight; place();
  volume?.resize(vw, vh);
}
/* where the page leaves space for the volume */
function place() {
  const r = el.heroStand.getBoundingClientRect();
  heroRest = { left: r.left, top: r.top + window.scrollY, width: r.width, height: r.height };
  /* on a phone the open book gets the space between the bar and the words */
  room.top = el.bar.offsetHeight + 4;
  room.height = Math.max(90, el.storyText.getBoundingClientRect().top - storyStage.getBoundingClientRect().top - 14 - room.top);
  heroEnd = el.story.getBoundingClientRect().top + window.scrollY;
}

/* Scroll position in screens: 1 when the story reaches the top. Counted in the same screens as the layout, so the address bar cannot move it. */
const clock = (y) => (y < heroEnd ? y / heroEnd : 1 + (y - heroEnd) / screen.small);

/* Where the volume is at scroll position t. */
const FLIP0 = 1.42, STEP = 0.84, TURN = 0.6;
function storyPose(t) {
  const from = anchored(heroRest, HERO), big = beside.matches;
  const side = big && !wide.matches, bar = room.top / vh;
  const spreadH = side ? Math.min(0.64, ((vw < 641 ? 0.38 : 0.56) * vw * 0.67) / vh, (0.94 - bar) / 1.08) : big ? Math.min(0.64, (0.6 * vw * 0.67) / vh) : Math.min(0.46, (vw * 1.36) / vh, room.height / (vh * 1.05));
  const open = { x: side && vw < 641 ? 0.42 : big ? 0.3 : 0, y: side ? -bar : big ? 0 : 1 - (2 * room.top + room.height) / vh, h: spreadH, rx: -0.3, ry: -0.13, rz: 0.012, open: 1 };
  if (!big) {
    /* the whole spread if it fits across the phone, otherwise the right-hand page */
    const aside = Math.max(0, Math.min(volume.W * 0.36, volume.W - (0.48 * vw * volume.H) / (spreadH * vh)));
    open.x = volume.focus(aside, 0, spreadH).x; open.rx = -0.22; open.ry = -0.06; }
  const diveH = big ? 2.5 : 1.6, at = volume.focus(volume.W * 0.53, 0.86, diveH);
  const dive = { ...at, h: diveH, rx: 0, ry: 0, rz: 0, open: 1 };
  const a = glide(clamp((t - 0.08) / 1.05)), b = glide(clamp((t - 4.72) / 0.85));
  const p = {};
  for (const k of ["x", "y", "h", "rx", "ry", "rz"]) p[k] = mix(mix(from[k], open[k], a), dive[k], b);
  p.y += Math.sin(clamp((t - 0.08) / 1.05) * Math.PI) * 0.06;
  p.ry += (1 - b) * a * Math.sin((t - 1) * 1.1) * 0.05;
  p.open = smooth(0.38, 1.2, t);
  p.turn = 0; for (let i = 0; i < 4; i++) p.turn += smooth(FLIP0 + i * STEP, FLIP0 + i * STEP + TURN, t);
  return p;
}
const captions = $$(".captions li"); let caption = -1;
function setCaption(t) {
  const i = Math.max(0, Math.min(3, Math.floor((t - FLIP0 - TURN * 0.45) / STEP)));
  if (i !== caption) { caption = i; captions.forEach((c, k) => c.classList.toggle("is-on", k === i)); }
}

let shown = false, slow = 0, dpr = 2;
function frame(time, delta) {
  const dt = Math.min(delta, 60) / 1000, inside = el.inside.getBoundingClientRect(), enquiry = el.enquiry.getBoundingClientRect();
  dressBar(inside, enquiry);
  if (!volume) return;
  const mode = enquiry.top < vh ? "enquiry" : "story";
  scene.target = clock(window.scrollY);
  scene.t = lenis || still ? scene.target : mix(scene.t, scene.target, 1 - Math.exp(-dt * 12));
  if (mode !== scene.mode) { scene.mode = mode; scene.t = scene.target; }
  const t = scene.t, covered = inside.top <= 0 && inside.bottom >= Math.max(vh, window.innerHeight);
  let p, veil = 0, visible = !covered;
  if (mode === "enquiry") {
    const r = el.stand.getBoundingClientRect(); p = anchored(r, DESK); if (still) volume.setShadow(1); visible = visible && r.bottom > -vh * 0.2;
  } else if (still) {
    const r = el.heroStand.getBoundingClientRect(); p = anchored(r, HERO); visible = visible && r.bottom > 0;
    volume.setShadow(clamp((r.bottom / vh - 0.12) * 3));
  } else {
    p = storyPose(t); setCaption(t);
    veil = smooth(5.28, 5.52, t); visible = visible && veil < 1;
    el.storyText.style.opacity = 1 - smooth(4.75, 5.0, t); el.storyText.style.visibility = t > 5 ? "hidden" : "visible";
  }
  if (veil !== scene.veil) { scene.veil = veil; el.veil.style.opacity = veil; }
  if (visible !== shown) { shown = visible; el.canvas.style.visibility = visible ? "visible" : "hidden"; }
  if (!visible || document.hidden) return;

  /* a slow breath, and a lean towards the pointer */
  const calm = mode === "enquiry" ? 1 : 1 - smooth(0.1, 0.9, t) * 0.75;
  pointer.sx = mix(pointer.sx, pointer.x, 1 - Math.exp(-dt * 4)); pointer.sy = mix(pointer.sy, pointer.y, 1 - Math.exp(-dt * 4));
  if (!still) {
    const near = mode === "enquiry" ? 1 : 1 - smooth(4.6, 5.1, t);
    volume.extra.y = Math.sin(time * 0.8) * 0.012 * calm * near;
    volume.extra.ry = (pointer.sx * 0.13 * calm + pointer.sx * 0.03 + Math.sin(time * 0.55) * 0.025 * calm) * near;
    volume.extra.rx = (pointer.sy * 0.07 * calm + Math.sin(time * 0.7 + 1) * 0.012 * calm) * near;
    volume.scene.environmentRotation.set(pointer.sy * 0.25, pointer.sx * 0.7 + Math.sin(time * 0.35) * 0.16, 0);
  }
  const e = scene.enter;
  p.ry += (1 - e) * 2.5 + scene.spin; p.y -= (1 - e) * 0.5; p.h *= mix(0.82, 1, e); p.rz += (1 - e) * 0.2;
  Object.assign(volume.pose, p);
  if (!still || volume.dirty || scene.last !== window.scrollY) { scene.last = window.scrollY; volume.render(); }

  /* step the resolution down on phones that cannot keep up */
  if (delta > 30 && time > 4) { if (++slow > 45 && dpr > 1) { dpr = Math.max(1, dpr - 0.5); slow = 0; volume.setDpr(dpr); } } else slow = Math.max(0, slow - 0.5);
}
gsap.ticker.add(frame);

/* ---- What the visitor does shows on the cover ---- */
function stamp() {
  if (!volume) return;
  volume.setCover(state.cover);
  if (still) return;
  gsap.fromTo(volume.shared.flash, { value: 1 }, { value: 0, duration: 0.9, ease: "power2.out", overwrite: true });
  gsap.fromTo(volume.extra, { press: 1 }, { press: 0, duration: 0.7, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
}
let queued = false;
on("cover", () => { $("#signed").textContent = state.cover.name; if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; stamp(); }); });

function sweep(delay = 0) { if (volume && !still) gsap.fromTo(volume.shared.sweep, { value: -0.3 }, { value: 1.6, duration: 1.7, delay, ease: "power1.inOut", overwrite: true }); }

let bound = state.work, rebind = null;
function rebindVolume(work) {
  if (!volume) { bound = work; return; }
  const a = WORKS[bound], b = WORKS[work]; bound = work;
  rebind?.kill();
  if (still) { volume.setCloth(b.cloth, b.set); volume.setThick(b.thick); volume.setCover(state.cover); volume.restamp(); return; }
  const s = { t: 0 }, thickFrom = volume.thick; let stamped = false;
  scene.spin = scene.spin % (Math.PI * 2);
  rebind = gsap.timeline({ onComplete: () => { scene.spin = 0; volume.marble(b.cloth); } })
    .to(scene, { spin: Math.PI * 2, duration: 1.35, ease: "power3.inOut" }, 0)
    .to(s, { t: 1, duration: 0.5, ease: "none", onUpdate() {
      volume.lerpCloth(a.cloth, b.cloth, a.set, b.set, s.t); volume.setThick(mix(thickFrom, b.thick, s.t));
      if (s.t > 0.5 && !stamped) { stamped = true; volume.setCover(state.cover); }
    } }, 0.42)
    .add(() => { volume.setCover(state.cover); sweep(); }, 0.95);
}

/* ---- Headline ---- */
let split = null;
function setHeadline(text, delay = 0) {
  split?.revert(); el.h1.textContent = text; place();
  if (still) return;
  split = SplitText.create(el.h1, { type: "lines,words", mask: "lines", aria: "none", linesClass: "h1-line" });
  gsap.from(split.words, { yPercent: 115, rotation: 4, duration: 1.15, ease: "expo.out", stagger: 0.035, delay, onComplete() { split?.revert(); split = null; } });
}
on("work", (work) => { rebindVolume(work); setHeadline(WORKS[work].headline); });
on("sent", () => { if (volume && !still) { gsap.to(scene, { spin: "+=" + Math.PI * 2, duration: 1.6, ease: "power3.inOut", onComplete() { scene.spin = 0; } }); sweep(0.7); } });

/* ---- The red pen ---- */
function penPath(kind, r, seed) {
  let s = seed * 7919 + 13; const j = (n) => { s = (s * 16807) % 2147483647; return ((s / 2147483647) - 0.5) * n; };
  const { x, y, w, h } = r;
  if (kind === "ring") {
    const cx = x + w / 2, cy = y + h * 0.52, rx = w / 2 + h * 0.2, ry = h * 0.56; let d = "";
    for (let i = 0; i <= 26; i++) { const a = -2.3 + (i / 26) * (Math.PI * 2 + 0.55), g = 1 + (i / 26) * 0.07; d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rx * g + j(1.6)).toFixed(1)} ${(cy + Math.sin(a) * ry * g + j(1.6)).toFixed(1)}`; }
    return d;
  }
  const base = kind === "strike" ? y + h * 0.56 : y + h * 0.96, n = Math.max(3, Math.round(w / 34)); let d = "";
  for (let i = 0; i <= n; i++) d += `${i ? "L" : "M"}${(x - 3 + ((w + 6) * i) / n).toFixed(1)} ${(base + j(kind === "strike" ? 5 : 3) - (i / n) * 2).toFixed(1)}`;
  if (kind === "strike") d += `M${(x - 1).toFixed(1)} ${(base + 7).toFixed(1)}L${(x + w + 5).toFixed(1)} ${(base - 6).toFixed(1)}`;
  return d;
}
function redPen() {
  const draft = $(".draft"), revised = $(".revised"), pen = $(".pen"), notes = $$(".notes li"), buttons = $$(".versions button"), stage = $(".marking");
  const noteWords = notes.map((n) => SplitText.create(n, { type: "words", aria: "none" }).words);
  const revisedWords = SplitText.create($("p", revised), { type: "words", aria: "none" }).words;
  let step = 0, lines = [];
  const single = () => !wide.matches;
  function draw() {
    const box = draft.getBoundingClientRect(); pen.replaceChildren(); lines = notes.map(() => []);
    $$("mark", draft).forEach((m, k) => {
      for (const c of m.getClientRects()) {
        if (c.width < 6) continue;
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", penPath(m.dataset.pen, { x: c.left - box.left, y: c.top - box.top, w: c.width, h: c.height }, k + 1));
        pen.append(path); lines[m.dataset.note - 1].push(path);
      }
    });
    lines.forEach((set, i) => gsap.set(set, { drawSVG: i < step ? "100%" : "0%" }));
  }
  function show(next, quick = false) {
    const d = quick ? 0 : 1;
    notes.forEach((n, i) => {
      const active = i < next, here = single() ? i === Math.min(next, 4) - 1 : active;
      if (active !== i < step || quick) gsap.to(lines[i], { drawSVG: active ? "100%" : "0%", duration: 0.6 * d, stagger: 0.32 * d, ease: "power2.inOut", overwrite: true });
      gsap.to(n, { autoAlpha: here ? (next === 5 ? 0.8 : 1) : 0, duration: 0.25 * d, overwrite: true });
      if (here && !(i < step) && !quick) gsap.fromTo(noteWords[i], { opacity: 0 }, { opacity: 1, duration: 0.18, stagger: 0.045, delay: 0.35, overwrite: true });
      else gsap.set(noteWords[i], { opacity: 1, overwrite: true });
    });
    const after = next === 5;
    if (after !== (step === 5) || quick) {
      gsap.to(draft, { autoAlpha: after ? 0 : 1, duration: 0.4 * d, overwrite: true });
      gsap.to(revised, { autoAlpha: after ? 1 : 0, duration: 0.4 * d, delay: after ? 0.25 * d : 0, overwrite: true });
      if (after && !quick) gsap.fromTo(revisedWords, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.022, delay: 0.35, overwrite: true });
      buttons.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.version === "revised") === after)));
    }
    step = next;
  }
  const marks = [0.04, 0.21, 0.38, 0.55, 0.76];
  const trigger = ScrollTrigger.create({ trigger: stage, start: () => (html.classList.contains("is-loose") ? "top 55%" : "top top"), end: () => (html.classList.contains("is-loose") ? "bottom 75%" : "bottom bottom"), onUpdate: (s) => { const n = marks.filter((m) => s.progress >= m).length; if (n !== step) show(n); }, onRefresh: () => { draw(); show(step, true); } });
  draw(); show(0, true);
  buttons.forEach((b) => b.addEventListener("click", () => {
    const p = b.dataset.version === "revised" ? 0.86 : 0.68, y = mix(trigger.start, trigger.end, p);
    if (lenis) lenis.scrollTo(y, { duration: 0.8, force: true }); else window.scrollTo({ top: y, behavior: "smooth" });
  }));
}

/* ---- The shelf ---- */
const volumes = $$(".volume");
function setOpen(v, open) { v.classList.toggle("is-open", open); $(".spine", v).setAttribute("aria-expanded", String(open)); }
function arrangeShelf() { const last = volumes.find((v) => v.classList.contains("is-open")) || volumes[0]; volumes.forEach((v) => setOpen(v, wide.matches && v === last)); }
arrangeShelf(); wide.addEventListener("change", arrangeShelf);
/* on a phone the review cards scroll sideways, so the keyboard has to be able to reach them */
function reachCards() { const t = $("#card-table"); if (wide.matches) t.removeAttribute("tabindex"); else t.tabIndex = 0; }
reachCards(); wide.addEventListener("change", reachCards);
function sizeLeaf() {
  if (!wide.matches) { el.row.style.removeProperty("--leaf"); return; }
  const spines = $$(".spine", el.row).reduce((w, s) => w + s.offsetWidth, 0);
  el.row.style.setProperty("--leaf", el.row.clientWidth - spines + "px");
}
volumes.forEach((v) => $(".spine", v).addEventListener("click", () => {
  const wasOpen = v.classList.contains("is-open");
  if (wasOpen && wide.matches) return;
  /* Side by side, one volume is open at a time. Stacked on a phone each opens on its own, so nothing above the thumb moves. */
  if (wide.matches) volumes.forEach((o) => setOpen(o, o === v)); else setOpen(v, !wasOpen);
  if (!still) gsap.from($$(".leaf p, .leaf li, .leaf .button", v), { opacity: 0, y: 16, duration: 0.7, stagger: 0.045, delay: 0.32, ease: "power3.out", overwrite: true, clearProps: "all" });
  if (!wide.matches) setTimeout(() => ScrollTrigger.refresh(), 760);
}));

/* ---- Everything else that moves once ---- */
function choreography() {
  gsap.from(volumes, { yPercent: 16, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: { trigger: el.row, start: "top 78%", once: true } });

  if (wide.matches) {
    const table = $("#card-table"), cards = $$("li", table);
    if (cards.length) {
      const mid = () => { const r = table.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height }; };
      gsap.from(cards, {
        x: (i, c) => { const r = c.getBoundingClientRect(); return mid().x - r.left - r.width / 2; }, y: (i, c) => { const r = c.getBoundingClientRect(); return mid().y - r.top - r.height * 0.2; },
        rotation: (i) => (i % 2 ? 14 : -14), opacity: 0, duration: 1.15, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: table, start: "top 72%", once: true },
        onComplete() {
          if (!fine) return;
          html.classList.add("can-drag");
          Draggable.create(cards, { type: "x,y", inertia: true, bounds: "#reviews", edgeResistance: 0.75, zIndexBoost: true, allowContextMenu: true, cursor: "", activeCursor: "" });
        },
      });
    }
  }

  $$(".contents li").forEach((li) => gsap.from($("i", li), { clipPath: "inset(0 100% 0 0)", duration: 1.3, ease: "power3.inOut", scrollTrigger: { trigger: li, start: "top 80%", once: true } }));

  const words = SplitText.create("#declaration-title", { type: "words" }).words;
  gsap.fromTo(words, { opacity: 0.6 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "#declaration-title", start: "top 78%", end: "bottom 52%", scrub: true } });
  gsap.fromTo("#signed", { clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% -5% -20% 0)", duration: 1.5, delay: 0.9, ease: "power1.inOut", scrollTrigger: { trigger: ".signature", start: "top 82%", once: true } });
  gsap.from(".signature i", { scaleX: 0, duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: ".signature", start: "top 88%", once: true } });

  /* light across the foil on the shelf and the motto */
  const lit = [el.row, el.motto], seen = new Set();
  const watch = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))));
  lit.forEach((n) => watch.observe(n));
  let shine = 40, last = 0;
  gsap.ticker.add((time) => {
    if (!seen.size) return;
    const goal = fine ? 50 + pointer.sx * 0 + pointer.x * 50 : 50 + Math.sin(window.scrollY / 260) * 50;
    shine = mix(shine, goal, 0.07);
    if (Math.abs(shine - last) > 0.2) { last = shine; seen.forEach((n) => n.style.setProperty("--shine", shine.toFixed(1) + "%")); }
  });
}

/* ---- Start ---- */
const fonts = (list) => Promise.all(list.map((f) => document.fonts.load(f)));
fonts(['400 40px "Rozha"', '500 20px "Anek"']).then(() => {
  sizeLeaf();
  if (!still) {
    setHeadline(WORKS[state.work].headline, 0.1);
    gsap.from(".hero-sub, .starter > *", { opacity: 0, y: 22, duration: 1, ease: "power3.out", stagger: 0.08, delay: 0.45, clearProps: "transform,opacity" });
  }
});
document.fonts.ready.then(() => { if (!still) { fitMarking(); redPen(); choreography(); } measure(); ScrollTrigger.refresh(); });

async function raise() {
  const seal = new Image(); seal.src = "assets/seal.svg";
  await Promise.all([seal.decode(), fonts(['400 40px "Rozha"', '400 40px "Tiro"', '500 20px "Anek"'])]);
  volume = createVolume(el.canvas, { seal });
  const w = WORKS[state.work]; bound = state.work;
  volume.setCloth(w.cloth, w.set); volume.setThick(w.thick); volume.setCover(state.cover);
  /* a phone short of memory can drop the 3D view: show the still pictures until it comes back */
  el.canvas.addEventListener("webglcontextlost", () => html.classList.add("gl-lost"));
  el.canvas.addEventListener("webglcontextrestored", () => { volume.relight(); html.classList.remove("gl-lost"); });
  measure();
  if (still) return;
  volume.shared.reveal.value = -0.1;
  gsap.timeline()
    .to(scene, { enter: 1, duration: 2.1, ease: "expo.out" }, 0)
    .to(volume.shared.reveal, { value: 1.4, duration: 1.5, ease: "power1.inOut", onComplete() { volume.shared.reveal.value = 2; } }, 0.55)
    .fromTo(volume.shared.sweep, { value: -0.3 }, { value: 1.6, duration: 1.7, ease: "power1.inOut" }, 0.5);
}
raise().catch((error) => { console.warn("The 3D volume could not start, showing a picture instead.", error); 
  volume = null; html.classList.add("no-gl"); html.classList.remove("opens");
  el.canvas.style.display = "none"; el.veil.style.opacity = 0;
  Object.assign(el.storyText.style, { opacity: 1, visibility: "visible" });
  ScrollTrigger.refresh();
});

let width = window.innerWidth;
function resized() {
  const changed = !still && readScreen();
  measure(); sizeLeaf();
  if (window.innerWidth !== width) { width = window.innerWidth; closeMenu(); }
  if (changed && !fine) ScrollTrigger.refresh();
}
window.addEventListener("resize", resized);
new ResizeObserver(() => { measure(); sizeLeaf(); }).observe(el.canvas);
window.addEventListener("load", () => { if (!still) fitMarking(); measure(); ScrollTrigger.refresh(); });
