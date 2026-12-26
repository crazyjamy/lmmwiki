// SVG portraits and pose functions from dustgame preview 9df3385, 2026-12-26.

// web/fairy-motion.mjs?v=galaxy-stories-100-20261213
var gestureDuration = 3200;
var gestureActions = ["wave", "joy", "eager", "surprise", "shy", "sleep", "bored", "proud"];
var clamp = (x) => Math.max(0, Math.min(1, x));
function ease(x) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
var ramp = (t, a, b) => ease((t - a) / (b - a));
var envelope = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
var pulse = (t, center, r) => envelope(t, center - r, center, center, center + r);
var arc = (t, a, b) => {
  const u = clamp((t - a) / (b - a));
  return 4 * u * (1 - u);
};
var mix = (a, b, t) => a + (b - a) * t;
var around = (x, y, a, sx = 1, sy = 1) => `translate(${x} ${y}) rotate(${a}) scale(${sx} ${sy}) translate(${-x} ${-y})`;
var transform = (el, v) => el.setAttribute("transform", v);
function armPose([x, y, angle], side, hips, center = 22) {
  const dx = center + 6 * side - x, dy = 39 - y;
  const length = Math.hypot(dx, dy), reach = ramp(length, 2, 7);
  const extended = Math.atan2(-dx, dy) * 180 / Math.PI;
  const rotation = mix(angle, extended, reach);
  const end = mix(1.55, length - 0.85 * reach, reach), width = mix(2.66, 1.85, reach);
  const bow = side * (reach * Math.min(4.7, length * 0.34) + hips * 0.24);
  const h = 2.92, base = width * 1.34;
  const offset = bow * 0.32, curve = bow * 0.86;
  const capX = offset - (curve - offset) * base / (end * 0.32);
  const outline = `M${-h} 0
  C${-h} -5.06 ${h} -5.06 ${h} 0
  C${h} ${end * 0.4} ${curve + width} ${end * 0.68} ${offset + width} ${end}
  C${capX + width} ${end + base} ${capX - width} ${end + base} ${offset - width} ${end}
  C${curve - width} ${end * 0.68} ${-h} ${end * 0.4} ${-h} 0Z`;
  return { outline, pose: `translate(${x} ${y}) rotate(${rotation})` };
}
var tones = [
  ["#ffe4ac", 0.14],
  ["#fff29a", 0.39],
  ["#ff91b8", 0.42],
  ["#fffbe5", 0.4],
  ["#ffa6a6", 0.39],
  ["#9982d5", 0.42],
  ["#8ce6de", 0.26],
  ["#ffb547", 0.36]
];
var channels = (hex) => hex.slice(1).match(/../g).map((v) => parseInt(v, 16));
var colors = tones.map(([hex]) => channels(hex));
function tintBody(n, k, amount) {
  if (!n.paint) {
    n.paint = Array.from(n.layer.querySelectorAll("defs stop")).map((stop) => {
      const hex = stop.getAttribute("stop-color");
      const rgb = channels(hex);
      const weight = Math.max(...rgb) - Math.min(...rgb) < 48 ? 0.3 : Math.max(...rgb) < 180 ? 0.63 : 1;
      return { stop, hex, rgb, weight };
    });
  }
  const strength = Math.round(amount * tones[k][1] * 100);
  if (n.tint === strength && n.tone === k) return;
  n.tint = strength;
  n.tone = k;
  for (const { stop, hex, rgb, weight } of n.paint) {
    const color = strength ? "#" + rgb.map((v, i) => {
      const target = n.moon && k !== 5 && i === 2 ? Math.max(v, colors[k][i]) : colors[k][i];
      return Math.round(mix(v, target, weight * strength / 100)).toString(16).padStart(2, "0");
    }).join("") : hex;
    stop.setAttribute("stop-color", color);
  }
}
function lightCue(t, k, id) {
  const moon = id === "lumi", planet = id === "nari";
  const active = envelope(t, 0.15, k === 3 ? 0.48 : 0.86, 2.04, 3.06);
  let beat = 0;
  switch (k) {
    case 0:
      beat = 0.55 * pulse(t, planet ? 1.38 : 1.1, 0.51);
      break;
    case 1:
      beat = moon ? pulse(t, 1.04, 0.66) : pulse(t, 0.99, 0.32) + 0.8 * pulse(t, planet ? 1.65 : 1.8, 0.31);
      break;
    case 2:
      beat = 0.72 * pulse(t, 0.83, 0.39) + pulse(t, 1.45, 0.47);
      break;
    case 3:
      beat = pulse(t, moon ? 0.61 : 0.53, 0.34) + 0.28 * pulse(t, 0.99, 0.24);
      break;
    case 4:
      beat = 0.35 * pulse(t, 1.94, 0.53);
      break;
    case 5:
      beat = -0.46 * active;
      break;
    case 6:
      beat = 0.67 * pulse(t, moon ? 1.19 : planet ? 1.84 : 1.35, 0.52);
      break;
    case 7:
      beat = 0.85 * pulse(t, 1.56, 0.58);
      break;
  }
  return { amount: active * (0.8 + 0.2 * Math.max(0, beat)), beat };
}
function glimmer(star, x, y, beat, lift, base = "") {
  const scale = 1 + 0.32 * beat;
  const turn = beat * (lift > 1 ? 18 : -15);
  const pose = beat ? `translate(${beat * lift * 0.43} ${-beat * lift}) ` + around(x, y, turn, scale, scale + 0.16 * beat) : "";
  if (base || pose) transform(star, (base + " " + pose).trim());
  else star.removeAttribute("transform");
  star.setAttribute("opacity", 1 + Math.min(0, beat));
}
function portrait(id, mood) {
  const moa = id === "moa", lumi = id === "lumi", ink = moa ? "#431937" : "#301d4d";
  const shy = mood === "shy" || mood === "peek", bright = shy || ["joy", "eager", "proud"].includes(mood);
  const path = (d, w = 1.55) => `<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pair = (make) => [-1, 1].map((side) => `<g transform="scale(${side} 1)">${make(side)}</g>`).join("");
  const cheeks = pair(() => lumi ? `<g fill="#ff87ac" opacity="${shy ? 0.9 : bright ? 0.7 : 0.54}"><ellipse cx="9.65" cy="3.7" rx="3.05" ry="1.45" opacity=".55"/><ellipse cx="9.65" cy="3.7" rx="2.45" ry="1.05" opacity=".65"/></g>` : moa ? `<circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="${bright ? 0.64 : 0.42}"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g>` : `<path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2${bright ? "M13 4.8l1.4 -2.2" : ""}" stroke="#f04377" opacity="${bright ? 0.95 : 0.76}" stroke-width="1.32" stroke-linecap="round"/>`);
  const smile = path("M-2 3Q0 5.6 2 3", 1.25);
  const mouth = {
    eager: `<path d="M-2.1 3Q0 4 2.1 3Q0 8 -2.1 3" fill="${ink}"/>`,
    surprise: `<ellipse cy="4" rx="1.4" ry="1.7" fill="${ink}"/>`,
    shy: smile,
    peek: path("M-1.7 3q1.7 2 3.4 0", 1.2),
    sleep: `<ellipse cy="4" rx="1.1" ry=".85" fill="${ink}"/>`,
    bored: path("M-1.2 3.6h2.4", 1.2),
    proud: lumi || moa ? smile : path("M-2.7 3Q0 6.2 2.7 2.5", 1.4)
  }[mood] || "";
  const eyes = pair((side) => {
    if (mood === "joy") return lumi ? path("M3.7 .25Q6 -4.2 8.3 .25", 1.65) : moa ? path("M3 0Q6 -6 9 0", 2) : path("M8.6 -2.3L3.8 0 8.6 1.7", 1.85);
    if (mood === "sleep" || mood === "shy") return lumi ? path(mood === "sleep" ? "M3.8 0Q6 1.8 8.3 0" : "M3.9 -.35Q6 2.9 8.1 -.35", 1.4) : moa ? path("M3.8 0Q6 3.6 8.2 0") : path(mood === "sleep" ? "M3.7 .2Q6 1.5 9 -.6" : "M8 -1.9L3.7 .1 8 1.4");
    if (mood === "proud") {
      if (lumi) return path("M3.5 .25Q6 -2.8 8.5 .25", 1.55);
      if (moa) return path("M3 0Q6 -4 9 0", 1.9);
      if (side === 1) return path("M8 -2L3.5 0 8.6 1", 1.9);
    }
    const eager = mood === "eager", wide = mood === "surprise", small = mood === "bored" || mood === "peek";
    const shape = lumi ? '<ellipse rx="2.08" ry="3.15"/><ellipse cy="1.63" rx="1.28" ry=".83" fill="#7773c9" opacity=".72"/>' : moa ? '<circle r="3.1"/>' : '<path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/>';
    const shine = lumi ? `<circle cx="${-0.52 * side}" cy="-1.16" r=".89" fill="#fff"/>` : moa ? '<circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/>' : '<circle cx="-.25" cy="-.65" r=".97" fill="white"/>';
    const star = '<path d="M0 -2.4L.5 -.55 2 0 .5 .55 0 2.2 -.5 .55 -2 0 -.5 -.55Z" fill="#fffac2"/>';
    if (lumi) {
      const x2 = 5.65 + (small ? side * 0.7 : 0);
      const sx = wide ? 1.26 : eager ? 1.15 : small ? 0.92 : 1;
      const sy = wide ? 1.13 : small ? 0.76 : 1;
      return `<g fill="${ink}" transform="translate(${x2} ${small ? -0.45 : 0}) scale(${sx} ${sy})">${shape}${eager ? star : shine}</g>`;
    }
    const x = 6 + (small ? side * (moa ? -1.6 : 1.4) : 0);
    return `<g fill="${ink}" transform="translate(${x} 0) scale(${wide ? 1.14 : small ? 0.82 : 1} ${wide ? 1.35 : eager ? 1.12 : small ? 0.68 : 1})">${shape}${eager ? star : shine}</g>`;
  });
  return { eyes, features: cheeks + mouth };
}

