/**
 * Hero wordmark as a WebGL particle field. The real RUYALAB letters are
 * sampled into points that sit exactly where the text is; the pointer pushes
 * them away, they shimmer slightly, and scrolling scatters them upward.
 *
 * Plain WebGL 1, no library. The DOM letters stay in place (only their colour
 * goes transparent once the first frame has drawn), so without WebGL, or with
 * reduced motion, the hero is unchanged. Renders only while the hero is on
 * screen and the tab is visible.
 */

const VERT = `
attribute vec2 a_pos;
attribute vec3 a_rand;
attribute float a_letter;
uniform float u_hover[8];
uniform vec3 u_hues[8];
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_scatter;
uniform float u_size;
uniform float u_dpr;
varying float v_alpha;
varying vec3 v_tint;
varying float v_mix;
void main() {
  int li = int(a_letter + 0.5);
  float hv = 0.0;
  vec3 hue = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    if (i == li) { hv = u_hover[i]; hue = u_hues[i]; }
  }
  v_tint = hue;
  v_mix = hv;
  vec2 p = a_pos;
  p.y -= hv * u_res.y * 0.035;
  vec2 d = p - u_mouse;
  float dist = length(d);
  float f = smoothstep(120.0, 0.0, dist) * (1.0 - hv * 0.55);
  p += normalize(d + 0.0001) * f * 60.0 * (0.55 + a_rand.x);
  p += vec2(sin(u_time * 1.4 + a_rand.y * 6.283), cos(u_time * 1.1 + a_rand.z * 6.283)) * (f * 3.0 + u_scatter * 4.0);
  p += (a_rand.xy - 0.5) * u_scatter * 700.0 + vec2(0.0, -u_scatter * 320.0 * (0.4 + a_rand.z));
  vec2 clip = (p / u_res) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = u_size * u_dpr * (1.0 - u_scatter * 0.5) * (1.0 - f * 0.35);
  v_alpha = clamp(1.0 - u_scatter * 1.8, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform vec3 u_color;
varying float v_alpha;
varying vec3 v_tint;
varying float v_mix;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.36, d);
  gl_FragColor = vec4(mix(u_color, v_tint, v_mix), v_alpha * a);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
}

function parseColor(css: string): [number, number, number] {
  const m = css.match(/[\d.]+/g)?.map(Number) ?? [11, 11, 13];
  return [m[0] / 255, m[1] / 255, m[2] / 255];
}

/**
 * Every [data-particle-word] becomes a particle field. "out" (the hero):
 * whole at rest, scattering as you scroll away. "in" (the footer): arrives
 * scattered and gathers into the word as it scrolls into view.
 */
export function bootParticles() {
  if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-particle-word]").forEach((el) => {
    mount(el, el.dataset.particleWord === "in" ? "in" : "out");
  });
}

function mount(word: HTMLElement, mode: "out" | "in") {
  const hero = mode === "out" ? (word.closest("section") ?? word) : word;

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return;
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const loc = {
    pos: gl.getAttribLocation(prog, "a_pos"),
    rand: gl.getAttribLocation(prog, "a_rand"),
    letter: gl.getAttribLocation(prog, "a_letter"),
    hover: gl.getUniformLocation(prog, "u_hover"),
    hues: gl.getUniformLocation(prog, "u_hues"),
    res: gl.getUniformLocation(prog, "u_res"),
    mouse: gl.getUniformLocation(prog, "u_mouse"),
    time: gl.getUniformLocation(prog, "u_time"),
    scatter: gl.getUniformLocation(prog, "u_scatter"),
    size: gl.getUniformLocation(prog, "u_size"),
    dpr: gl.getUniformLocation(prog, "u_dpr"),
    color: gl.getUniformLocation(prog, "u_color"),
  };
  const posBuf = gl.createBuffer();
  const randBuf = gl.createBuffer();
  const letterBuf = gl.createBuffer();

  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none";
  if (getComputedStyle(word).position === "static") word.style.position = "relative";
  word.appendChild(canvas);

  let count = 0;
  let size = 2;
  let w = 0;
  let h = 0;
  let pad = 0;
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  // Sample each letter where the DOM actually put it.
  const sample = () => {
    const box = word.getBoundingClientRect();
    w = box.width;
    h = box.height;
    if (!w || !h) return;
    // Extra room above and below: Anton's glyphs overflow the 0.8 line box.
    const padY = h * 0.25;
    pad = padY;
    const off = document.createElement("canvas");
    off.width = Math.ceil(w);
    off.height = Math.ceil(h + padY * 2);
    const ctx = off.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const cs = getComputedStyle(word);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    word.querySelectorAll<HTMLElement>("span").forEach((span, li) => {
      ctx.fillStyle = `rgb(${(li + 1) * 30},0,0)`;
      const r = span.getBoundingClientRect();
      const raw = span.textContent ?? "";
      const ch = cs.textTransform === "uppercase" ? raw.toUpperCase() : raw;
      const m = ctx.measureText(ch);
      const asc = m.fontBoundingBoxAscent;
      const desc = m.fontBoundingBoxDescent;
      const baseline = r.top - box.top + (r.height - (asc + desc)) / 2 + asc + padY;
      ctx.fillText(ch, r.left - box.left, baseline);
    });
    const img = ctx.getImageData(0, 0, off.width, off.height).data;
    const step = Math.max(3, Math.round(w / 420));
    size = step * 1.45;
    const pos: number[] = [];
    const rnd: number[] = [];
    const let_: number[] = [];
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (img[(y * off.width + x) * 4 + 3] > 200) {
          const i4 = (y * off.width + x) * 4;
          pos.push(x, y);
          let_.push(Math.min(7, Math.max(0, Math.round(img[i4] / 30) - 1)));
          rnd.push(Math.random(), Math.random(), Math.random());
        }
      }
    }
    count = pos.length / 2;
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, randBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rnd), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, letterBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(let_), gl.STATIC_DRAW);
    canvas.style.top = `${-padY}px`;
    canvas.style.height = `${h + padY * 2}px`;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round((h + padY * 2) * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  let color = parseColor(getComputedStyle(word).color);
  // Hover colours, cycling through the brand palette (re-read on theme change).
  const hues = new Float32Array(24);
  const readHues = () => {
    const root = getComputedStyle(document.documentElement);
    const pal = ["--c-blue", "--c-orange", "--c-violet"].map((v) => {
      const hex = root.getPropertyValue(v).trim();
      const n = parseInt(hex.replace("#", ""), 16);
      return Number.isNaN(n) ? [0.18, 0.27, 1] : [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    });
    for (let i = 0; i < 8; i++) hues.set(pal[i % pal.length], i * 3);
  };
  readHues();
  const hover = new Float32Array(8);
  const hoverTarget = new Float32Array(8);
  word.querySelectorAll<HTMLElement>("span").forEach((span, i) => {
    if (i > 7) return;
    span.addEventListener("pointerenter", () => {
      hoverTarget[i] = 1;
      kick();
    });
    span.addEventListener("pointerleave", () => {
      hoverTarget[i] = 0;
      kick();
    });
  });
  new MutationObserver(() => {
    word.removeAttribute("data-gl");
    color = parseColor(getComputedStyle(word).color);
    readHues();
    word.setAttribute("data-gl", "");
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Pointer, eased so the push feels like a wake rather than a jump.
  const target = { x: -9999, y: -9999 };
  const mouse = { x: -9999, y: -9999 };
  window.addEventListener(
    "pointermove",
    (e) => {
      const b = word.getBoundingClientRect();
      target.x = e.clientX - b.left;
      target.y = e.clientY - b.top + pad;
      if (mouse.x < -9000) {
        mouse.x = target.x;
        mouse.y = target.y;
      }
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    target.x = target.y = -9999;
    mouse.x = mouse.y = -9999;
  });

  let visible = true;
  let raf = 0;
  let drawn = false;
  const t0 = performance.now();

  const frame = () => {
    raf = 0;
    if (!visible || document.hidden || !count) return;
    mouse.x += (target.x - mouse.x) * 0.14;
    mouse.y += (target.y - mouse.y) * 0.14;
    for (let i = 0; i < 8; i++) hover[i] += (hoverTarget[i] - hover[i]) * 0.12;
    let sc: number;
    if (mode === "out") {
      const heroH = (hero as HTMLElement).offsetHeight || h;
      sc = Math.min(1, Math.max(0, window.scrollY / (heroH * 0.6)));
    } else {
      // Gathers over the last stretch before the word is fully on screen.
      // Fully gathered once it is well on screen, or at the very bottom of the
      // page if the page cannot scroll that far (the footer word is cropped).
      const top = word.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - vh;
      const topAtEnd = top - (maxScroll - window.scrollY);
      const end = Math.max(vh - h * 1.1, topAtEnd);
      sc = Math.min(1, Math.max(0, (top - end) / (vh * 0.45)));
    }
    const scatter = sc * sc * (3 - 2 * sc);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(loc.res, w, h + pad * 2);
    gl.uniform2f(loc.mouse, mouse.x, mouse.y);
    gl.uniform1f(loc.time, (performance.now() - t0) / 1000);
    gl.uniform1f(loc.scatter, scatter);
    gl.uniform1f(loc.size, size);
    gl.uniform1f(loc.dpr, dpr);
    gl.uniform3f(loc.color, color[0], color[1], color[2]);
    gl.uniform1fv(loc.hover, hover);
    gl.uniform3fv(loc.hues, hues);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(loc.pos);
    gl.vertexAttribPointer(loc.pos, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, randBuf);
    gl.enableVertexAttribArray(loc.rand);
    gl.vertexAttribPointer(loc.rand, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, letterBuf);
    gl.enableVertexAttribArray(loc.letter);
    gl.vertexAttribPointer(loc.letter, 1, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.POINTS, 0, count);

    if (!drawn) {
      drawn = true;
      word.setAttribute("data-gl", "");
    }
    raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    kick();
  }).observe(hero);
  document.addEventListener("visibilitychange", kick);

  let resizeTimer = 0;
  new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      sample();
      kick();
    }, 150);
  }).observe(word);

  const fonts = document.fonts?.ready ?? Promise.resolve();
  fonts.then(() => {
    sample();
    kick();
  });
}
