styles[0].push("Camisa", "Vestido longo", "Jardineira de festa", "Polo");
styles[2].push("Wayfarer");
moods.splice(
  0,
  moods.length,
  "Automática",
  "Sorriso",
  "Inclinada",
  "Curiosa",
  "Encantada",
  "Radiante",
  "Surpresa",
  "Alegre",
  "Cantando",
  "Piscando",
);
const bodyNames = ["Criança", "Bebê", "Mulher adulta", "Homem adulto"];
const threadNames = [
  "Sem textura",
  "Linho",
  "Jeans",
  "Glitter",
  "Xadrez",
  "Cetim",
  "Couro",
  "Foto",
];
const complexions = ["#ffd5b0", "#eeb087", "#bf7958", "#854830", "#603626"];
state.textiles ??= [];
state.people ??= [];
state.photos ??= {};
state.avatar ??= { original: true, body: 0, skin: 1 };
const profileFields = [
  "noBows",
  "blink",
  "name",
  "avatar",
  "textiles",
  "looks",
  "look",
  "ink",
  "print",
];
function activeProfile() {
  return Object.fromEntries(profileFields.map((k) => [k, state[k]]));
}
function profiles() {
  const active = state.started
    ? "<h3>" +
      esc(state.name) +
      "</h3>" +
      btn("Editar avatar", "editAvatar(false)") +
      btn("Guarda-roupa", "openCloset()", true)
    : "";
  modal(
    "<h2>Meus avatares</h2>" +
      active +
      "<div>" +
      state.people
        .map((a, i) => btn(esc(a.name), "switchProfile(" + i + ")"))
        .join("") +
      "</div>" +
      btn("＋ Criar novo avatar", "editAvatar(true)", true) +
      (!state.started ? btn("Jogar com Angelina", "intro()") : "") +
      "<p>A casa e os pontos são compartilhados. Cada avatar tem seu próprio guarda-roupa.</p>",
  );
}
function openCloset() {
  book.close();
  state.destination = null;
  state.playing = false;
  sel = -1;
  tab = 3;
  choosePart(0);
}
function switchProfile(i) {
  const next = state.people.splice(i, 1)[0];
  if (state.started) state.people.push(activeProfile());
  Object.assign(state, next);
  openCloset();
}
let draft = null;
function editAvatar(fresh) {
  draft = fresh
    ? {
        name: "",
        avatar: { body: 0, skin: 1 },
        textiles: [],
        looks: [],
        look: [1, 0, 0, 0, 0, 0, 0, 0],
        ink: [],
        print: 3,
      }
    : JSON.parse(JSON.stringify(activeProfile()));
  draft.fresh = fresh;
  drawDesigner();
}
function drawDesigner() {
  const a = draft.avatar;
  const previous = book.querySelector(".designer .fitList")?.scrollTop || 0;
  modal(
    '<section class="designer"><div class="fitSide"><h2>' +
      (draft.fresh ? "Novo avatar" : "Meu avatar") +
      '</h2><div class="fitPreview">' +
      styled(draft, undefined, "draft") +
      "</div>" +
      btn("Salvar avatar", "storeAvatar()", true) +
      '</div><div class="fitList"><label>Nome<input id="personName" placeholder="Digite seu nome" maxlength="18" oninput="draft.name=this.value"></label><div id="profileHint" role="status"></div><h3>Corpo</h3>' +
      bodyNames
        .map((n, i) => btn(n, "selectBody(" + i + ")", a.body === i))
        .join("") +
      "<h3>Tom de pele</h3>" +
      complexions
        .map(
          (c, i) =>
            '<button aria-label="Tom ' +
            (i + 1) +
            '" onclick="draft.avatar.skin=' +
            i +
            ';drawDesigner()"><div style="width:32px;height:32px;border-radius:50%;background:' +
            c +
            (a.skin === i ? ";outline:3px solid #8744b2" : "") +
            '"></div></button>',
        )
        .join("") +
      "<h3>Rosto</h3>" +
      photoInputs("head") +
      btn(
        "Desenho",
        "draft.avatar.photo=null;draft.avatar.original=false;drawDesigner()",
      ) +
      btn(
        "Angelina",
        "draft.avatar={original:true,body:0,skin:1};drawDesigner()",
      ) +
      "<p>A foto fica neste navegador. Use somente fotos com permissão.</p></div></section>",
  );
  $("personName").value = draft.name;
  book.querySelector(".designer .fitList").scrollTop = previous;
}
function selectBody(i) {
  draft.avatar.body = i;
  if (i !== 0) draft.avatar.original = false;
  if (draft.fresh) {
    draft.look[0] = [1, 4, 7, 6][i];
    draft.look[1] = i === 3 ? 1 : 0;
  }
  drawDesigner();
}
function storeAvatar() {
  if (!draft.name.trim()) {
    $("profileHint").textContent = "Escolha um nome.";
    $("personName").focus();
    return;
  }
  draft.name = draft.name.trim();
  if (draft.fresh) {
    if (state.started) state.people.push(activeProfile());
    else if (!draft.avatar.original)
      state.people.push({ ...activeProfile(), name: "Angelina" });
  }
  if (draft.avatar.photo && draft.newPhoto)
    state.photos[draft.avatar.photo] = draft.newPhoto;
  for (const k of profileFields) state[k] = draft[k];
  state.started = true;
  discardOldPhotos();
  draft = null;
  openCloset();
}
function removeHeadGear() {
  for (const k of [2, 5, 7, 11]) {
    state.look[k] = 0;
    state.ink[k] = null;
  }
  state.noBows = true;
  pop();
  draw();
}
function wayfarer(c, id) {
  const lens =
    "M26 44Q35 42 46 44Q49 44 48 48L46 55Q45 59 40 59H34Q29 59 28 55L26 47Z";
  const half =
    line("M27 46L19 48", c, 2.1) +
    '<g stroke="' +
    c +
    '" stroke-width="2.2">' +
    p(lens, "url(#" + id + "smoke)") +
    "</g>" +
    line("M25 44.6Q36 42 49 45", c, 3) +
    line("M27 43.8Q37 42 47 44", "#fff8", 0.45) +
    line("M30 51L35 46M33 51L36 48", "#fffa", 0.75) +
    e(27.3, 44.8, 1.15, 0.52, "#ffdfa6");
  return (
    '<defs><linearGradient id="' +
    id +
    'smoke" x2=".2" y2="1"><stop stop-color="#0e1a2b"/><stop offset="1" stop-color="#274347" stop-opacity=".8"/></linearGradient></defs><g transform="rotate(-4.3 50 50)" stroke="none">' +
    both(half) +
    line("M47 46Q50 44 53 46", c, 2.9) +
    "</g>"
  );
}
function textileMenu(k = part === 1 ? 1 : part === 3 ? 3 : 0, world = false) {
  const current = state.textiles[k] || {};
  modal(
    '<h2>Textura</h2><div class="targetRow">' +
      [0, 1, 3]
        .map((n, i) =>
          btn(
            ["Blusa ou vestido", "Parte de baixo", "Calçados"][i],
            "textileMenu(" + n + "," + world + ")",
            k === n,
          ),
        )
        .join("") +
      '</div><div class="fabricGrid">' +
      threadNames
        .map((name, i) =>
          i === 7 && !current.photo
            ? ""
            : btn(
                '<span class="sample mat' + i + '"></span>' + name,
                "useFabric(" + k + "," + i + "," + world + ")",
                (current.kind || 0) === i,
              ),
        )
        .join("") +
      "</div>" +
      photoInputs("fabric", k, world) +
      "<p>Use uma foto para estampar a peça. A imagem fica neste aparelho.</p>" +
      btn(
        "Voltar",
        world ? "fitting(" + (k === 1 ? 1 : 0) + ")" : "book.close()",
      ),
  );
}
function useFabric(k, kind, world, photo, repeat) {
  if (k === 1 && [3, 5, 7, 8].includes(state.look[0])) state.look[0] = 1;
  state.textiles[k] = {
    ...(kind ? state.textiles[k] : {}),
    kind,
    ...(photo ? { photo, repeat } : {}),
  };
  discardOldPhotos();
  if (!world) {
    part = k;
    rackY = 0;
    zoomed = false;
  }
  book.close();
  pop();
  draw();
  if (world) fitting(k === 1 ? 1 : 0);
}
function photoInputs(type, k = 0, world = false) {
  return (
    ["Câmera", "Álbum"]
      .map(
        (label, i) =>
          '<label class="pickPhoto">' +
          (i ? "🖼 " : "📷 ") +
          label +
          '<input type="file" accept="image/*" ' +
          (i ? "" : 'capture="user"') +
          " onchange=\"readPicture(this,'" +
          type +
          "'," +
          k +
          "," +
          world +
          ')"></label>',
      )
      .join("") + '<output id="photoError"></output>'
  );
}
let crop;
async function readPicture(input, type, k, world) {
  const file = input.files[0];
  if (!file) return;
  const src = URL.createObjectURL(file);
  const img = new Image();
  try {
    img.src = src;
    await img.decode();
    if (!input.isConnected || !book.open) return;
    crop = { img, type, k, world, x: 0, y: 0, z: 1 };
    const head = type === "head";
    modal(
      "<h2>" +
        (head ? "Encaixe o rosto" : "Monte a estampa") +
        '</h2><div class="cropBox ' +
        (head ? "oval" : "") +
        '"><canvas id="photoCanvas" width="384" height="384"></canvas></div><p>Arraste para ajustar. ' +
        (head ? "Alinhe os olhos com a linha." : "") +
        '</p><input type="range" min="1" max="5" value="1" step=".02" aria-label="Ampliar foto" oninput="crop.z=+this.value;paintCrop()"><div>' +
        (head
          ? ""
          : '<label><input id="repeatPrint" type="checkbox"> Repetir como estampa</label>') +
        "</div>" +
        btn("Voltar", "cropBack()") +
        btn("Usar foto", "applyPhoto()", true),
    );
    const canvas = $("photoCanvas");
    canvas.onpointerdown = (ev) => {
      const x = crop.x,
        y = crop.y;
      canvas.setPointerCapture(ev.pointerId);
      canvas.onpointermove = (a) => {
        crop.x = x + ((a.clientX - ev.clientX) * 384) / canvas.clientWidth;
        crop.y = y + ((a.clientY - ev.clientY) * 384) / canvas.clientWidth;
        paintCrop();
      };
      canvas.onlostpointercapture = () => (canvas.onpointermove = null);
    };
    paintCrop();
  } catch {
    if ($("photoError"))
      $("photoError").textContent =
        "Não consegui abrir. Tente uma foto JPG ou PNG.";
  } finally {
    URL.revokeObjectURL(src);
    input.value = "";
  }
}
function paintCrop() {
  const { img, z } = crop;
  const ratio = (384 * z) / Math.min(img.width, img.height),
    w = img.width * ratio,
    h = img.height * ratio;
  const clamp = (v, n) => Math.max((384 - n) / 2, Math.min((n - 384) / 2, v));
  crop.x = clamp(crop.x, w);
  crop.y = clamp(crop.y, h);
  const ctx = $("photoCanvas").getContext("2d");
  ctx.fillStyle = "#fff5dc";
  ctx.fillRect(0, 0, 384, 384);
  ctx.drawImage(img, (384 - w) / 2 + crop.x, (384 - h) / 2 + crop.y, w, h);
}
function cropBack() {
  if (crop.type === "head") drawDesigner();
  else textileMenu(crop.k, crop.world);
  crop = null;
}
function applyPhoto() {
  const key = "p" + Date.now();
  const photo = $("photoCanvas").toDataURL("image/jpeg", 0.83);
  if (crop.type === "head") {
    draft.avatar.original = false;
    draft.avatar.photo = key;
    draft.newPhoto = photo;
    drawDesigner();
  } else {
    state.photos[key] = photo;
    useFabric(crop.k, 7, crop.world, key, $("repeatPrint").checked);
  }
  crop = null;
}
function photoData(key) {
  const photo =
    key &&
    ((draft?.avatar?.photo === key && draft.newPhoto) || state.photos[key]);
  return typeof photo === "string" &&
    /^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(photo)
    ? photo
    : "";
}
function clothPattern(model, k, id) {
  const opt = (model.textiles ?? state.textiles)[k];
  if (!opt?.kind) return "";
  const kind = opt.kind;
  if (kind === 7 && !opt.repeat)
    return (
      '<pattern id="' +
      id +
      "weft" +
      k +
      '" width="1" height="1" patternUnits="objectBoundingBox" viewBox="0 0 100 100" preserveAspectRatio="none"><image width="100" height="100" href="' +
      photoData(opt.photo) +
      '"/></pattern>'
    );
  const size = kind === 7 ? 24 : kind === 2 ? 39 : 14;
  const x = 0;
  const y = k === 1 ? 137 : k === 3 ? 221 : 87;
  let body;
  if (kind === 7 || kind === 2) {
    const src =
      kind === 7 ? photoData(opt.photo) : asset("materiais/denim_fabric.jpg");
    body =
      '<image width="' +
      size +
      '" height="' +
      size +
      '" preserveAspectRatio="xMidYMid slice" href="' +
      src +
      '"/>';
  } else if (kind === 3) {
    body =
      repeatArt(41, (j) =>
        e(
          (j * 7.317) % 14,
          (j * 4.181) % 14,
          0.24 + (j % 3) * 0.15,
          0.31 + (j % 4) * 0.11,
          [w, "#ffdb5d", "#ffd4f6", "#fff"][j % 4],
        ),
      ) + sparkle(4, 8, 1.1);
  } else if (kind === 4)
    body =
      r(0, 0, 6, 14, "#ffffff66", 0) +
      r(0, 0, 14, 6, "#49083855", 0) +
      line("M9 0V14M0 9H14", w, 0.45);
  else if (kind === 5)
    body = p("M0 0H6L14 9V14H12Z", "#ffffff55") + p("M8 0H14V6Z", "#3c164733");
  else
    body =
      '<image width="14" height="14" opacity=".53" href="' +
      asset(
        "materiais/" + (kind === 1 ? "rough_linen" : "brown_leather") + ".jpg",
      ) +
      '"/>';
  return (
    '<pattern id="' +
    id +
    "weft" +
    k +
    '" patternUnits="userSpaceOnUse" x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    " " +
    size +
    '" stroke="none">' +
    body +
    "</pattern>"
  );
}
styles[3].push("Chinelo", "Sandália", "Tamanco");
function summerShoe(kind, sole, skin, fabric) {
  const heel =
    kind === 8
      ? r(40, 245, 6, 10, wood, 1) + p("M17 245H47L46 250L28 254H17Z", wood)
      : p("M16 248Q27 243 47 245V252Q30 257 16 253Z", sole);
  const foot =
    p("M33 231H45L46 244Q46 250 39 250H19Q15 244 25 242Z", skin) +
    line("M20 246V249M23 246V249M26 246V249", "#ac6954", 0.55);
  const straps =
    kind === 6
      ? fabric("M21 242L34 239L43 242L44 246L34 243L23 246Z", sole) +
        flower(32, 242, 0.34)
      : kind === 7
        ? fabric(
            "M30 236L46 235V239L30 240ZM22 242Q25 245 25 250H32L30 240Z",
            sole,
          ) +
          line("M32 237L28 246", gold, 2) +
          r(38, 235, 5, 5, gold, 1)
        : fabric("M16 248Q15 239 32 238L40 249Z", sole) +
          e(31, 241, 1.6, 1.6, gold);
  return heel + foot + straps;
}
function bodyArt(id, view, model, layers) {
  const a = model.avatar || state.avatar;
  const full = view === "-13 -23 126 280";
  const [back, body, head] = layers;
  const [width, height, scale] = [
    [1, 1, 1],
    [1.04, 0.62, 1],
    [1.02, 1, 0.81],
    [1.18, 1, 0.78],
  ][a.body];
  const animate = full && !id.startsWith("mini");
  const layer = (s, x, y, anchor) =>
    '<g transform="translate(50 ' +
    anchor +
    ") scale(" +
    x +
    " " +
    y +
    ") translate(-50 -" +
    anchor +
    ')">' +
    s +
    "</g>";
  let parts =
    layer(back, scale, scale, 80) +
    layer(body, width, height, 80) +
    layer(head, scale, scale, 80);
  if (!full) parts = back + body + head;
  if (full && a.body === 1)
    parts = '<g transform="translate(0 66)">' + parts + "</g>";
  if (full && a.body >= 2) parts = layer(parts, 1.065, 1.065, 255);
  return '<g class="' + (animate ? "livingModel" : "") + '">' + parts + "</g>";
}
function characterFace(model, id, brown, skin) {
  const a = model.avatar || state.avatar,
    m = model.look[10] || 0;
  const source = a.original ? asset("face.png") : photoData(a.photo);
  const actual = a.original
    ? '<image href="' +
      source +
      '" width="100" height="93"/>' +
      tintHead(model.look[9], id)
    : "";
  const cropId = id + "faceCrop";
  const custom =
    '<defs><clipPath id="' +
    cropId +
    '"><ellipse cx="50" cy="50" rx="28" ry="35"/></clipPath></defs>' +
    both(e(22, 55, 4, 8, skin)) +
    e(50, 49, 29, 37, skin) +
    (source
      ? '<image href="' +
        source +
        '" x="15" y="15" width="70" height="70" clip-path="url(#' +
        cropId +
        ')"/>'
      : both(
          e(38, 50, 4, 5, "#422836") +
            e(37, 48, 1.5, 1.5, w) +
            line("M32 43Q37 40 43 43", "#4a241f", 1.3),
        ) +
        line("M48 59q2 2 5 0", "#ac684b", 1.4) +
        p("M39 68Q50 73 61 68Q50 82 39 68Z", "#a64650")) +
    p("M19 51Q12 5 50 5Q88 5 81 54L74 36Q56 35 43 24Q38 35 24 39Z", brown) +
    line("M23 33Q25 14 45 11M49 12Q63 15 72 29", "#ffda9655", 1.8);
  let face = a.original ? actual : custom;
  const blink = (model.blink ?? state.blink) || m === 9;
  if (a.original)
    face +=
      '<g class="portraitPatch" data-mood="' +
      m +
      '" data-blink="' +
      +blink +
      '">' +
      patches(m, blink) +
      "</g>";
  else if (blink)
    face +=
      '<g transform="rotate(-4 50 50)" stroke="none">' +
      both(
        '<g class="blinkLid">' +
          e(39, 50, 7.5, 4.2, skin) +
          line("M33 50Q39 54 45 50", "#49281f", 1.1) +
          "</g>",
      ) +
      "</g>";
  if (!source && (m === 6 || m === 8)) {
    const motion = m === 8 ? "singMouth" : "roundMouth";
    face +=
      '<g class="' +
      motion +
      '" transform="rotate(-4 50 72)">' +
      e(51, 72, 9, 5.7, "#ac5453") +
      e(51, 72, 7.6, 4.8, "#531d2b") +
      p("M46 75Q51 71 56 75Q51 78 46 75Z", "#eb8791") +
      "</g>";
  }
  if (m === 8)
    face +=
      '<g class="melody" stroke="none" fill="#8b3dd0" font-size="15"><text x="82" y="61">♫</text><text x="5" y="38">♪</text></g>';
  if (m === 7)
    face +=
      '<g class="cheer">' +
      sparkle(13, 44, 2.8) +
      sparkle(88, 52, 2.4) +
      "</g>";
  return face;
}
function toggleLids() {
  state.blink = !state.blink;
  if (!state.blink && state.look[10] === 9) state.look[10] = 1;
  draw();
}
document.documentElement.style.setProperty(
  "--denim",
  'url("' + asset("materiais/denim_fabric.jpg") + '")',
);
// Expressions use small feathered patches from Angelina's local portrait.
// The surrounding skin, hair, ears and glasses keep their original coordinates.
const portraitFrames = {};
function portraitPatch(kind) {
  if (!portraitFrames[kind]) return "";
  return (
    "<image " +
    (kind === "lids" ? 'class="blinkLid" ' : "") +
    'x="27" y="38" width="46" height="48" href="' +
    portraitFrames[kind] +
    '"/>'
  );
}
function prepareExpressions() {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas"),
      scale = 5;
    canvas.width = 230;
    canvas.height = 240;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, (3.5 - 27) * scale, -38 * scale, 93 * scale, 93 * scale);
    const src = ctx.getImageData(0, 0, 230, 240).data;
    const clamp = (x) => Math.min(1, Math.max(0, x));
    const pixel = (x, y) =>
      4 * (Math.round((y - 38) * scale) * 230 + Math.round((x - 27) * scale));
    for (const kind of ["lids", "smile", "open", "round"]) {
      const frame = ctx.createImageData(230, 240),
        dst = frame.data;
      for (let j = 0; j < 240; j++)
        for (let i = 0; i < 230; i++) {
          const x = 27 + i / scale,
            y = 38 + j / scale,
            index = (j * 230 + i) * 4;
          if (kind === "lids") {
            const u = x < 50 ? x - 39.2 : x - 60.2,
              v = y - (x < 50 ? 51.1 : 49.7) + u * 0.069;
            const depth = 1 - (u / 8.4) ** 2 - (v / 4.9) ** 2;
            if (depth <= 0) continue;
            const t = clamp((v + 4) / 8);
            for (let k = 0; k < 3; k++)
              dst[index + k] =
                (1 - t) * src[pixel(x, y - v - 4) + k] +
                t * src[pixel(x, y - v + 4) + k];
            dst[index + 3] = 255 * clamp(depth * 3.3);
          } else {
            const u = x - 51.5,
              v = y - 72.5 + u * 0.079;
            const weight = clamp(
              (1 - (u / 17.9) ** 2 - (v / 10.8) ** 2) * 1.85,
            );
            if (!weight) continue;
            const joy = kind === "smile",
              round = kind === "round";
            const gap = joy
              ? 0
              : (round ? 3 : 2.1) * weight * Math.max(0, 1 - (u / 10) ** 2);
            const sx = x + u * weight * (joy ? -0.105 : round ? 0.44 : 0.095);
            const sy =
              y +
              weight * (joy ? 0.014 * u * u : round ? -0.022 * u * u : 0) -
              gap * clamp((v + 1.2) / 1.3);
            const offset = pixel(sx, sy);
            const shade =
              gap > 0
                ? clamp((v - 0.3) * 3) * clamp((gap + 1 - v) * 2) * weight
                : 0;
            for (let k = 0; k < 3; k++)
              dst[index + k] =
                src[offset + k] * (1 - shade) + [72, 24, 32][k] * shade;
            dst[index + 3] = 255 * clamp(weight * 3);
          }
        }
      ctx.putImageData(frame, 0, 0);
      if (kind === "lids") {
        ctx.strokeStyle = "#442320";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        for (const [x, y] of [
          [39.2, 51.1],
          [60.2, 49.7],
        ]) {
          const px = (x - 27) * scale,
            py = (y - 38) * scale;
          ctx.beginPath();
          ctx.moveTo(px - 28, py);
          ctx.quadraticCurveTo(px, py + 14, px + 28, py - 4);
          ctx.stroke();
        }
      }
      portraitFrames[kind] = canvas.toDataURL();
    }
    document
      .querySelectorAll(".portraitPatch")
      .forEach(
        (node) =>
          (node.innerHTML = patches(
            +node.dataset.mood,
            node.dataset.blink === "1",
          )),
      );
  };
  img.src = asset("face.png");
}
function patches(m, blink) {
  return (
    (blink ? portraitPatch("lids") : "") +
    ([1, 5, 7].includes(m)
      ? portraitPatch("smile")
      : m === 6
        ? portraitPatch("round")
        : m === 8
          ? '<g class="singFrame">' + portraitPatch("open") + "</g>"
          : "")
  );
}
prepareExpressions();
// Keep photos used by any saved character or favourite, and release replaced ones.
function discardOldPhotos() {
  const used = new Set();
  const keep = (list) =>
    list?.forEach((piece) => {
      if (piece?.photo) used.add(piece.photo);
    });
  for (const user of [state, ...state.people]) {
    used.add(user.avatar?.photo);
    keep(user.textiles);
    for (const look of user.looks || []) keep(JSON.parse(look).textiles);
  }
  for (const key of Object.keys(state.photos))
    if (!used.has(key)) delete state.photos[key];
}