// web/companion-gestures.mjs
var { sin, cos, PI } = Math;
function guideMotion(t, k, moon) {
  const a = envelope(t, 0.18, 0.82, 2.29, 3.02);
  const b = envelope(t, 0.31, 0.98, 2.39, 3.1);
  const wave = sin(t * PI / 1.6), bob = sin(PI * (t - 0.76) * 3) * a;
  const c = moon ? 23 : 28;
  let y = (cos(t * PI / 1.6) - 1) * (moon ? 1.25 : 0.75), tilt = 0, lean = 0, press = 0, kick = 0;
  let open = 0, fold = 0, angle = 2.8 * wave, rise = 0, look = 0, lookY = 0;
  const l = [c - 6.8, 38, 32], r = [c + 6.8, 38, -32];
  function move(hand, x, y2, rot, v = a) {
    hand[0] = mix(hand[0], c + x, v);
    hand[1] = mix(hand[1], y2, v);
    hand[2] = mix(hand[2], rot, v);
  }
  if (moon) {
    switch (k) {
      case 0:
        move(r, 12 + 2 * sin(3 * PI * t), 30 + wave, 32 + 24 * wave);
        move(l, -4, 37, 30, b);
        lean = -4 * a;
        tilt = -3 * b;
        open = 0.35 * b;
        kick = 8 * wave;
        look = 0.65 * a;
        break;
      case 1:
        move(l, -2.7, 35, 24);
        move(r, 2.7, 35, -24, b);
        open = 0.9 * a;
        y -= 2.2 * a;
        tilt = -5 * b;
        kick = 13 * b;
        break;
      case 2:
        move(l, 0, 36, 55);
        move(r, 9, 37, -20, b);
        tilt = 6 * b;
        open = 0.35 * a;
        lookY = -0.9 * a;
        y -= 0.45 * bob;
        break;
      case 3: {
        const recoil = pulse(t, 0.55, 0.42);
        move(l, -13, 33, -53);
        move(r, 13, 32, 53, b);
        open = a + 0.4 * recoil;
        lean = 6 * recoil;
        tilt = 4 * a;
        y -= 2.5 * recoil;
        kick = -11 * a;
        break;
      }
      case 4:
        move(l, -4, 34.5, 30);
        move(r, 4, 34.5, -30, b);
        fold = b;
        tilt = -7 * a;
        press = 0.05 * a;
        lookY = a;
        break;
      case 5:
        move(l, -9, 32, 30);
        move(r, -3.4, 34, 65, b);
        tilt = -17 * b;
        lean = -5 * b;
        press = 0.05 * a;
        fold = 0.45 * b;
        y += a * 2;
        kick = -10 * b;
        break;
      case 6:
        move(l, -13, 28, -25);
        move(r, 13, 27, 25, b);
        open = a;
        lean = 5 * wave * a;
        press = -0.045 * a;
        lookY = -1.25 * a;
        kick = 17 * b;
        break;
      case 7:
        move(l, -2.6, 36, 38);
        move(r, 2.6, 36, -38, b);
        tilt = -4 * a;
        press = 0.065 * pulse(t, 1.46, 0.5);
        y += press * 23;
        open = 0.35 * b;
        break;
    }
  } else {
    switch (k) {
      case 0: {
        const bow = envelope(t, 0.32, 1.12, 1.44, 2.34);
        move(l, -3, 38, 32);
        move(r, 3, 38, -32);
        y += 3.4 * bow;
        press = 0.105 * bow;
        tilt = 3 * bow;
        lookY = 1.35 * bow;
        angle += 9 * bow;
        rise = 1.5 * bow;
        break;
      }
      case 1: {
        const clap = pulse(t, 0.94, 0.23) + pulse(t, 1.59, 0.23);
        move(l, -9.6 + 6.75 * clap, 35, -8 + 34 * clap);
        move(r, 9.6 - 6.75 * clap, 35, 8 - 34 * clap);
        y -= 1.5 * clap;
        angle += 6 * clap;
        tilt = 4 * b;
        kick = 13 * clap;
        break;
      }
      case 2:
        move(l, -2.8, 35 + 0.6 * bob, 28);
        move(r, 2.8, 35 + 0.6 * bob, -28);
        y -= 1.7 * bob;
        press = 0.035 * bob;
        angle += 3.5 * bob;
        kick = 9 * a;
        lookY = -0.6 * a;
        break;
      case 3: {
        const jolt = pulse(t, 0.46, 0.35);
        angle += 21 * a + 6 * jolt;
        rise = 1.2 * a;
        tilt = -4 * b;
        move(l, -11, 30.3, 12);
        move(r, 11, 33, -8, b);
        y -= 2.2 * jolt;
        lookY = 0.8 * b;
        kick = 12 * jolt;
        break;
      }
      case 4:
        move(l, -4 + 1.1 * bob, 36 + 0.85 * bob, 36);
        move(r, 4 - 1.1 * bob, 36 - 0.85 * bob, -36);
        tilt = -6 * a;
        rise = -3.8 * b;
        angle += 5 * b;
        lookY = 0.8 * a;
        break;
      case 5:
        move(r, 1.5, 27, -16, b);
        move(l, -6, 39, 30);
        tilt = 6 * a;
        angle += 7 * b;
        rise = 1.7 * b;
        press = 0.055 * a;
        y += 1.6 * a;
        break;
      case 6:
        move(r, 12 + 2 * wave, 30 + 2 * wave, 16, b);
        move(l, -5, 39, 39);
        angle += 10 * wave * a;
        look = 1.1 * wave;
        lookY = 0.8 * a;
        tilt = 4 * wave;
        break;
      case 7:
        move(l, 3.7, 38, 66);
        move(r, -3.7, 36, -68, b);
        press = -0.045 * a;
        tilt = -5 * b;
        angle += 7 * b;
        y -= 1.1 * a;
        kick = 8 * b;
        break;
    }
  }
  return { a, c, l, r, y, lean, tilt, press, kick, open, fold, angle, rise, look, lookY };
}
function wings(n, t, v, beat) {
  const { open, fold } = v;
  for (const dir of [-1, 1]) {
    const flutter = sin(t * PI * 1.25 + dir * 0.23) * (1 - 0.68 * fold);
    const width = 13.5 + open * 2.2 + flutter * 1.1 - 3.4 * fold;
    const height = 11 + open * 4 + flutter * 2.3 - 12 * fold;
    const x = dir < 0 ? 12 : 35;
    const wing = dir < 0 ? n.wingL : n.wingR;
    wing.setAttribute("d", `M${x} 34 C${x - dir * 3} 28 ${x + dir * (width - 3)} ${29 - height} ${x + dir * width} ${32 - height}
    C${x + dir * (width + 3)} ${35 - height * 0.48} ${x + dir * (width * 0.52)} ${38 + fold * 3} ${x} 34Z`);
  }
  n.veil.setAttribute("opacity", fold * 0.92);
  for (const [i, side] of [-1, 1].entries()) {
    const x = 23 + side * (15 - 3 * fold);
    const tip = x - side * 13 * fold;
    n.veil.children[i].setAttribute("d", `M${x} 31 Q${x + side * 4} 45 ${tip} 43 Q${tip + side * 3} 36 ${x} 31Z`);
  }
  glimmer(n["lumi-star"], 37, 13.5, beat, 2.45);
}
function ring(n, t, k, v, beat) {
  const lag = guideMotion((t + 3.06) % 3.2, k, false);
  const pose = `translate(0 ${mix(v.rise, lag.rise, 0.4)}) ` + around(28, 22, mix(v.angle, lag.angle, 0.45));
  transform(n.back, pose);
  transform(n.front, pose);
  const orbit = k === 6 ? envelope(t, 0.42, 1.83, 2.07, 2.99) : 0;
  const theta = PI * (0.29 + 0.41 * orbit + 0.04 * sin(t * PI / 1.6));
  glimmer(n.gem, 43, 29, beat, 0.4, `translate(${28 + 25 * cos(theta) - 43} ${22 + 9 * sin(theta) - 29})`);
}
function lightTrail(n, t, k, moon) {
  const amount = k === 5 ? 0.28 : k === 4 ? 0.6 : 1;
  const start = [0.68, moon ? 0.82 : 0.94, 0.68, 0.37, 1.46, 0.88, 0.94, 1.24][k];
  const life = k === 5 ? 1.96 : k === 1 ? 0.99 : 1.27;
  for (const [i, spot] of [...n.glints.children].entries()) {
    const delay = i * (k === 1 && !moon ? 0.65 : 0.42);
    const u = (t - start - delay) / life;
    const opacity = envelope(u, 0, 0.26, 0.55, 1) * amount;
    spot.setAttribute("opacity", opacity);
    if (!opacity) continue;
    const side = i ? -1 : 1;
    const x = moon ? 39 + 10 * u + 2 * sin(PI * u) : 28 + side * (19 + 6 * u + 2 * sin(PI * u));
    const y = moon ? 14 - 11 * u + i * 2 : 22 + (i ? 9 : 1) - 12 * u;
    transform(spot, `translate(${x} ${y}) scale(${0.3 + 0.75 * opacity})`);
  }
}
function drawCompanion(n, t, k) {
  const moon = n.moon;
  const v = guideMotion(t, k, moon);
  const cue = lightCue(t, k, moon ? "lumi" : "nari");
  const { c, lean, tilt, y, press, kick, look, lookY } = v;
  const arms = [armPose(v.l, -1, 0, c), armPose(v.r, 1, 0, c)];
  transform(n.torso, `translate(0 ${y}) ` + around(c, 43, lean, 1 + 0.38 * press, 1 - press));
  transform(n.head, around(c, 32, tilt));
  transform(n.face, `translate(${c + look} ${(moon ? 25 : 19) + lookY})`);
  transform(n.footL, around(c - 3, 44, 9 + kick));
  transform(n.footR, around(c + 4, 44, -8 - kick));
  tintBody(n, k, cue.amount);
  if (moon) wings(n, t, v, cue.beat);
  else {
    ring(n, t, k, v, cue.beat);
    glimmer(n.twinkle, 35, 11, lightCue(t - 0.11, k, "nari").beat * 0.86, 1.8);
  }
  lightTrail(n, t, k, moon);
  arms.forEach(({ outline, pose }, j) => {
    const arm = j ? n.armR : n.armL;
    arm.setAttribute("d", outline);
    transform(arm, pose);
  });
  const mood = t > 0.16 && t < 2.79 && k !== 0 ? gestureActions[k] : "calm";
  if (n.current !== mood) {
    n.current = mood;
    const { eyes, features } = portrait(moon ? "lumi" : "nari", mood);
    n.eyes.innerHTML = eyes;
    n.details.innerHTML = features;
    n.mouth.setAttribute("display", mood === "joy" || mood === "calm" ? "inline" : "none");
  }
  transform(n.eyes, `scale(1 ${1 - 0.95 * pulse(t, 2.98, 0.085)})`);
}

