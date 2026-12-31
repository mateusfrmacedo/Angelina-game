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
function couture(t, id, ink, material, print) {
  const dress = isDress(t);
  const rect = [
    dress ? 7 : 13,
    mannequin.collar - 3,
    dress ? 86 : 74,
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
function waveArm(skin, sleeve) {
  const arm = sleeve
    ? sleeve("M65 93Q78 86 82 104L89 130Q89 142 74 137L65 110Z")
    : skinPiece(
        "M66 95Q77 87 81 104L87 129Q88 138 80 138Q75 137 74 130L65 109Z",
        skin,
      );
  const forearm = sleeve
    ? sleeve("M73 134Q73 122 88 128L94 158L80 161Z")
    : skinPiece(
        "M75 132Q76 125 83 126Q87 127 88 136L91 158Q87 162 82 159L76 141Z",
        skin,
      );
  const palm = skinPiece(
    "M82 157Q87 155 91 158L94 164L97 167Q98 170 95 169L92 167L94 175Q94 178 92 177L89 170L90 179Q89 181 87 179L86 171L86 179Q84 181 83 178L83 170L81 175Q79 177 79 174L80 165Z",
    skin,
  );
  return (
    '<g class="upperWave" stroke-opacity=".23" style="transform-origin:' +
    mannequin.shoulder.join("px ") +
    'px">' +
    arm +
    '<g class="lowerWave" style="transform-origin:' +
    mannequin.elbow.join("px ") +
    'px">' +
    forearm +
    '<g class="handWave" style="transform-origin:' +
    mannequin.wrist.join("px ") +
    'px">' +
    palm +
    line("M83 162q3 2 6 0", "#99544466", 0.6) +
    "</g></g></g>"
  );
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
