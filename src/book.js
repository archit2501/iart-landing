import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BufferGeometry, BufferAttribute, PlaneGeometry, BoxGeometry,
  MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, ShadowMaterial, DirectionalLight, HemisphereLight, CanvasTexture, DataTexture,
  RepeatWrapping, LinearMipmapLinearFilter, LinearFilter, RGBAFormat, SRGBColorSpace, NoColorSpace, NeutralToneMapping, VSMShadowMap,
  PMREMGenerator, Color, Vector4, DoubleSide, FrontSide, BackSide, MathUtils,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { WORKS } from "./works.js";
import { canvas, drawCoverFoil, drawSpineFoil, buildPages, titlePage } from "./pages.js";

const W = 2.1, H = 2.97;          // page, A4 in decimetres
const BW = 2.0, BH = 3.09, B = 0.05; // boards: width, height, thickness
const HINGE = 0.17;               // cloth groove between the spine and the board
const SHEETS = 4, COLS = 30;

/* Woven buckram as a tiling normal map; blue carries the height, for shading the threads. */
function weaveTexture() {
  const n = 256, threads = 16, height = new Float32Array(n * n);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const wobble = Array.from({ length: threads * 2 }, () => 0.72 + rnd() * 0.5);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = (x / n) * threads, v = (y / n) * threads, i = Math.floor(u), j = Math.floor(v);
    const over = (i + j) % 2 === 0;
    const across = Math.sin(Math.PI * (u - i)), along = Math.sin(Math.PI * (v - j));
    const warp = across * wobble[i] * (over ? 0.62 + 0.38 * along : 0.42 * (1 - along));
    const weft = along * wobble[threads + j] * (!over ? 0.62 + 0.38 * across : 0.42 * (1 - across));
    height[y * n + x] = Math.max(warp, weft) + (rnd() - 0.5) * 0.1;
  }
  const at = (x, y) => height[((y + n) % n) * n + ((x + n) % n)];
  const data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (at(x - 1, y) - at(x + 1, y)) * 1.5, dy = (at(x, y - 1) - at(x, y + 1)) * 1.5, o = (y * n + x) * 4;
    data[o] = 127.5 + MathUtils.clamp(dx, -1, 1) * 127; data[o + 1] = 127.5 + MathUtils.clamp(dy, -1, 1) * 127;
    data[o + 2] = MathUtils.clamp(at(x, y), 0, 1) * 255; data[o + 3] = 255;
  }
  const t = new DataTexture(data, n, n, RGBAFormat);
  t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

function foilTexture(c) {
  const t = new CanvasTexture(c);
  t.colorSpace = NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter;
  return t;
}
function pageTexture(c, aniso) {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace; t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter;
  return t;
}

/* One material for all bound surfaces: cloth, with metal wherever the foil mask is white.
   mode 0: bare cloth, 1: front board (planar from +z), 2: spine (planar from -x). */