// web/moa-gestures.mjs
function setPortrait(n, mood, blink) {
  if (n.current !== mood) {
    n.current = mood;
    const { eyes, features } = portrait("moa", mood);
    n["fairy-base"].style.display = ["joy", "calm"].includes(mood) ? "inline" : "none";
    n["fairy-eyes"].innerHTML = eyes;
    n["fairy-expression"].innerHTML = features;
  }
  transform(n["fairy-eyes"], `scale(1 ${blink})`);
}
var { sin: sin2, cos: cos2, PI: PI2 } = Math;
function restArm(key, side, x, angle) {
  const arm = armPose([x, 38, angle], side, 0);
  return `<g class="moa-${side < 0 ? "left" : "right"}"><path data-joint="arm${key}" d="${arm.outline}" transform="${arm.pose}"/></g>`;
}
var neutral = portrait("moa", "calm");
var artwork = ` <defs>
  <radialGradient id="fairy-fairy-1" cx="54%" cy="47%" r="57%">
   <stop stop-color="#956784"/><stop offset=".44" stop-color="#c37b89" class="moa-warm" style="--moa-base:#c37b89;--moa-gold:#ca704d"/><stop offset=".76" stop-color="#f6a084"/><stop offset=".92" stop-color="#ffc262"/><stop offset="1" stop-color="#fff1ac"/>
  </radialGradient>
  <radialGradient id="fairy-fairy-1-glow" cx="45%" cy="87%" r="72%">
   <stop stop-color="#fff5ad"/><stop offset=".38" stop-color="#ffbb6b"/><stop offset=".72" stop-color="#e99491" stop-opacity=".62"/><stop offset="1" stop-color="#f2799d" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="fairy-fairy-1-jelly" x2=".8" y2="1">
   <stop stop-color="#fff7c0"/><stop offset=".32" stop-color="#ffb755"/><stop offset=".67" stop-color="#f17375"/><stop offset="1" stop-color="#ffe59a"/>
  </linearGradient>
  <linearGradient id="fairy-fairy-1-plume" x2=".2" y2="1">
   <stop stop-color="#fff492"/><stop offset=".22" stop-color="#ff9760"/><stop offset=".51" stop-color="#c48192"/><stop offset=".77" stop-color="#956784"/><stop offset="1" stop-color="#ff9e69"/>
  </linearGradient>
  <radialGradient id="fairy-fairy-1-arm" cx="34%" cy="16%" r="94%">
   <stop stop-color="#ffefa9"/><stop offset=".29" stop-color="#ffbf60"/>
   <stop offset=".74" stop-color="#f87a69"/><stop offset="1" stop-color="#ffbb7b"/>
  </radialGradient>
 </defs>
 <g class="guide-lift"><g class="fairy-pose"><g class="fairy-attitude"><g class="moa-rest">
 <g data-joint="body">
  <g fill="url(#fairy-fairy-1-jelly)">
   <g data-joint="footL" transform="rotate(-15 20 44)"><ellipse cx="20" cy="46" rx="2.8" ry="4.1"/></g>
   <g data-joint="footR" transform="rotate(-22 28 44)"><ellipse cx="28" cy="45" rx="2.7" ry="3.9"/></g>
   <path data-joint="torso" d="M15 39Q15 33 22 32C31 32 36 44 26 46Q15 48 15 39Z" fill="url(#fairy-fairy-1)"/>
  </g>
  <g data-joint="head">
  <g class="moa-tail"><g class="guide-follow"><g data-joint="moa-tail" fill="url(#fairy-fairy-1-plume)">
   <path d="M21 14C24 10 34 13 29 8C26 4 32 2 38 4S49 8 50 3C52 13 41 10 39 13S35 22 29 24Z"/>
   <path d="M28 17C42 21 41 7 50 13Q52 15 51 17C47 12 46 20 41 22Q34 26 30 26Z"/>
   <path d="M26 13Q37 12 31 7Q34 4 42 7Q34 6 36 10Q37 14 26 16Z" fill="#ffc976" stroke="none"/>
  </g></g></g>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1)"/>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1-glow)" stroke="#fff3ae" stroke-opacity=".35" stroke-width=".25"/>
  <path d="M8 20Q14 10 28 12C20 13 22 18 12 19Q17 16 17 15Z" fill="#ffca69" opacity=".65"/>
  <ellipse cx="14" cy="13.4" rx="4.2" ry="1.2" transform="rotate(-26 14 13.4)" fill="#fff9d5"/>
  <ellipse class="fairy-sheen" cx="19" cy="12" rx="3.1" ry=".9" fill="#fff" opacity=".26"/>
  <g fill="#fffac1"><circle cx="8" cy="19" r=".8"/><circle cx="24" cy="14" r=".56"/><circle cx="34" cy="16" r=".5"/><path class="moa-glint" data-joint="twinkle" d="M30 14L30.6 16.4L33 17L30.6 17.5L30 20L29.4 17.5L27 17L29.4 16.4Z"/></g>
<g data-joint="face">
   <g transform="translate(20.25 25)"><g class="fairy-eyes" data-joint="fairy-eyes">${neutral.eyes}</g></g>
   <g data-joint="fairy-base"><path d="M18 28Q20 29 22.5 28C22.5 32 18 32 18 28" fill="#6b203e"/>
  <path d="M19 30.4Q20 29.4 21.6 30.4Q20 32 19 30.4" fill="#fa7085"/></g><g class="fairy-expression" data-joint="fairy-expression" transform="translate(20.25 25)">${neutral.features}</g>
</g></g>
  <g class="moa-star" data-joint="moa-star"><path d="M20.5 33L22 36L25 37.5L22 39L20.5 42L19 39L16 37.5L19 36Z" fill="#fffce0" stroke="#ffcc55" stroke-width=".45"/></g>
 <g fill="url(#fairy-fairy-1-arm)" stroke="none">
  ${restArm("L", -1, 15, 34)}${restArm("R", 1, 26.5, -34)}
 </g></g></g></g></g></g>
 <g data-joint="drifting-lights" opacity="0">
  <ellipse rx="1.45" ry="1.05" fill="url(#fairy-fairy-1-jelly)"/>
  <circle r="1" fill="#fff6ad"/>
 </g>`;
