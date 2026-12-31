let rainFrame = 0;
function stopRain() {
  cancelAnimationFrame(rainFrame);
  rainFrame = 0;
}
function startRain(scene, outdoor) {
  const target = outdoor ? scene : $("window");
  if (target.hidden) return;
  const view = room().view ?? (outdoor ? 4 : 0);
  if (view)
    target.style.background =
      (outdoor
        ? ""
        : "linear-gradient(90deg, transparent 48%,ivory 48% 52%,transparent 52%),") +
      landscape(view, exterior.night, true);
  const canvas = document.createElement("canvas");
  canvas.className = "showers";
  target.append(canvas);
  scene.classList.add("storm");
  const ctx = canvas.getContext("2d"),
    ratio = Math.min(devicePixelRatio, 1.6),
    low = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0,
    height = 0,
    prev = 0;
  const drops = [],
    splashes = [],
    glass = [];
  function reset(d, initial = false) {
    d.z = Math.random() ** 1.6;
    d.x = Math.random() * 1.24;
    d.y = initial ? Math.random() : -0.06;
    d.speed = 0.97 + d.z * 1.42;
    d.stop = outdoor ? 0.67 + 0.33 * d.z : 1.12;
    return d;
  }
  function paint(now) {
    if (!canvas.isConnected) return;
    const W = canvas.clientWidth,
      H = canvas.clientHeight;
    if (!W || !H) return;
    if (W !== width || H !== height) {
      width = W;
      height = H;
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drops.length = glass.length = 0;
      for (let i = 0; i < Math.min(440, 75 + (W * H) / 1450); i++)
        drops.push(reset({}, true));
      if (!outdoor)
        for (let i = 0; i < 42; i++)
          glass.push({
            x: Math.random(),
            y: Math.random(),
            r: 0.7 + Math.random() * 1.9,
            s: Math.random() ** 4 * 0.11,
          });
    }
    const dt = Math.min(0.047, (now - prev) / 1000);
    prev = now;
    ctx.clearRect(0, 0, W, H);
    const gust =
      0.14 + 0.053 * Math.sin(now * 0.0013) + 0.016 * Math.sin(now * 0.0041);
    ctx.lineCap = "round";
    for (const d of drops) {
      const distance = d.speed * dt;
      d.y += distance;
      d.x -= (distance * gust * H) / W;
      if (d.y > d.stop) {
        if (outdoor && d.x < 1 && d.x > 0 && Math.random() < 0.4)
          splashes.push({ x: d.x * W, y: d.stop * H, t: 0 });
        reset(d);
      }
      const len = (0.012 + 0.044 * d.z) * H;
      ctx.strokeStyle = "rgba(220,241,255," + (0.22 + 0.47 * d.z) + ")";
      ctx.lineWidth = 0.46 + d.z * 0.94;
      ctx.beginPath();
      ctx.moveTo(d.x * W, d.y * H);
      ctx.lineTo(d.x * W + gust * len, d.y * H - len);
      ctx.stroke();
    }
    for (let j = splashes.length - 1; j >= 0; j--) {
      const s = splashes[j];
      s.t += dt * 3.7;
      if (s.t >= 1) {
        splashes.splice(j, 1);
        continue;
      }
      const r = s.t * 11;
      ctx.strokeStyle = "rgba(218,246,255," + 0.65 * (1 - s.t) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, 1 + r, 0.5 + r * 0.23, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (s.t < 0.48) {
        ctx.beginPath();
        ctx.moveTo(s.x - r, s.y - r);
        ctx.lineTo(s.x, s.y);
        ctx.lineTo(s.x + r, s.y - r);
        ctx.stroke();
      }
    }
    for (const d of glass) {
      d.y += d.s * dt * (1 + Math.sin(now / 700 + d.x * 13));
      if (d.y > 1.03) {
        d.x = Math.random();
        d.y = -0.02;
      }
      ctx.fillStyle = "#d9f4ff5c";
      ctx.strokeStyle = "#32608788";
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.ellipse(d.x * W, d.y * H, d.r, d.r * 1.38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffffdf";
      ctx.beginPath();
      ctx.arc(d.x * W - 0.35 * d.r, d.y * H - 0.52 * d.r, d.r * 0.4, 0, 7);
      ctx.fill();
    }
    if (!low) rainFrame = requestAnimationFrame(paint);
  }
  rainFrame = requestAnimationFrame(paint);
}
function showStar(amount) {
  $("starNote")?.remove();
  const note = document.createElement("output");
  note.id = "starNote";
  note.textContent = "⭐ " + amount + " de " + tasks.length + " tarefas";
  document.body.append(note);
  setTimeout(() => note.remove(), 2000);
}
function petHop(el) {
  if (!el) return;
  pop(730);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate(
    [{ translate: "0 0" }, { translate: "0 -16px" }, { translate: "0 0" }],
    { duration: 510, easing: "ease-in-out" },
  );
}
function playAction(n) {
  if (n.startsWith("Piscina")) return "Mergulhar";
  return {
    "Pula-pula": "Pular",
    Escorregador: "Escorregar",
    "Balanço de jardim": "Balançar",
    Gangorra: "Brincar",
    Boia: "Flutuar",
  }[n];
}
function bounce(el = document.querySelector(".chosen")) {
  const o = room().stuff[sel],
    doll = document.querySelector("[data-hero]");
  if (!el || !doll || !o) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    sfx(3);
    return;
  }
  const a = el.getBoundingClientRect(),
    b = doll.getBoundingClientRect();
  const x = a.x + a.width / 2 - b.x - b.width / 2,
    y = a.bottom - b.bottom;
  const pool = o.n.startsWith("Piscina") || o.n === "Boia";
  const frames = [{ translate: "0 0", offset: 0 }];
  const at = (dx, dy, offset, rotation = 0, clip = 0) =>
    frames.push({
      translate: x + dx * a.width + "px " + (y + dy * a.height) + "px",
      rotate: rotation + "deg",
      clipPath: "inset(0 0 " + clip + "% 0)",
      offset,
    });
  if (pool) {
    at(-0.25, -0.26, 0.18);
    at(-0.08, -0.48, 0.29, 8);
    at(0, 0.25, 0.42, 0, 43);
    at(0.06, 0.15, 0.57, -3, 36);
    at(0.08, 0.22, 0.65, 2, 43);
    at(0.16, -0.35, 0.79);
  } else if (o.n === "Escorregador") {
    at(-0.29, -0.79, 0.31);
    at(-0.15, -0.77, 0.39, -12);
    at(0.1, -0.39, 0.53, -10);
    at(0.32, -0.11, 0.64);
    at(0.42, 0, 0.71);
  } else if (o.n === "Balanço de jardim" || o.n === "Gangorra") {
    for (let i = 0; i < 5; i++)
      at(i % 2 ? 0.13 : -0.13, -0.25, 0.18 + i * 0.16, i % 2 ? 6 : -6);
  } else {
    for (let j = 0; j <= 16; j++) {
      let t = (j % 8) / 8;
      at(0, -0.28 - 1.65 * t * (1 - t), 0.18 + j * 0.04);
    }
  }
  frames.push({ translate: "0 0", offset: 1 });
  doll.getAnimations().forEach((a) => a.cancel());
  doll.style.zIndex = 9;
  const anim = doll.animate(frames, { duration: 2400, easing: "linear" });
  anim.onfinish = () => (doll.style.zIndex = 3);
  sfx(pool ? 2 : 3);
}