function clothMaterial(shared, { mode = 0, foil = null, rect = [0, 0, 1, 1] } = {}) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0, sheen: 0.55, sheenRoughness: 0.55 });
  m.color = shared.cloth; m.sheenColor = shared.sheen;
  const uFoil = { value: foil }, uRect = { value: new Vector4(...rect) };
  m.customProgramCacheKey = () => "cloth" + mode;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uWeave: { value: shared.weave }, uFoil, uRect, uReveal: shared.reveal, uGold: shared.gold, uFlash: shared.flash, uSweep: shared.sweep });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOP; varying vec3 vON;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvOP = position; vON = normal;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec3 vOP; varying vec3 vON;
        uniform sampler2D uWeave; uniform sampler2D uFoil; uniform vec4 uRect; uniform vec3 uGold; uniform float uFlash; uniform float uSweep; uniform float uReveal;
        float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
        float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
        float foilAt(vec2 uv){ return texture2D(uFoil, uv).r; }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 an = abs(vON);
        vec2 wuv; vec3 wT, wB;
        if (an.z >= an.x && an.z >= an.y) { wuv = vOP.xy; wT = vec3(1,0,0); wB = vec3(0,1,0); }
        else if (an.x >= an.y) { wuv = vOP.zy; wT = vec3(0,0,1); wB = vec3(0,1,0); }
        else { wuv = vOP.xz; wT = vec3(1,0,0); wB = vec3(0,0,1); }
        vec4 weave = texture2D(uWeave, wuv * 2.6);
        float slub = vnoise(wuv * vec2(9., 60.)) * .5 + vnoise(wuv * vec2(60., 9.)) * .5;
        diffuseColor.rgb *= (.80 + .30 * weave.b) * (.92 + .16 * slub);
        float foil = 0., gate = 0.; vec2 fuv = vec2(0.);
        #if CLOTH_MODE == 1
          fuv = (vOP.xy - uRect.xy) / uRect.zw; gate = step(.6, vON.z); foil = foilAt(fuv) * gate;
        #elif CLOTH_MODE == 2
          fuv = (vOP.zy - uRect.xy) / uRect.zw; gate = step(.34, -vON.x) * step(abs(vOP.z), .392); foil = foilAt(fuv) * gate;
        #endif
        #if CLOTH_MODE > 0
          foil *= smoothstep(0., .05, uReveal - (fuv.x * .8 + fuv.y * .45));
        #endif
        /* threads show through where the foil is thin */
        foil *= .9 + .1 * smoothstep(.1, .5, weave.b);
        float crinkle = vnoise(wuv * 34.) * .6 + vnoise(wuv * 90.) * .4;
        diffuseColor.rgb = mix(diffuseColor.rgb, uGold * (.94 + .1 * crinkle), foil);`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, .27 + .1 * crinkle, foil);")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor = mix(metalness, 1., foil);")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        {
          vec3 t = normalize((viewMatrix * vec4(mat3(uModel) * wT, 0.)).xyz), b = normalize((viewMatrix * vec4(mat3(uModel) * wB, 0.)).xyz);
          vec2 g = (weave.rg * 2. - 1.) * mix(.5, .05, foil);
          #if CLOTH_MODE > 0
            /* pressed edge around the lettering */
            vec2 e = vec2(1.2 / 1024., 1.2 / 1448.);
            g += vec2(foilAt(fuv + vec2(e.x, 0.)) - foilAt(fuv - vec2(e.x, 0.)), foilAt(fuv + vec2(0., e.y)) - foilAt(fuv - vec2(0., e.y))) * .55 * gate;
            g += (vec2(vnoise(wuv * 14.), vnoise(wuv * 14. + 40.)) - .5) * .1 * foil;
          #endif
          normal = normalize(normal + t * g.x + b * g.y);
        }`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        #if CLOTH_MODE == 1
          float band = exp(-pow((fuv.x * .8 + fuv.y * .45 - uSweep) * 9., 2.));
          totalEmissiveRadiance += uGold * foil * (band * 1.25 + uFlash * .5 * smoothstep(.62, .74, fuv.y) + uFlash * .5 * (1. - smoothstep(.12, .2, fuv.y)));
        #endif`)
      .replace("void main() {", "uniform mat4 uModel;\nvoid main() {")
      .replace("#include <common>", `#define CLOTH_MODE ${mode}\n#include <common>`);
    s.uniforms.uModel = m.userData.uModel;
  };
  m.userData.uModel = { value: null };
  m.userData.uFoil = uFoil; m.userData.uRect = uRect;
  return m;
}
function bindModel(mesh) { mesh.material.userData.uModel.value = mesh.matrixWorld; return mesh; }