function movement(t, k) {
  const a = envelope(t, 0.23, 0.84, 2.22, 2.93), lead = envelope(t, 0.08, 0.48, 2.34, 3.03);
  const sway = sin2(t * PI2 / 1.6), float = -0.75 * (1 - cos2(t * PI2 / 1.6));
  let y = float, lean = 0, tilt = 0, press = 0, feet = 0, gazeX = 0, gazeY = 0, starX = 20.5, starY = 37.5, starAngle = 0, starSize = 1 - 0.33 * a;
  const left = [15, 38, 34], right = [26.5, 38, -34];
  function to(hand, x, y2, angle, v = a) {
    hand[0] = mix(hand[0], x, v);
    hand[1] = mix(hand[1], y2, v);
    hand[2] = mix(hand[2], angle, v);
  }
  const jump = (u) => 5 * arc(u, 0.57, 1.27) + 2.65 * arc(u, 1.48, 2.02);
  switch (k) {
    case 0: {
      const wave = (u) => sin2((u - 0.66) * PI2 * 3.25);
      const w = wave(t), v = wave(t - 0.14);
      to(left, 7 + 2.05 * w, 30 + 0.8 * w, 22 * w - 17, envelope(t, 0.22, 0.73, 2.2, 2.81));
      to(right, 35.8 + 2.25 * v, 29.4 - 0.8 * v, 22 * v + 17, envelope(t, 0.34, 0.85, 2.32, 2.93));
      lean = 4 * a * sin2(t * PI2 * 1.5);
      tilt = -4 * lead;
      feet = 10 * a * w;
      gazeX = -0.65 * lead;
      break;
    }
    case 1: {
      const h = jump(t);
      press = 0.11 * pulse(t, 0.47, 0.28) + 0.095 * pulse(t, 1.36, 0.2) + 0.06 * pulse(t, 2.11, 0.2) - 0.011 * h;
      y += press * 8 - h;
      feet = h * 4.2;
      tilt = 2.6 * h / 5;
      const up = envelope(t, 0.44, 0.86, 1.05, 1.53) + 0.82 * envelope(t, 1.53, 1.75, 1.92, 2.39);
      to(left, 6.1, 33 - 8 * up, -46 + 21 * up, envelope(t, 0.28, 0.64, 2.05, 2.66));
      to(right, 37.9, 33 - 8 * up, 46 - 21 * up, envelope(t, 0.35, 0.71, 2.12, 2.73));
      starSize = 1 + 0.25 * h / 5;
      break;
    }
    case 2: {
      const bob = sin2(t * PI2 * 4) * a;
      to(left, 11.5, 30.6 + 0.55 * bob, 14);
      to(right, 30, 30.6 - 0.55 * bob, -14, envelope(t, 0.31, 0.92, 2.27, 2.99));
      y -= a + 0.45 * bob;
      feet = 17 * a + 5 * bob;
      tilt = 3 * lead;
      gazeY = -0.75 * lead;
      break;
    }
    case 3: {
      const recoil = pulse(t, 0.41, 0.31);
      lean = 6 * recoil;
      tilt = 2 * lead;
      press = -0.05 * recoil + 0.04 * pulse(t, 0.8, 0.26);
      y -= 2.2 * recoil;
      to(left, 17, 30, 18, envelope(t, 0.32, 0.69, 1.85, 2.78));
      to(right, 23.5, 30, -19, envelope(t, 0.38, 0.76, 1.93, 2.86));
      gazeY = -0.7 * lead;
      feet = -14 * recoil;
      break;
    }
    case 4: {
      const peek = envelope(t, 1.29, 1.85, 2.12, 2.65);
      tilt = -5 * a;
      lean = -3 * a;
      y += 1.4 * a;
      to(left, 14, 26.6, 12);
      to(right, 26.7 + 2 * peek, 25.5 + 6.5 * peek, -13 - 25 * peek, envelope(t, 0.33, 0.91, 2.22, 2.87));
      gazeX = peek;
      break;
    }
    case 5: {
      const rub = sin2((t - 0.87) * PI2 * 3.5) * envelope(t, 0.8, 1, 1.96, 2.21);
      tilt = -8 * lead;
      press = 0.055 * a;
      y += a * 1.7;
      to(left, 13 + 1.2 * rub, 26.5 - 0.9 * rub, 39 + 14 * rub);
      to(right, 25, 39, -45);
      starX += 1.8 * a;
      gazeY = 0.4 * a;
      break;
    }
    case 6: {
      const u = clamp((t - 0.8) / 1.04), air = 4 * u * (1 - u), load = pulse(t, 0.63, 0.26), catching = pulse(t, 1.96, 0.23);
      const l = envelope(t, 0.15, 0.63, 0.86, 1.5), r = envelope(t, 1.21, 1.79, 2.04, 2.87);
      starX = mix(20.5, 7.5 + 27 * u, envelope(t, 0.13, 0.65, 2.04, 2.83));
      starY = 37.5 - 4.2 * (l + r) - 18 * air + 2 * (load + catching);
      starAngle = 180 * u;
      starSize = 1 - 0.2 * (l + r) - 0.15 * air;
      to(left, 7.5, 38 + 2 * load - 2 * pulse(t, 0.87, 0.18), -45, l);
      to(right, 34.5, 38 + 2 * catching, 45, r);
      gazeX = (starX - 20.5) * 0.15;
      gazeY = 1.35 * lead - 2.8 * air;
      tilt = 4 * (r - l);
      press = 0.06 * (load + catching);
      feet = 9 * air;
      break;
    }
    case 7: {
      to(left, 14.7, 40, 32);
      to(right, 30, 40, -32);
      tilt = -5 * a + 7 * pulse(t, 1.77, 0.36);
      lean = 3 * a;
      press = -0.042 * a;
      gazeY = -0.7 * a;
      y -= a;
      starSize = 1 + 0.16 * a;
      break;
    }
  }
  return { a, sway, left, right, y, lean, tilt, press, feet, gazeX, gazeY, starX, starY, starAngle, starSize };
}
var locks = Array.from(
  artwork.split('data-joint="moa-tail"')[1].split("</g>")[0].matchAll(/<path d="([^"]+)"/g),
  (m) => m[1].split(/(\d+ \d+)/).map((v, i) => i % 2 ? v.split(" ").map(Number) : v)
);
function hairAt(t, k, state) {
  const period = gestureDuration / 1e3;
  const samples = [state];
  for (let i = 1; i <= 8; i++) samples.push(movement((t + period - i * 0.04) % period, k));
  const headY = (s) => s.y + 31 * s.press + 0.28 * (s.lean + s.tilt);
  const headX = (s) => 0.53 * s.lean + 0.34 * s.tilt;
  const amp = k === 5 ? 0.53 : 1;
  function point(x, y, short = false) {
    const u = clamp((x - 28) / 23);
    if (!u) return [x, y];
    const lag = u * (short ? 5.6 : 7.6), i = Math.floor(lag);
    const delta = (fn) => mix(fn(samples[i]), fn(samples[i + 1]), lag - i) - fn(state);
    const phase = 2 * PI2 * t / period - (short ? 1.05 : 0);
    const ripple = amp * (2.25 * sin2(phase - 2.65 * u) + 0.64 * sin2(2 * phase - 3.9 * u));
    const dy = u * (ripple + 2.4 * Math.tanh(delta(headY) * 0.15));
    const dx = u * (0.72 * amp * sin2(phase - 2 * u + 0.6) + 0.42 * delta(headX));
    return [x + dx, y + dy];
  }
  const paths = locks.map((parts, i) => parts.map((v) => {
    if (typeof v === "string") return v;
    return point(v[0], v[1], i === 1).map((c) => c.toFixed(3)).join(" ");
  }).join(""));
  return { paths, roots: [point(43, 7), point(51, 17, true)] };
}
function lightOrigin(s, [x, y]) {
  const rotate = (x2, y2, a) => [x2 * cos2(a) - y2 * sin2(a), x2 * sin2(a) + y2 * cos2(a)];
  const [u, v] = rotate(x - 22, y - 32, s.tilt * PI2 / 180);
  const [dx, dy] = rotate(u * (1 + 0.5 * s.press), (v - 11) * (1 - s.press), s.lean * PI2 / 180);
  return { x: 22 + dx, y: 43 + s.y + dy };
}
var lights = gestureActions.map((_, k) => [
  [[2.94, 1.39], [1.38, 1.25]],
  [[0.58, 1.36]]
].map((bursts, strand) => bursts.map(([start, life]) => {
  const state = movement(start, k);
  return { start, life, origin: lightOrigin(state, hairAt(start, k, state).roots[strand]) };
})));
function drift(t, k, state = movement(t, k), roots = hairAt(t, k, state).roots) {
  const period = gestureDuration / 1e3;
  return lights[k].map((bursts, i) => {
    for (const { start, life, origin } of bursts) {
      const u = (t - start + period) % period / life;
      if (u >= 1) continue;
      const fade = envelope(u, 0, 0.24, 0.55, 1);
      const lift = sin2(u * PI2);
      const tip = lightOrigin(state, roots[i]);
      const release = ramp(u, 0.08, 0.75);
      const x = mix(tip.x, origin.x, release) + (i ? 5.6 : 9.6) * u + (i ? 1.45 : -1.3) * lift;
      const y = mix(tip.y, origin.y, release) - (i ? 8 : 9.2) * u - (i ? 0.45 : 2.8) * lift;
      const size = (0.38 + 0.72 * fade) * (1 - 0.24 * u);
      return { x, y, size, opacity: fade };
    }
    return null;
  });
}
function drawArms(n, left, right, hips = 0) {
  for (const [joint, pose] of [[n.armL, armPose(left, -1, hips)], [n.armR, armPose(right, 1, hips)]]) {
    joint.setAttribute("d", pose.outline);
    transform(joint, pose.pose);
  }
}
function drawMoa(n, t, k) {
  const state = movement(t, k);
  const { a, sway, left, right, y, lean, tilt, press, feet, gazeX, gazeY, starX, starY, starAngle, starSize } = state;
  const hair = hairAt(t, k, state), drops = drift(t, k, state, hair.roots);
  const blink = 1 - 0.95 * pulse(t, 2.98, 0.085);
  const expressive = t > 0.16 && t < 2.79;
  const hips = k === 7 ? a : 0;
  drawArms(n, left, right, hips);
  const cue = lightCue(t, k);
  tintBody(n, k, cue.amount);
  glimmer(n.twinkle, 30, 17, cue.beat, 1.65);
  transform(n.body, `translate(0 ${y}) ` + around(22, 43, lean, 1 + 0.5 * press, 1 - press));
  transform(n.head, around(22, 32, tilt));
  const tail = n["moa-tail"].children;
  hair.paths.forEach((d, i) => tail[i].setAttribute("d", d));
  drops.forEach((drop, i) => {
    const light = n["drifting-lights"].children[i];
    light.setAttribute("opacity", drop?.opacity ?? 0);
    if (drop) transform(light, `translate(${drop.x} ${drop.y}) rotate(-28) scale(${drop.size})`);
    else light.removeAttribute("transform");
  });
  transform(n.face, `translate(${gazeX} ${gazeY})`);
  transform(n.footL, around(20, 44, -15 + feet + 4 * sway));
  transform(n.footR, around(28, 44, -22 - feet - 4 * sway));
  glimmer(n["moa-star"], 20.5, 37.5, cue.beat * (k === 6 ? 0.78 : 0.48), 0, `translate(${starX - 20.5} ${starY - 37.5}) ` + around(20.5, 37.5, starAngle, starSize, starSize));
  let mood = expressive && k !== 0 ? gestureActions[k] : "calm";
  if (k === 4 && t > 1.58 && t < 2.32) mood = "peek";
  setPortrait(n, mood, blink);
}

