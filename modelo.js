// All coordinates are in the 126 × 280 wardrobe viewBox, with x=50 at the spine.
// Each photograph is registered by its eye midpoint and crown, not its crop edge.
const mannequin = {
  eyes: [50, 50],
  shoulder: [74, 101],
  elbow: [81, 132],
  wrist: [86, 158],
  waist: 130,
  collar: 88,
  hip: 146,
  knee: 192,
  heads: [
    // pixel dimensions, eye midpoint, crown, chin
    [318, 352, 167, 199, 15, 342],
    [304, 372, 161, 174, 8, 336],
    [364, 356, 186, 179, 10, 346],
    [302, 358, 150, 178, 9, 347],
    [330, 360, 188, 183, 24, 336],
    [320, 350, 162, 165, 0, 316],
    [254, 352, 132, 198, 24, 338],
    [364, 354, 187, 165, 10, 320],
    [294, 364, 151, 183, 10, 348],
    [348, 362, 184, 174, 7, 327],
    [272, 370, 136, 229, 55, 360],
    [384, 362, 204, 186, 10, 334],
  ],
  lengths: [
    [9, 5, 82, 146],
    [4, 5, 92, 144],
    [0, 5, 100, 146],
  ],
  clips: [
    [29, 18, 26, 20, -25],
    [28, 28, 21, 17, -26],
    [72, 26, 21, 16, 24],
    [72, 16, 25, 20, 21],
    [27, 26, 21, 17, -18],
    [71, 22, 21, 17, 26],
  ],
};
moods.push(
  "Serena",
  "Gargalhada",
  "Empolgada",
  "Espanto",
  "Pensativa",
  "Travessa",
  "Bochechas cheias",
  "Beijinho",
  "Maravilhada",
  "Sorriso tímido",
);
styles[6].push(
  "Longo liso",
  "Ondas longas",
  "Cachos longos",
  "Tranças baixas",
  "Coque natural",
  "Cachos presos",
);
styles[11].push(
  "Laço de cetim",
  "Borboleta rosa",
  "Flor de pérolas",
  "Laço de poás",
  "Estrela dourada",
  "Rosa de tecido",
);
styles[0].push(
  "Margaridas azuis",
  "Malha lilás",
  "Camisa jeans",
  "Cetim rosa",
  "Vestido lavanda",
  "Veludo e ouro",
  "Linho bordado",
  "Vestido xadrez",
);
function isDress(t) {
  return [3, 5, 7, 8, 14, 15, 16, 17].includes(t);
}
function sprite(file, x, y, w, h) {
  return (
    '<image class="photoLayer" href="' +
    asset("modelo/" + file + ".webp") +
    '" x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" preserveAspectRatio="none"/>'
  );
}
function alignedFace(i) {
  const [w, h, x, y, crown, chin] = mannequin.heads[i];
  const [cx, cy] = mannequin.eyes;
  const scale = 39 / (chin - y);
  return sprite(
    "rosto" + i,
    cx - x * scale,
    cy - y * scale,
    w * scale,
    h * scale,
  );
}
function realHead(model, id, base) {
  const l = model.look;
  if (!(model.avatar || state.avatar).original) return base;
  const hair = l[6] || 0,
    emotion = l[10] || 0;
  const style = [1, 10, 11][hair - 15];
  if (style === undefined && emotion < 10) return base;
  const face = emotion >= 10 ? alignedFace(emotion - 10) : base;
  const outside = style === undefined ? base : alignedFace(style);
  // Feather only the inner portrait so the selected hairstyle remains independent.
  const mask = id + "blend";
  const eyes =
    (model.blink ?? state.blink) && emotion >= 10 ? portraitPatch("lids") : "";
  return (
    '<defs><radialGradient id="' +
    mask +
    'Shade"><stop offset=".76" stop-color="white"/><stop offset="1" stop-color="black"/></radialGradient><mask id="' +
    mask +
    '"><ellipse stroke="none" cx="50" cy="61" rx="26" ry="28" fill="url(#' +
    mask +
    'Shade)"/></mask></defs>' +
    outside +
    '<g mask="url(#' +
    mask +
    ')">' +
    face +
    "</g>" +
    eyes
  );
}
function longHair(hair, dye, id) {
  const layer = sprite("fio" + (hair - 12), ...mannequin.lengths[hair - 12]);
  if (!dye) return layer;
  const matrix = [1, 3, 5]
    .map((j) => parseInt(dyes[dye].slice(j, j + 2), 16) / 255)
    .map((n) => [0.9 * n, 1.1 * n, 0.36 * n, 0, 0.06 * n].join(" "))
    .join(" ");
  return (
    '<defs><filter color-interpolation-filters="sRGB" id="' +
    id +
    'fiber"><feColorMatrix values="' +
    matrix +
    ' 0 0 0 1 0"/></filter></defs><g filter="url(#' +
    id +
    'fiber)">' +
    layer +
    "</g>"
  );
}
function realClip(k, hat, hair) {
  const [cx, cy, w, h, angle] = mannequin.clips[k - 12];
  const y = hat ? 34 : cy + ([15, 17].includes(hair) ? 10 : 2),
    x = hat ? (cx < 50 ? 21 : 79) : 50 + (cx - 50) * 0.86;
  return (
    '<g transform="translate(' +
    x +
    " " +
    y +
    ") rotate(" +
    angle +
    ')">' +
    sprite("fio" + (k - 9), -w / 2, -h / 2, w, h) +
    "</g>"
  );
}
// Inner seam of each photographic collar, in mannequin coordinates.
const necklines = [
  "M38.6 89.7 C40 100 60 100 61.4 89.7",
  "M39.1 89 C40 99.6 60 99.6 60.9 89",
  "M41 87 Q42 92 50 98.4 Q58 92 59 87",
  "M38 90.5 C41 99.3 59 99.3 62 90.5",
  "M38.5 88.3 C41 98 59 98 61.5 88.3",
  "M37.6 88 C40 97.7 60 97.7 62.4 88",
  "M37.8 88 C40 98 60 98 62.2 88",
  "M39.6 87.5 C41 98.2 59 98.2 60.4 87.5",
];
function couture(t, id, ink, material, print) {
  const seam = necklines[t - 10];
  const cloth = garmentLayers(t, id, ink, material, print);
  return `<defs><clipPath id="${id}collar"><path d="${seam} L70 79H100V205H0V79H30Z"/></clipPath></defs><g clip-path="url(#${id}collar)">${cloth}</g>`;
}
function garmentLayers(t, id, ink, material, print) {
  const dress = isDress(t);
  const rect = [
    t === 17 ? 11 : dress ? 7 : 13,
    mannequin.collar - 3,
    t === 17 ? 78 : dress ? 86 : 74,
    dress ? 114 : 65,
  ];
  const cloth = sprite("roupa" + (t - 10), ...rect);
  const mask = id + "tailor";
  let base = cloth;
  if (ink) {
    const channels = [1, 3, 5]
      .map((j, i) => {
        const v = parseInt(ink.slice(j, j + 2), 16) / 255;
        return `<feFunc${"RGB"[i]} type="table" tableValues="${v * 0.38} ${v * 0.76} ${v} ${v * 0.82 + 0.18} ${v * 0.56 + 0.44}"/>`;
      })
      .join("");
    base = `<defs><filter id="${mask}Hue" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer>${channels}</feComponentTransfer></filter></defs><g filter="url(#${mask}Hue)">${cloth}</g>`;
  }
  if (!material?.kind && print === 3) return base;
  const pattern = material?.kind ? "weft0" : "motif";
  const decal =
    !material?.kind && print === 1
      ? p(heartShape, "#ff6689")
      : `<rect x="${rect[0]}" y="${rect[1]}" width="${rect[2]}" height="${rect[3]}" fill="url(#${id + pattern})"/>`;
  return `<defs><mask style="mask-type:alpha" id="${mask}">${cloth}</mask></defs>${base}<g stroke="none" opacity="${ink ? 0.45 : 0.78}" mask="url(#${mask})">${decal}</g>`;
}
// Fine, tileable grain; no highlights are painted over the face.
function surfaceDetail() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 96;
  const pen = tile.getContext("2d"),
    data = pen.createImageData(96, 96);
  let seed = 12;
  for (let i = 0; i < data.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const v = seed % 256;
    data.data.set([v, v * 0.81, v * 0.71, 20], i);
  }
  pen.putImageData(data, 0, 0);
  $("paints").insertAdjacentHTML(
    "beforeend",
    '<pattern id="fineSkin" patternUnits="userSpaceOnUse" width="16" height="16"><image href="' +
      tile.toDataURL() +
      '" width="16" height="16"/></pattern>',
  );
}
surfaceDetail();
function skinPiece(d, c) {
  return p(d, c) + '<g stroke="none">' + p(d, "url(#fineSkin)") + "</g>";
}
// Continuous shoulder-to-fingers silhouette. All joints share one fill.
function waveArm(skin, sleeve) {
  return (
    '<g class="upperWave">' +
    skinPiece("M0 0Z", skin) +
    (sleeve ? '<g class="movingSleeve">' + sleeve("M0 0Z") + "</g>" : "") +
    "</g>"
  );
}
function animateArm(rig) {
  const group = rig.querySelector(".upperWave");
  if (!group) return;
  cancelAnimationFrame(rig.waveFrame);
  const start = performance.now();
  function frame(now) {
    if (!rig.isConnected || !rig.classList.contains("greeting")) return;
    const t = Math.min(1, (now - start) / 2350);
    const u = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, t * 4, (1 - t) * 4));
    const e = 80 + 13 * u,
      h = 135 - 7 * u;
    const a = 0.31 + 2.3 * u;
    const sin = Math.sin(a),
      cos = Math.cos(a);
    const x = e + 25 * sin,
      y = h + 25 * cos;
    const swing = a + 0.32 * u * Math.sin(6 * Math.PI * t);
    const point = (dx, dy, angle = swing) =>
      [
        x + dx * Math.cos(angle) + dy * Math.sin(angle),
        y - dx * Math.sin(angle) + dy * Math.cos(angle),
      ].join(" ");
    const inner = [e + 6 - 8 * u, h - 2 - 7 * u].join(" ");
    const upper = "M63 92Q76 88 80 102L" + inner;
    const cuff =
      " Q" +
      (e + 6 * cos + 13 * sin) +
      " " +
      (h + 12 * cos - 6 * sin) +
      " " +
      point(4, 0, a);
    const thumb = point(-4, 0, a);
    const hand =
      " Q" +
      point(6, 4) +
      " " +
      point(6, 9) +
      " Q" +
      point(5 + 3 * u, 17) +
      " " +
      point(3 + 2 * u, 15) +
      " L" +
      point(3, 10) +
      " L" +
      point(3 + u, 17) +
      " Q" +
      point(2, 20) +
      " " +
      point(1, 17) +
      " L" +
      point(0, 10) +
      " L" +
      point(0, 18) +
      " Q" +
      point(-2, 21) +
      " " +
      point(-2, 17) +
      " L" +
      point(-2, 10) +
      " L" +
      point(-3 - u, 16) +
      " Q" +
      point(-6 - u, 19) +
      " " +
      point(-5, 14) +
      " L" +
      point(-5, 7) +
      " Q" +
      point(-9 - u, 12) +
      " " +
      point(-8 - u, 8) +
      " L" +
      thumb;
    const lower =
      " Q" +
      (e - 6 * cos + 12 * sin) +
      " " +
      (h + 12 * cos + 6 * sin) +
      " " +
      (e - 6 * cos) +
      " " +
      (h + 6 * sin) +
      " Q" +
      (e - 2) +
      " " +
      (h + 9 * u) +
      " " +
      (e - 6) +
      " " +
      (h + 2) +
      " L65 110Z";
    const outline = upper + cuff + hand + lower;
    group
      .querySelectorAll("path")
      .forEach((path) =>
        path.setAttribute(
          "d",
          path.closest(".movingSleeve")
            ? upper + cuff + " L" + thumb + lower
            : outline,
        ),
      );
    if (t < 1) rig.waveFrame = requestAnimationFrame(frame);
    else rig.classList.remove("greeting");
  }
  frame(start);
}
function sayBye() {
  const host = document.querySelector(
    ".doll,.traveller,[data-hero],.welcomeDoll",
  );
  if (!host) return;
  const rig = host.querySelector(".livingModel");
  if (!rig) {
    if (tab === 3 && zoomed) {
      zoomed = false;
      draw();
      requestAnimationFrame(sayBye);
    }
    return;
  }
  clearTimeout(reactionTimer);
  rig.classList.remove("greeting");
  void host.getBoundingClientRect();
  rig.classList.add("greeting");
  animateArm(rig);
  host.querySelector(".byeNote")?.remove();
  const note = document.createElement("span");
  note.className = "byeNote";
  note.textContent = "Tchau!";
  host.append(note);
  clearTimeout(host.byeEnd);
  host.byeEnd = setTimeout(() => {
    note.remove();
    rig.classList.remove("greeting");
  }, 2500);
  if (!muted && window.speechSynthesis && window.SpeechSynthesisUtterance) {
    const voice = speechSynthesis
      .getVoices()
      .find((v) => v.localService && /^pt[-_]BR/i.test(v.lang));
    if (voice) {
      const msg = new SpeechSynthesisUtterance("Tchau!");
      msg.lang = "pt-BR";
      msg.voice = voice;
      msg.pitch = 1.12;
      speechSynthesis.cancel();
      speechSynthesis.speak(msg);
      return;
    }
  }
  pop(660);
}