/* Rounded spine as a shell: half an ellipse seen from the head of the volume. */
function spineGeometry() {
  const seg = 28, depth = 0.115, wall = 0.045, pos = [], idx = [];
  const ring = (rIn, y) => { for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI; pos.push(-(depth - rIn) * Math.sin(a), y, (0.5 - rIn * 0.4) * Math.cos(a)); } };
  const strip = (a, b) => { for (let i = 0; i < seg; i++) idx.push(a + i, b + i, a + i + 1, b + i, b + i + 1, a + i + 1); };
  const n = seg + 1; ring(0, -BH / 2); ring(0, BH / 2); strip(n, 0);
  ring(0, BH / 2); ring(wall, BH / 2); strip(3 * n, 2 * n);
  ring(0, -BH / 2); ring(wall, -BH / 2); strip(4 * n, 5 * n);
  ring(wall, -BH / 2); ring(wall, BH / 2); strip(6 * n, 7 * n);
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function edgeTexture(vertical) {
  const c = canvas(256, 256), x = c.getContext("2d");
  x.fillStyle = "#eceeea"; x.fillRect(0, 0, 256, 256);
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 256; i++) { x.fillStyle = `rgba(60,66,64,${(0.04 + rnd() * 0.3).toFixed(3)})`; if (rnd() > 0.35) vertical ? x.fillRect(i, 0, 1, 256) : x.fillRect(0, i, 256, 1); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8;
  return t;
}

/* Combed marbling for the endpapers, drawn as nested wavy bands in the binding colour. */
function drawMarble(c, hex) {
  const x = c.getContext("2d"), { width: w, height: h } = c, img = x.createImageData(w, h);
  const base = new Color(hex).convertLinearToSRGB();
  const white = new Color(1, 1, 1), gold = new Color(0.95, 0.8, 0.52);
  const tones = [base.clone().lerp(white, 0.06), base.clone().lerp(gold, 0.72), base.clone().multiplyScalar(0.55), base.clone().lerp(white, 0.5), base.clone().lerp(white, 0.2)];
  const bands = [0, 0.34, 0.38, 0.6, 0.65, 0.87, 1], pick = [0, 1, 2, 3, 0, 4], teeth = 7, put = (t, u, f) => t + (u - t) * f;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = i / w, v = j / h, comb = Math.abs(((u * teeth) % 1) - 0.5) * 2;
    const q = v * 10 + comb * comb * 1.5 + Math.sin(u * 21 + v * 5) * 0.2 + Math.sin(v * 31 + u * 11) * 0.1 + Math.sin(u * 6.3 + v * 9) * 0.45;
    const k = q - Math.floor(q); let b = 0; while (k > bands[b + 1]) b++;
    /* soften each edge by one pixel: lines are steep between the teeth of the comb */
    const px = Math.hypot(12 / h, (3 * comb * teeth * 2 + 5) / w) * 0.75, up = bands[b + 1] - k, down = k - bands[b];
    const t = tones[pick[b]], n = up < down ? tones[pick[(b + 1) % 6]] : tones[pick[(b + 5) % 6]], f = 0.5 * Math.max(0, 1 - Math.min(up, down) / px), o = (j * w + i) * 4;
    img.data[o] = put(t.r, n.r, f) * 255; img.data[o + 1] = put(t.g, n.g, f) * 255; img.data[o + 2] = put(t.b, n.b, f) * 255; img.data[o + 3] = 255;
  }
  x.putImageData(img, 0, 0);
}

/* A dark studio with soft boxes, so the foil has something to reflect. */
function studio(renderer) {
  const s = new Scene(); s.background = new Color(0x15161a);
  const box = (w, h, x, y, z, v) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ side: DoubleSide })); m.material.color.setScalar(v);
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  box(7, 2.2, -2, 6, 5, 9); box(1.4, 7, 7, 1, 3.5, 7); box(1.1, 8, -7, 0, 2, 6); box(9, 1, 1, -5.5, 5, 2.2); box(2.4, 2.4, 2.5, 2.5, 8, 5); box(14, 9, 0, 0, -9, 0.7); box(0.5, 9, 3.6, 0, 7, 6);
  const p = new PMREMGenerator(renderer), t = p.fromScene(s, 0.025).texture; p.dispose();
  return t;
}