// <stdin>
var sprites = [['<svg class="material-icon fairy-art comet-moa " data-fairy="fairy" data-moa-rig="" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true"> <defs>\n  <radialGradient id="fairy-fairy-1" cx="54%" cy="47%" r="57%">\n   <stop stop-color="#956784"/><stop offset=".44" stop-color="#c37b89" class="moa-warm" style="--moa-base:#c37b89;--moa-gold:#ca704d"/><stop offset=".76" stop-color="#f6a084"/><stop offset=".92" stop-color="#ffc262"/><stop offset="1" stop-color="#fff1ac"/>\n  </radialGradient>\n  <radialGradient id="fairy-fairy-1-glow" cx="45%" cy="87%" r="72%">\n   <stop stop-color="#fff5ad"/><stop offset=".38" stop-color="#ffbb6b"/><stop offset=".72" stop-color="#e99491" stop-opacity=".62"/><stop offset="1" stop-color="#f2799d" stop-opacity="0"/>\n  </radialGradient>\n  <linearGradient id="fairy-fairy-1-jelly" x2=".8" y2="1">\n   <stop stop-color="#fff7c0"/><stop offset=".32" stop-color="#ffb755"/><stop offset=".67" stop-color="#f17375"/><stop offset="1" stop-color="#ffe59a"/>\n  </linearGradient>\n  <linearGradient id="fairy-fairy-1-plume" x2=".2" y2="1">\n   <stop stop-color="#fff492"/><stop offset=".22" stop-color="#ff9760"/><stop offset=".51" stop-color="#c48192"/><stop offset=".77" stop-color="#956784"/><stop offset="1" stop-color="#ff9e69"/>\n  </linearGradient>\n  <radialGradient id="fairy-fairy-1-arm" cx="34%" cy="16%" r="94%">\n   <stop stop-color="#ffefa9"/><stop offset=".29" stop-color="#ffbf60"/>\n   <stop offset=".74" stop-color="#f87a69"/><stop offset="1" stop-color="#ffbb7b"/>\n  </radialGradient>\n </defs>\n <g class="guide-lift"><g class="fairy-pose"><g class="fairy-attitude"><g class="moa-rest">\n <g data-joint="body">\n  <g fill="url(#fairy-fairy-1-jelly)">\n   <g data-joint="footL" transform="rotate(-15 20 44)"><ellipse cx="20" cy="46" rx="2.8" ry="4.1"/></g>\n   <g data-joint="footR" transform="rotate(-22 28 44)"><ellipse cx="28" cy="45" rx="2.7" ry="3.9"/></g>\n   <path data-joint="torso" d="M15 39Q15 33 22 32C31 32 36 44 26 46Q15 48 15 39Z" fill="url(#fairy-fairy-1)"/>\n  </g>\n  <g data-joint="head">\n  <g class="moa-tail"><g class="guide-follow"><g data-joint="moa-tail" fill="url(#fairy-fairy-1-plume)">\n   <path d="M21 14C24 10 34 13 29 8C26 4 32 2 38 4S49 8 50 3C52 13 41 10 39 13S35 22 29 24Z"/>\n   <path d="M28 17C42 21 41 7 50 13Q52 15 51 17C47 12 46 20 41 22Q34 26 30 26Z"/>\n   <path d="M26 13Q37 12 31 7Q34 4 42 7Q34 6 36 10Q37 14 26 16Z" fill="#ffc976" stroke="none"/>\n  </g></g></g>\n  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1)"/>\n  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1-glow)" stroke="#fff3ae" stroke-opacity=".35" stroke-width=".25"/>\n  <path d="M8 20Q14 10 28 12C20 13 22 18 12 19Q17 16 17 15Z" fill="#ffca69" opacity=".65"/>\n  <ellipse cx="14" cy="13.4" rx="4.2" ry="1.2" transform="rotate(-26 14 13.4)" fill="#fff9d5"/>\n  <ellipse class="fairy-sheen" cx="19" cy="12" rx="3.1" ry=".9" fill="#fff" opacity=".26"/>\n  <g fill="#fffac1"><circle cx="8" cy="19" r=".8"/><circle cx="24" cy="14" r=".56"/><circle cx="34" cy="16" r=".5"/><path class="moa-glint" data-joint="twinkle" d="M30 14L30.6 16.4L33 17L30.6 17.5L30 20L29.4 17.5L27 17L29.4 16.4Z"/></g>\n<g data-joint="face">\n   <g transform="translate(20.25 25)"><g class="fairy-eyes" data-joint="fairy-eyes"><g transform="scale(-1 1)"><g fill="#431937" transform="translate(6 0) scale(1 1)"><circle r="3.1"/><circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/></g></g><g transform="scale(1 1)"><g fill="#431937" transform="translate(6 0) scale(1 1)"><circle r="3.1"/><circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/></g></g></g></g>\n   <g data-joint="fairy-base"><path d="M18 28Q20 29 22.5 28C22.5 32 18 32 18 28" fill="#6b203e"/>\n  <path d="M19 30.4Q20 29.4 21.6 30.4Q20 32 19 30.4" fill="#fa7085"/></g><g class="fairy-expression" data-joint="fairy-expression" transform="translate(20.25 25)"><g transform="scale(-1 1)"><circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="0.42"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g></g><g transform="scale(1 1)"><circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="0.42"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g></g></g>\n</g></g>\n  <g class="moa-star" data-joint="moa-star"><path d="M20.5 33L22 36L25 37.5L22 39L20.5 42L19 39L16 37.5L19 36Z" fill="#fffce0" stroke="#ffcc55" stroke-width=".45"/></g>\n <g fill="url(#fairy-fairy-1-arm)" stroke="none">\n  <g class="moa-left"><path data-joint="armL" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(15 38) rotate(34)"/></g><g class="moa-right"><path data-joint="armR" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(26.5 38) rotate(-34)"/></g>\n </g></g></g></g></g></g>\n <g data-joint="drifting-lights" opacity="0">\n  <ellipse rx="1.45" ry="1.05" fill="url(#fairy-fairy-1-jelly)"/>\n  <circle r="1" fill="#fff6ad"/>\n </g></svg>', '<svg class="material-icon fairy-art " data-fairy="keeper" data-companion="lumi" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">\n <defs>\n  <radialGradient id="fairy-keeper-2" cx="54%" cy="43%" r="59%">\n   <stop stop-color="#5551a5"/><stop offset=".43" stop-color="#5551a5"/><stop offset=".79" stop-color="#77ddff" class="lumi-light"/><stop offset="1" stop-color="#efffff"/>\n  </radialGradient>\n  <radialGradient id="fairy-keeper-2-light" cx="45%" cy="76%" r="66%">\n   <stop stop-color="#efffff"/><stop offset=".45" stop-color="#77ddff" class="lumi-light"/><stop offset="1" stop-color="#77ddff" stop-opacity="0"/>\n  </radialGradient>\n  <radialGradient id="fairy-keeper-2-hands" cx="33%" cy="18%" r="90%">\n   <stop stop-color="#f7ffff"/><stop offset=".4" stop-color="#88e5ff"/><stop offset="1" stop-color="#6f82de"/>\n  </radialGradient>\n  <linearGradient id="fairy-keeper-2-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>\n </defs>\n <g class="guide-lift"><g class="fairy-pose"><g data-joint="torso"><g class="fairy-attitude">\n  <g class="lumi-wings" fill="url(#fairy-keeper-2-light)" opacity=".84"><g class="guide-follow"><path data-joint="wingL" d="M16 34C0 37 -3 11 12 23Z"/><path data-joint="wingR" d="M32 26C59 3 55 34 32 34Z"/></g></g>\n  <g fill="url(#fairy-keeper-2)">\n   <g class="guide-foot-left"><ellipse data-joint="footL" cx="20" cy="46" rx="2.7" ry="4"/></g><g class="guide-foot-right"><ellipse data-joint="footR" cx="27" cy="45" rx="2.65" ry="3.8"/></g>\n   <ellipse class="guide-torso" cx="23" cy="40" rx="8" ry="6.6"/>\n  </g>\n  <g class="guide-head"><g data-joint="head">\n  <path d="M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z" fill="url(#fairy-keeper-2)" stroke="#efffff" stroke-width=".25"/>\n  <path d="M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z" fill="url(#fairy-keeper-2-light)"/>\n  <g transform="translate(15 10) rotate(-30)"><ellipse class="fairy-sheen" rx="3.1" ry=".9" fill="#fff" opacity=".26"/></g>\n  <g fill="#fffbd5" opacity=".74"><circle cx="11" cy="15" r=".75"/><circle cx="24" cy="9" r=".5"/>\n  <g class="lumi-star"><path data-joint="lumi-star" d="M37 7L38.5 12L43 13.5L38.5 15L37 20L35.5 15L31 13.5L35.5 12Z"/></g><circle class="lumi-dust" cx="44" cy="7" r=".9"/></g>\n  <g data-joint="face" transform="translate(23 25)">\n   <g class="fairy-base"><g class="fairy-eyes"><g transform="scale(-1 1)"><g fill="#301d4d" transform="translate(5.65 0) scale(1 1)"><ellipse rx="2.08" ry="3.15"/><ellipse cy="1.63" rx="1.28" ry=".83" fill="#7773c9" opacity=".72"/><circle cx="0.52" cy="-1.16" r=".89" fill="#fff"/></g></g><g transform="scale(1 1)"><g fill="#301d4d" transform="translate(5.65 0) scale(1 1)"><ellipse rx="2.08" ry="3.15"/><ellipse cy="1.63" rx="1.28" ry=".83" fill="#7773c9" opacity=".72"/><circle cx="-0.52" cy="-1.16" r=".89" fill="#fff"/></g></g></g>\n    <g class="fairy-joy" display="none"><g transform="scale(-1 1)"><path d="M3.7 .25Q6 -4.2 8.3 .25" stroke="#301d4d" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M3.7 .25Q6 -4.2 8.3 .25" stroke="#301d4d" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="scale(-1 1)"><g fill="#ff87ac" opacity="0.54"><ellipse cx="9.65" cy="3.7" rx="3.05" ry="1.45" opacity=".55"/><ellipse cx="9.65" cy="3.7" rx="2.45" ry="1.05" opacity=".65"/></g></g><g transform="scale(1 1)"><g fill="#ff87ac" opacity="0.54"><ellipse cx="9.65" cy="3.7" rx="3.05" ry="1.45" opacity=".55"/><ellipse cx="9.65" cy="3.7" rx="2.45" ry="1.05" opacity=".65"/></g></g><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g>\n   <g class="fairy-expression"></g>\n   <g data-joint="gestureFace" display="none"><g data-joint="eyes"></g><g data-joint="details"></g><g data-joint="mouth"><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g></g>\n  </g>\n  \n  </g></g>\n  <g data-joint="veil" fill="url(#fairy-keeper-2-light)" opacity="0"><path/><path/></g>\n  <g fill="url(#fairy-keeper-2-hands)"><g class="lumi-left"><path data-joint="armL" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(16.2 38) rotate(32)"/></g><g class="lumi-right"><path data-joint="armR" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(29.8 38) rotate(-32)"/></g></g>\n  <g data-joint="glints" fill="#fff4c1"><circle r="1.3" opacity="0"/><circle r=".92" opacity="0"/></g>\n </g></g></g></g></svg>', '<svg class="material-icon fairy-art " data-fairy="nari" data-companion="nari" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">\n <defs>\n  <radialGradient id="fairy-nari-3" cx="54%" cy="43%" r="59%">\n   <stop stop-color="#693d9f"/><stop offset=".43" stop-color="#693d9f"/><stop offset=".79" stop-color="#e4a6fc"/><stop offset="1" stop-color="#fff2ff"/>\n  </radialGradient>\n  <radialGradient id="fairy-nari-3-light" cx="45%" cy="76%" r="66%">\n   <stop stop-color="#fff2ff"/><stop offset=".45" stop-color="#e4a6fc"/><stop offset="1" stop-color="#e4a6fc" stop-opacity="0"/>\n  </radialGradient>\n  <radialGradient id="fairy-nari-3-hands" cx="33%" cy="18%" r="90%">\n   <stop stop-color="#fff6ff"/><stop offset=".4" stop-color="#f4b9fc"/><stop offset="1" stop-color="#a273dc"/>\n  </radialGradient>\n  <linearGradient id="fairy-nari-3-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>\n </defs>\n <g class="guide-lift"><g class="fairy-pose"><g data-joint="torso"><g class="fairy-attitude">\n  <g data-joint="back"><g class="nari-ring"><g class="guide-follow"><g transform="rotate(-14 28 22)">\n  <path d="M3 22A25 9 0 0 1 53 22" fill="none" stroke="url(#fairy-nari-3-ring)" stroke-width="3.1"/>\n  \n </g></g></g></g>\n  <g fill="url(#fairy-nari-3)">\n   <g class="guide-foot-left"><ellipse data-joint="footL" cx="25" cy="46" rx="2.7" ry="4"/></g><g class="guide-foot-right"><ellipse data-joint="footR" cx="32" cy="45" rx="2.65" ry="3.8"/></g>\n   <ellipse class="guide-torso" cx="28" cy="40" rx="8" ry="6.6"/>\n  </g>\n  <g class="guide-head"><g data-joint="head">\n  <path d="M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z" fill="url(#fairy-nari-3)" stroke="#fff2ff" stroke-width=".25"/>\n  <path d="M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z" fill="url(#fairy-nari-3-light)"/>\n  <g transform="translate(20 10) rotate(-30)"><ellipse class="fairy-sheen" rx="3.1" ry=".9" fill="#fff" opacity=".26"/></g>\n  <g fill="#fffbd5" opacity=".74"><circle cx="16" cy="15" r=".75"/><circle cx="29" cy="9" r=".5"/>\n  <path data-joint="twinkle" d="M35 7L36 10L39 11L36 12L35 15L34 12L31 11L34 10Z"/></g>\n  <g data-joint="face" transform="translate(28 19)">\n   <g class="fairy-base"><g class="fairy-eyes"><g transform="scale(-1 1)"><g fill="#301d4d" transform="translate(6 0) scale(1 1)"><path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/><circle cx="-.25" cy="-.65" r=".97" fill="white"/></g></g><g transform="scale(1 1)"><g fill="#301d4d" transform="translate(6 0) scale(1 1)"><path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/><circle cx="-.25" cy="-.65" r=".97" fill="white"/></g></g></g>\n    <g class="fairy-joy" display="none"><g transform="scale(-1 1)"><path d="M8.6 -2.3L3.8 0 8.6 1.7" stroke="#301d4d" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M8.6 -2.3L3.8 0 8.6 1.7" stroke="#301d4d" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="scale(-1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2" stroke="#f04377" opacity="0.76" stroke-width="1.32" stroke-linecap="round"/></g><g transform="scale(1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2" stroke="#f04377" opacity="0.76" stroke-width="1.32" stroke-linecap="round"/></g><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g>\n   <g class="fairy-expression"></g>\n   <g data-joint="gestureFace" display="none"><g data-joint="eyes"></g><g data-joint="details"></g><g data-joint="mouth"><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g></g>\n  </g>\n  <g class="nari-wink" display="none" transform="translate(28 19)">\n   <g transform="scale(-1 1)"><g fill="#301d4d" transform="translate(6 0) scale(1 1)"><path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/><circle cx="-.25" cy="-.65" r=".97" fill="white"/></g></g><g transform="scale(1 1)"><path d="M8 -2L3.5 0 8.6 1" stroke="#301d4d" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(-1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2M13 4.8l1.4 -2.2" stroke="#f04377" opacity="0.95" stroke-width="1.32" stroke-linecap="round"/></g><g transform="scale(1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2M13 4.8l1.4 -2.2" stroke="#f04377" opacity="0.95" stroke-width="1.32" stroke-linecap="round"/></g><path d="M-2.7 3Q0 6.2 2.7 2.5" stroke="#301d4d" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\n  </g>\n  </g></g>\n  <g data-joint="front"><g class="nari-ring"><g class="guide-follow"><g transform="rotate(-14 28 22)">\n  <path d="M3 22A25 9 0 0 0 53 22" fill="none" stroke="url(#fairy-nari-3-ring)" stroke-width="3.1"/>\n  <circle cx="13" cy="29.2" r="1.5" fill="#ffd881"/><g class="nari-gem"><path data-joint="gem" fill="#fff6c8" d="M43 25L44 28L47 29L44 30L43 33L42 30L39 29L42 28Z"/></g>\n </g></g></g></g>\n  <g fill="url(#fairy-nari-3-hands)"><g class="nari-left"><path data-joint="armL" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(21.2 38) rotate(32)"/></g><g class="nari-right"><path data-joint="armR" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(34.8 38) rotate(-32)"/></g></g>\n  <g data-joint="glints" fill="#fff4c1"><circle r="1.3" opacity="0"/><circle r=".92" opacity="0"/></g>\n </g></g></g></g></svg>'], ['<svg class="material-icon fairy-art comet-moa " data-fairy="fairy" data-moa-rig="" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true"> <defs>\n  <radialGradient id="fairy-fairy-4" cx="54%" cy="47%" r="57%">\n   <stop stop-color="#956784"/><stop offset=".44" stop-color="#c37b89" class="moa-warm" style="--moa-base:#c37b89;--moa-gold:#ca704d"/><stop offset=".76" stop-color="#f6a084"/><stop offset=".92" stop-color="#ffc262"/><stop offset="1" stop-color="#fff1ac"/>\n  </radialGradient>\n  <radialGradient id="fairy-fairy-4-glow" cx="45%" cy="87%" r="72%">\n   <stop stop-color="#fff5ad"/><stop offset=".38" stop-color="#ffbb6b"/><stop offset=".72" stop-color="#e99491" stop-opacity=".62"/><stop offset="1" stop-color="#f2799d" stop-opacity="0"/>\n  </radialGradient>\n  <linearGradient id="fairy-fairy-4-jelly" x2=".8" y2="1">\n   <stop stop-color="#fff7c0"/><stop offset=".32" stop-color="#ffb755"/><stop offset=".67" stop-color="#f17375"/><stop offset="1" stop-color="#ffe59a"/>\n  </linearGradient>\n  <linearGradient id="fairy-fairy-4-plume" x2=".2" y2="1">\n   <stop stop-color="#fff492"/><stop offset=".22" stop-color="#ff9760"/><stop offset=".51" stop-color="#c48192"/><stop offset=".77" stop-color="#956784"/><stop offset="1" stop-color="#ff9e69"/>\n  </linearGradient>\n  <radialGradient id="fairy-fairy-4-arm" cx="34%" cy="16%" r="94%">\n   <stop stop-color="#ffefa9"/><stop offset=".29" stop-color="#ffbf60"/>\n   <stop offset=".74" stop-color="#f87a69"/><stop offset="1" stop-color="#ffbb7b"/>\n  </radialGradient>\n </defs>\n <g class="guide-lift"><g class="fairy-pose"><g class="fairy-attitude"><g class="moa-rest">\n <g data-joint="body">\n  <g fill="url(#fairy-fairy-4-jelly)">\n   <g data-joint="footL" transform="rotate(-15 20 44)"><ellipse cx="20" cy="46" rx="2.8" ry="4.1"/></g>\n   <g data-joint="footR" transform="rotate(-22 28 44)"><ellipse cx="28" cy="45" rx="2.7" ry="3.9"/></g>\n   <path data-joint="torso" d="M15 39Q15 33 22 32C31 32 36 44 26 46Q15 48 15 39Z" fill="url(#fairy-fairy-4)"/>\n  </g>\n  <g data-joint="head">\n  <g class="moa-tail"><g class="guide-follow"><g data-joint="moa-tail" fill="url(#fairy-fairy-4-plume)">\n   <path d="M21 14C24 10 34 13 29 8C26 4 32 2 38 4S49 8 50 3C52 13 41 10 39 13S35 22 29 24Z"/>\n   <path d="M28 17C42 21 41 7 50 13Q52 15 51 17C47 12 46 20 41 22Q34 26 30 26Z"/>\n   <path d="M26 13Q37 12 31 7Q34 4 42 7Q34 6 36 10Q37 14 26 16Z" fill="#ffc976" stroke="none"/>\n  </g></g></g>\n  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-4)"/>\n  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-4-glow)" stroke="#fff3ae" stroke-opacity=".35" stroke-width=".25"/>\n  <path d="M8 20Q14 10 28 12C20 13 22 18 12 19Q17 16 17 15Z" fill="#ffca69" opacity=".65"/>\n  <ellipse cx="14" cy="13.4" rx="4.2" ry="1.2" transform="rotate(-26 14 13.4)" fill="#fff9d5"/>\n  <ellipse class="fairy-sheen" cx="19" cy="12" rx="3.1" ry=".9" fill="#fff" opacity=".26"/>\n  <g fill="#fffac1"><circle cx="8" cy="19" r=".8"/><circle cx="24" cy="14" r=".56"/><circle cx="34" cy="16" r=".5"/><path class="moa-glint" data-joint="twinkle" d="M30 14L30.6 16.4L33 17L30.6 17.5L30 20L29.4 17.5L27 17L29.4 16.4Z"/></g>\n<g data-joint="face">\n   <g transform="translate(20.25 25)"><g class="fairy-eyes" data-joint="fairy-eyes"><g transform="scale(-1 1)"><g fill="#431937" transform="translate(6 0) scale(1 1)"><circle r="3.1"/><circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/></g></g><g transform="scale(1 1)"><g fill="#431937" transform="translate(6 0) scale(1 1)"><circle r="3.1"/><circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/></g></g></g></g>\n   <g data-joint="fairy-base"><path d="M18 28Q20 29 22.5 28C22.5 32 18 32 18 28" fill="#6b203e"/>\n  <path d="M19 30.4Q20 29.4 21.6 30.4Q20 32 19 30.4" fill="#fa7085"/></g><g class="fairy-expression" data-joint="fairy-expression" transform="translate(20.25 25)"><g transform="scale(-1 1)"><circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="0.42"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g></g><g transform="scale(1 1)"><circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="0.42"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g></g></g>\n</g></g>\n  <g class="moa-star" data-joint="moa-star"><path d="M20.5 33L22 36L25 37.5L22 39L20.5 42L19 39L16 37.5L19 36Z" fill="#fffce0" stroke="#ffcc55" stroke-width=".45"/></g>\n <g fill="url(#fairy-fairy-4-arm)" stroke="none">\n  <g class="moa-left"><path data-joint="armL" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(15 38) rotate(34)"/></g><g class="moa-right"><path data-joint="armR" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(26.5 38) rotate(-34)"/></g>\n </g></g></g></g></g></g>\n <g data-joint="drifting-lights" opacity="0">\n  <ellipse rx="1.45" ry="1.05" fill="url(#fairy-fairy-4-jelly)"/>\n  <circle r="1" fill="#fff6ad"/>\n </g></svg>', '<svg class="material-icon fairy-art " data-fairy="keeper" data-companion="lumi" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">\n <defs>\n  <radialGradient id="fairy-keeper-5" cx="54%" cy="43%" r="59%">\n   <stop stop-color="#5551a5"/><stop offset=".43" stop-color="#5551a5"/><stop offset=".79" stop-color="#77ddff" class="lumi-light"/><stop offset="1" stop-color="#efffff"/>\n  </radialGradient>\n  <radialGradient id="fairy-keeper-5-light" cx="45%" cy="76%" r="66%">\n   <stop stop-color="#efffff"/><stop offset=".45" stop-color="#77ddff" class="lumi-light"/><stop offset="1" stop-color="#77ddff" stop-opacity="0"/>\n  </radialGradient>\n  <radialGradient id="fairy-keeper-5-hands" cx="33%" cy="18%" r="90%">\n   <stop stop-color="#f7ffff"/><stop offset=".4" stop-color="#88e5ff"/><stop offset="1" stop-color="#6f82de"/>\n  </radialGradient>\n  <linearGradient id="fairy-keeper-5-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>\n </defs>\n <g class="guide-lift"><g class="fairy-pose"><g data-joint="torso"><g class="fairy-attitude">\n  <g class="lumi-wings" fill="url(#fairy-keeper-5-light)" opacity=".84"><g class="guide-follow"><path data-joint="wingL" d="M16 34C0 37 -3 11 12 23Z"/><path data-joint="wingR" d="M32 26C59 3 55 34 32 34Z"/></g></g>\n  <g fill="url(#fairy-keeper-5)">\n   <g class="guide-foot-left"><ellipse data-joint="footL" cx="20" cy="46" rx="2.7" ry="4"/></g><g class="guide-foot-right"><ellipse data-joint="footR" cx="27" cy="45" rx="2.65" ry="3.8"/></g>\n   <ellipse class="guide-torso" cx="23" cy="40" rx="8" ry="6.6"/>\n  </g>\n  <g class="guide-head"><g data-joint="head">\n  <path d="M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z" fill="url(#fairy-keeper-5)" stroke="#efffff" stroke-width=".25"/>\n  <path d="M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z" fill="url(#fairy-keeper-5-light)"/>\n  <g transform="translate(15 10) rotate(-30)"><ellipse class="fairy-sheen" rx="3.1" ry=".9" fill="#fff" opacity=".26"/></g>\n  <g fill="#fffbd5" opacity=".74"><circle cx="11" cy="15" r=".75"/><circle cx="24" cy="9" r=".5"/>\n  <g class="lumi-star"><path data-joint="lumi-star" d="M37 7L38.5 12L43 13.5L38.5 15L37 20L35.5 15L31 13.5L35.5 12Z"/></g><circle class="lumi-dust" cx="44" cy="7" r=".9"/></g>\n  <g data-joint="face" transform="translate(23 25)">\n   <g class="fairy-base"><g class="fairy-eyes"><g transform="scale(-1 1)"><g fill="#301d4d" transform="translate(5.65 0) scale(1 1)"><ellipse rx="2.08" ry="3.15"/><ellipse cy="1.63" rx="1.28" ry=".83" fill="#7773c9" opacity=".72"/><circle cx="0.52" cy="-1.16" r=".89" fill="#fff"/></g></g><g transform="scale(1 1)"><g fill="#301d4d" transform="translate(5.65 0) scale(1 1)"><ellipse rx="2.08" ry="3.15"/><ellipse cy="1.63" rx="1.28" ry=".83" fill="#7773c9" opacity=".72"/><circle cx="-0.52" cy="-1.16" r=".89" fill="#fff"/></g></g></g>\n    <g class="fairy-joy" display="none"><g transform="scale(-1 1)"><path d="M3.7 .25Q6 -4.2 8.3 .25" stroke="#301d4d" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M3.7 .25Q6 -4.2 8.3 .25" stroke="#301d4d" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="scale(-1 1)"><g fill="#ff87ac" opacity="0.54"><ellipse cx="9.65" cy="3.7" rx="3.05" ry="1.45" opacity=".55"/><ellipse cx="9.65" cy="3.7" rx="2.45" ry="1.05" opacity=".65"/></g></g><g transform="scale(1 1)"><g fill="#ff87ac" opacity="0.54"><ellipse cx="9.65" cy="3.7" rx="3.05" ry="1.45" opacity=".55"/><ellipse cx="9.65" cy="3.7" rx="2.45" ry="1.05" opacity=".65"/></g></g><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g>\n   <g class="fairy-expression"></g>\n   <g data-joint="gestureFace" display="none"><g data-joint="eyes"></g><g data-joint="details"></g><g data-joint="mouth"><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g></g>\n  </g>\n  \n  </g></g>\n  <g data-joint="veil" fill="url(#fairy-keeper-5-light)" opacity="0"><path/><path/></g>\n  <g fill="url(#fairy-keeper-5-hands)"><g class="lumi-left"><path data-joint="armL" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(16.2 38) rotate(32)"/></g><g class="lumi-right"><path data-joint="armR" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(29.8 38) rotate(-32)"/></g></g>\n  <g data-joint="glints" fill="#fff4c1"><circle r="1.3" opacity="0"/><circle r=".92" opacity="0"/></g>\n </g></g></g></g></svg>', '<svg class="material-icon fairy-art " data-fairy="nari" data-companion="nari" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">\n <defs>\n  <radialGradient id="fairy-nari-6" cx="54%" cy="43%" r="59%">\n   <stop stop-color="#693d9f"/><stop offset=".43" stop-color="#693d9f"/><stop offset=".79" stop-color="#e4a6fc"/><stop offset="1" stop-color="#fff2ff"/>\n  </radialGradient>\n  <radialGradient id="fairy-nari-6-light" cx="45%" cy="76%" r="66%">\n   <stop stop-color="#fff2ff"/><stop offset=".45" stop-color="#e4a6fc"/><stop offset="1" stop-color="#e4a6fc" stop-opacity="0"/>\n  </radialGradient>\n  <radialGradient id="fairy-nari-6-hands" cx="33%" cy="18%" r="90%">\n   <stop stop-color="#fff6ff"/><stop offset=".4" stop-color="#f4b9fc"/><stop offset="1" stop-color="#a273dc"/>\n  </radialGradient>\n  <linearGradient id="fairy-nari-6-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>\n </defs>\n <g class="guide-lift"><g class="fairy-pose"><g data-joint="torso"><g class="fairy-attitude">\n  <g data-joint="back"><g class="nari-ring"><g class="guide-follow"><g transform="rotate(-14 28 22)">\n  <path d="M3 22A25 9 0 0 1 53 22" fill="none" stroke="url(#fairy-nari-6-ring)" stroke-width="3.1"/>\n  \n </g></g></g></g>\n  <g fill="url(#fairy-nari-6)">\n   <g class="guide-foot-left"><ellipse data-joint="footL" cx="25" cy="46" rx="2.7" ry="4"/></g><g class="guide-foot-right"><ellipse data-joint="footR" cx="32" cy="45" rx="2.65" ry="3.8"/></g>\n   <ellipse class="guide-torso" cx="28" cy="40" rx="8" ry="6.6"/>\n  </g>\n  <g class="guide-head"><g data-joint="head">\n  <path d="M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z" fill="url(#fairy-nari-6)" stroke="#fff2ff" stroke-width=".25"/>\n  <path d="M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z" fill="url(#fairy-nari-6-light)"/>\n  <g transform="translate(20 10) rotate(-30)"><ellipse class="fairy-sheen" rx="3.1" ry=".9" fill="#fff" opacity=".26"/></g>\n  <g fill="#fffbd5" opacity=".74"><circle cx="16" cy="15" r=".75"/><circle cx="29" cy="9" r=".5"/>\n  <path data-joint="twinkle" d="M35 7L36 10L39 11L36 12L35 15L34 12L31 11L34 10Z"/></g>\n  <g data-joint="face" transform="translate(28 19)">\n   <g class="fairy-base"><g class="fairy-eyes"><g transform="scale(-1 1)"><g fill="#301d4d" transform="translate(6 0) scale(1 1)"><path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/><circle cx="-.25" cy="-.65" r=".97" fill="white"/></g></g><g transform="scale(1 1)"><g fill="#301d4d" transform="translate(6 0) scale(1 1)"><path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/><circle cx="-.25" cy="-.65" r=".97" fill="white"/></g></g></g>\n    <g class="fairy-joy" display="none"><g transform="scale(-1 1)"><path d="M8.6 -2.3L3.8 0 8.6 1.7" stroke="#301d4d" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(1 1)"><path d="M8.6 -2.3L3.8 0 8.6 1.7" stroke="#301d4d" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="scale(-1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2" stroke="#f04377" opacity="0.76" stroke-width="1.32" stroke-linecap="round"/></g><g transform="scale(1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2" stroke="#f04377" opacity="0.76" stroke-width="1.32" stroke-linecap="round"/></g><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g>\n   <g class="fairy-expression"></g>\n   <g data-joint="gestureFace" display="none"><g data-joint="eyes"></g><g data-joint="details"></g><g data-joint="mouth"><path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/><path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g></g>\n  </g>\n  <g class="nari-wink" display="none" transform="translate(28 19)">\n   <g transform="scale(-1 1)"><g fill="#301d4d" transform="translate(6 0) scale(1 1)"><path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/><circle cx="-.25" cy="-.65" r=".97" fill="white"/></g></g><g transform="scale(1 1)"><path d="M8 -2L3.5 0 8.6 1" stroke="#301d4d" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="scale(-1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2M13 4.8l1.4 -2.2" stroke="#f04377" opacity="0.95" stroke-width="1.32" stroke-linecap="round"/></g><g transform="scale(1 1)"><path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2M13 4.8l1.4 -2.2" stroke="#f04377" opacity="0.95" stroke-width="1.32" stroke-linecap="round"/></g><path d="M-2.7 3Q0 6.2 2.7 2.5" stroke="#301d4d" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\n  </g>\n  </g></g>\n  <g data-joint="front"><g class="nari-ring"><g class="guide-follow"><g transform="rotate(-14 28 22)">\n  <path d="M3 22A25 9 0 0 0 53 22" fill="none" stroke="url(#fairy-nari-6-ring)" stroke-width="3.1"/>\n  <circle cx="13" cy="29.2" r="1.5" fill="#ffd881"/><g class="nari-gem"><path data-joint="gem" fill="#fff6c8" d="M43 25L44 28L47 29L44 30L43 33L42 30L39 29L42 28Z"/></g>\n </g></g></g></g>\n  <g fill="url(#fairy-nari-6-hands)"><g class="nari-left"><path data-joint="armL" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(21.2 38) rotate(32)"/></g><g class="nari-right"><path data-joint="armR" d="M-2.92 0\n  C-2.92 -5.06 2.92 -5.06 2.92 0\n  C2.92 0.6200000000000001 2.66 1.054 2.66 1.55\n  C2.66 5.114400000000001 -2.66 5.114400000000001 -2.66 1.55\n  C-2.66 1.054 -2.92 0.6200000000000001 -2.92 0Z" transform="translate(34.8 38) rotate(-32)"/></g></g>\n  <g data-joint="glints" fill="#fff4c1"><circle r="1.3" opacity="0"/><circle r=".92" opacity="0"/></g>\n </g></g></g></g></svg>']];
export {
  drawCompanion,
  drawMoa,
  sprites
};