export function createVolume(el, { seal, maxDpr = 2, preserve = false }) {
  const renderer = new WebGLRenderer({ canvas: el, alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: preserve });
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = VSMShadowMap;
  renderer.setClearColor(0x000000, 0);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new Scene(), camera = new PerspectiveCamera(26, 1, 0.1, 60);
  camera.position.z = 11;
  scene.environment = studio(renderer); scene.environmentIntensity = 0.78;
  const key = new DirectionalLight(0xffffff, 2.15); key.position.set(-3.4, 5.2, 7.5); key.castShadow = true;
  key.shadow.mapSize.set(512, 512); key.shadow.radius = 9; key.shadow.blurSamples = 18; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -4.6, right: 4.6, top: 4, bottom: -4, near: 1, far: 22 });
  const fill = new HemisphereLight(0xffffff, 0xd8d4d6, 0.55); scene.add(key, key.target, fill);
  const wall = new Mesh(new PlaneGeometry(40, 24), new ShadowMaterial({ opacity: 0.4 })); wall.position.z = -1.35; wall.receiveShadow = true; scene.add(wall);

  const shared = {
    weave: weaveTexture(), cloth: new Color(WORKS.phd.cloth), sheen: new Color(WORKS.phd.set),
    gold: { value: new Color("#ffcf73") }, flash: { value: 0 }, sweep: { value: -1 }, reveal: { value: 2 },
  };
  const coverC = canvas(), spineC = canvas(256, 1448), coverT = foilTexture(coverC), spineT = foilTexture(spineC);
  const cover = { title: WORKS.phd.coverTitle, name: "Your name", line: WORKS.phd.coverLine };

  const root = new Group(), book = new Group(); root.add(book); scene.add(root);
  const shade = (m) => { m.castShadow = m.receiveShadow = true; return m; };

  /* front board, hinge strip and endpaper turn together about the spine */
  const front = new Group(), back = new Group(); book.add(front, back);
  const boardGeo = new RoundedBoxGeometry(BW, BH, B, 3, 0.02);
  const frontBoard = bindModel(shade(new Mesh(boardGeo, clothMaterial(shared, { mode: 1, foil: coverT, rect: [-BW / 2, -BH / 2, BW, BH] })))); frontBoard.position.set(HINGE + BW / 2, 0, B / 2);
  const strip = bindModel(shade(new Mesh(new BoxGeometry(HINGE + 0.05, BH, 0.018), clothMaterial(shared)))); strip.position.set(HINGE / 2 - 0.005, 0, 0.012);
  const marbleC = canvas(640, 905), marbleT = pageTexture(marbleC, aniso);
  const end = new Mesh(new PlaneGeometry(W - 0.02, H), new MeshStandardMaterial({ map: marbleT, roughness: 0.7 })); end.rotation.y = Math.PI; end.position.set(W / 2, 0, -0.004); end.receiveShadow = true;
  front.add(frontBoard, strip, end);
  const backBoard = bindModel(shade(new Mesh(boardGeo, clothMaterial(shared)))); backBoard.position.set(HINGE + BW / 2, 0, -B / 2);
  const backStrip = bindModel(shade(new Mesh(strip.geometry, clothMaterial(shared)))); backStrip.position.set(HINGE / 2 - 0.005, 0, -0.012);
  back.add(backBoard, backStrip);
  const spine = bindModel(shade(new Mesh(spineGeometry(), clothMaterial(shared, { mode: 2, foil: spineT, rect: [-0.5, -BH / 2, 1, BH] })))); book.add(spine);

  /* page blocks */
  const paper = () => new MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, envMapIntensity: 0.9 });
  const eV = edgeTexture(true), eH = edgeTexture(false), edgeX = paper(), edgeY = paper(); edgeX.map = eV; edgeY.map = eH; for (const e of [edgeX, edgeY]) { e.emissive.set(0xffffff); e.emissiveMap = e.map; e.emissiveIntensity = 0.42; }
  const plain = paper(); plain.color.set("#f6f7f5");
  const pages = buildPages(cover, seal);
  const lastM = paper(); lastM.map = pageTexture(pages.last, aniso);
  const blockGeo = new BoxGeometry(W, H, 1); blockGeo.translate(0, 0, -0.5);
  const right = shade(new Mesh(blockGeo, [edgeX, edgeX, edgeY, edgeY, lastM, plain])); right.position.x = W / 2;
  const left = shade(new Mesh(blockGeo, [edgeX, edgeX, edgeY, edgeY, plain, plain])); left.position.x = -W / 2;
  book.add(right, left);

  /* sheets that turn */
  const sheets = [];
  for (let i = 0; i < SHEETS; i++) {
    const g = new BufferGeometry(), v = (COLS + 1) * 2, uv = new Float32Array(v * 2), index = [];
    for (let c = 0; c <= COLS; c++) { uv.set([c / COLS, 0, c / COLS, 1], c * 4); if (c < COLS) { const a = c * 2; index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    g.setAttribute("position", new BufferAttribute(new Float32Array(v * 3), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(v * 3), 3)); g.setAttribute("uv", new BufferAttribute(uv, 2)); g.setIndex(index);
    const f = paper(); f.map = pageTexture(pages.fronts[i], aniso); f.side = FrontSide; f.shadowSide = DoubleSide;
    const b = paper(); b.map = pageTexture(pages.backs[i], aniso); b.side = BackSide; b.map.wrapS = RepeatWrapping; b.map.repeat.x = -1;
    const fm = new Mesh(g, f), bm = new Mesh(g, b); fm.castShadow = true; fm.receiveShadow = bm.receiveShadow = true; fm.frustumCulled = bm.frustumCulled = false;
    book.add(fm, bm); sheets.push({ g, fm, bm, p: -1 });
  }
  function bend(sheet, p, zr, zl) {
    const pos = sheet.g.attributes.position.array, nor = sheet.g.attributes.normal.array;
    const lift = Math.sin(Math.PI * p), ds = (W - 0.012) / COLS;
    let x = 0, z = MathUtils.lerp(zr, zl, p);
    for (let c = 0; c <= COLS; c++) {
      const s = c / COLS;
      /* the free edge is pulled over first and the gutter follows */
      const q = MathUtils.clamp(p * 1.55 - 0.55 * (1 - s), 0, 1), a = Math.PI * (q * q * (3 - 2 * q)) - lift * 0.5 * Math.sin(Math.PI * s) * (p - 0.35);
      const cs = Math.cos(a), sn = Math.sin(a);
      if (c) { x += cs * ds; z += sn * ds; }
      for (let r = 0; r < 2; r++) { const o = (c * 2 + r) * 3; pos[o] = x; pos[o + 1] = (r - 0.5) * (H - 0.012); pos[o + 2] = z; nor[o] = -sn; nor[o + 1] = 0; nor[o + 2] = cs; }
    }
    sheet.g.attributes.position.needsUpdate = sheet.g.attributes.normal.needsUpdate = true;
  }

  /* x, y: centre of the volume in half-viewports from the middle. h: its height in viewports. */
  const pose = { x: 0.5, y: 0, h: 0.8, rx: 0.06, ry: 0.5, rz: -0.05, open: 0, turn: 0, float: 1, fx: 0.5, fy: 0.5 };
  const extra = { rx: 0, ry: 0, y: 0, press: 0 };
  let thick = WORKS.phd.thick, vw = 1, vh = 1;
  const halfH = Math.tan(MathUtils.degToRad(13)) * 11;

  function layout() {
    const T = thick, open = pose.open, o = MathUtils.clamp(open, 0, 1);
    const turned = MathUtils.clamp(pose.turn, 0, SHEETS), z0 = T / 2;
    const leftT = MathUtils.lerp(0.004, T * 0.5, turned / SHEETS) * o, rightT = T - leftT;
    right.position.z = z0; right.scale.z = rightT; left.position.z = z0 - 0.004; left.scale.z = Math.max(leftT, 0.001); left.visible = turned > 0.98;
    const ang = -Math.PI * (o * o * (3 - 2 * o));
    front.rotation.y = ang; front.position.set(0, 0, MathUtils.lerp(z0 + 0.012, z0 - leftT - 0.02, o));
    back.position.z = z0 - rightT - 0.004;
    spine.scale.set(1, 1, (T + B * 2 + 0.02) * (1 - 0.35 * o)); spine.position.set(MathUtils.lerp(0.012, -0.02, o), 0, -T * 0.1 * o); spine.visible = o < 0.995;
    sheets.forEach((s, i) => {
      const p = MathUtils.clamp(pose.turn - i, 0, 1), e = 0.0035, zr = z0 + (SHEETS - i) * e, zl = z0 + (i + 1) * e;
      const key = p + zr * 7;
      if (s.p !== key) { bend(s, p, zr, zl); s.p = key; }
      s.bm.visible = p > 0.001; s.fm.visible = true;
    });
    /* centre: a closed volume pivots on its cover, an open one on its gutter */
    book.position.x = -MathUtils.lerp((HINGE + BW) / 2 - 0.04, 0, o * o * (3 - 2 * o));
    const k = (pose.h * 2 * halfH) / BH, aspect = vw / vh;
    root.scale.setScalar(k * (1 - extra.press * 0.012));
    root.position.set(pose.x * halfH * aspect, (pose.y + extra.y) * halfH, 0);
    root.rotation.set(pose.rx + extra.rx, pose.ry + extra.ry, pose.rz);
    wall.position.z = MathUtils.lerp(-1.0 - 0.6 * k, -0.35 - 0.38 * k, o);
    key.shadow.camera.left = key.shadow.camera.bottom = -4.6 * Math.max(1, k * 0.95); key.shadow.camera.right = key.shadow.camera.top = 4.6 * Math.max(1, k * 0.95); key.shadow.camera.updateProjectionMatrix();
    key.target.position.copy(root.position); key.position.set(root.position.x - 3.4, root.position.y + 5.2, 7.5);
  }

  function restamp() { drawCoverFoil(coverC, cover, seal); coverT.needsUpdate = true; drawSpineFoil(spineC, cover, thick); spineT.needsUpdate = true; }
  let titleTimer = 0;
  function refreshTitlePage() { clearTimeout(titleTimer); titleTimer = setTimeout(() => { const m = sheets[0].fm.material; m.map.image = titlePage(cover, seal); m.map.needsUpdate = true; api.dirty = true; }, 260); }
  function marble(hex) { drawMarble(marbleC, hex); marbleT.needsUpdate = true; }

  const api = {
    pose, extra, shared, renderer, scene, camera, dirty: true, H: BH, W,
    setCover(next) { Object.assign(cover, next); restamp(); refreshTitlePage(); api.dirty = true; },
    get cover() { return cover; },
    setThick(v) { thick = v; api.dirty = true; }, get thick() { return thick; }, restamp,
    setCloth(hex, set) { shared.cloth.set(hex); shared.sheen.set(set); wall.material.color.set(hex).multiplyScalar(0.22); marble(hex); api.dirty = true; },
    lerpCloth(a, b, sa, sb, t) { shared.cloth.set(a).lerp(tmp.set(b), t); shared.sheen.set(sa).lerp(tmp.set(sb), t); wall.material.color.copy(shared.cloth).multiplyScalar(0.22); api.dirty = true; },
    marble,
    /* the lighting lives on the graphics card, so it has to be made again if the browser drops it */
    relight() { scene.environment = studio(renderer); api.dirty = true; },
    setShadow(v) { wall.material.opacity = 0.4 * v; },
    resize(w, h) { vw = w; vh = h; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); api.dirty = true; },
    setDpr(v) { maxDpr = v; api.resize(vw, vh); },
    render() { layout(); renderer.render(scene, camera); api.dirty = false; },
  };
  const tmp = new Color();
  api.focus = (px, py, h) => { const k = (h * 2 * halfH) / BH; return { x: (-px * k) / (halfH * (vw / vh)), y: (-py * k) / halfH }; };
  wall.material.color.set(WORKS.phd.cloth).multiplyScalar(0.22); restamp(); marble(WORKS.phd.cloth);
  return api;
}
