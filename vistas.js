const landscapes = [
  "Jardim da casa",
  "Rio Amazonas",
  "Praia ao pôr do sol",
  "Noite estrelada",
  "Floresta tropical",
  "Campo de flores",
  "Montanhas",
  "Cidade iluminada",
  "Arco-íris",
];
function landscape(i, afterDark = false, rain = false) {
  if (!i) return "url(" + asset("jardim.jpg") + ") left center/210% auto";
  const night = afterDark || i === 3 || i === 7,
    sun = i === 2;
  const repeat = (n, f) => Array.from({ length: n }, (_, j) => f(j)).join("");
  const gradient = (name, a, b) =>
    `<linearGradient id="${name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const sky = night
    ? ["#19194c", "#bd73ba"]
    : sun
      ? ["#9d69c3", "#ffb56b"]
      : ["#5bbfeb", "#fff5c7"];
  const palm = (x, y, k) =>
    `<g transform="translate(${x} ${y}) scale(${k})">${p("M-7 2Q5 -30 0 -74Q14 -48 5 2Z", sun ? "#723957" : "#925038") + repeat(6, (j) => `<g transform="rotate(${j * 46 - 112} 0 -72)">${p("M0 -72Q-20 -105 0 -123Q11 -103 0 -72", sun ? "#473352" : j % 2 ? "#247f55" : "#58a451")}</g>`) + e(2, -71, 6, 6, "#a46039")}</g>`;
  const hills = (a, b) =>
    p("M0 113Q68 33 150 102Q249 37 320 93V190H0Z", a) +
    p("M0 80Q89 129 160 104T320 84V190H0Z", b);
  const forest = (y, c) =>
    repeat(19, (j) => e(j * 18, y + Math.sin(j * 4) * 7, 18, 13 + (j % 8), c));
  const water =
    r(0, 102, 320, 78, "url(#water)", 0) +
    repeat(24, (j) =>
      r((j * 53) % 316, 106 + ((j * 17) % 72), 10 + (j % 14), 1.6, "#fff7"),
    );
  const stars = repeat(49, (j) =>
    e((j * 43) % 320, (j * 29) % 96, 1 + (j % 3) * 0.35, 1 + (j % 3) * 0.35, w),
  );
  let scene =
    r(0, 0, 320, 180, "url(#sky)", 0) +
    (rain
      ? repeat(8, (j) =>
          e(j * 46, 15 + (j % 3) * 7, 54, 27, night ? "#333955" : "#8196ad"),
        )
      : night
        ? stars + e(195, 46, 20, 20, w) + e(204, 40, 18, 18, "#423669")
        : e(191, sun ? 89 : 42, sun ? 27 : 17, sun ? 27 : 17, "#fff1a4") +
          repeat(
            4,
            (j) =>
              `<g transform="translate(${j * 87} ${33 + (j % 2) * 19})" opacity=".72">${e(0, 1, 26, 6, w) + e(7, -3, 12, 9, w) + e(-8, -1, 10, 7, w)}</g>`,
          ));
  if (i === 1)
    scene +=
      forest(94, "#267565") +
      water +
      p("M116 128Q155 135 198 125L182 138H130Z", "#944736") +
      p("M158 125V77L183 125Z", "#ffd45a") +
      p("M154 125V89L131 125Z", w) +
      palm(74, 186, 1.18);
  if (i === 2)
    scene +=
      water +
      p("M0 135Q145 180 320 128V180H0Z", "#ffd695") +
      palm(229, 164, 1.1) +
      palm(270, 167, 0.76);
  if (i === 3)
    scene +=
      hills("#544686", "#353566") +
      water +
      forest(179, "#222649") +
      repeat(18, (j) =>
        e(190 + Math.cos(j * 5) * 11, 104 + j * 2.8, 8, 1, "#ffefbe99"),
      );
  if (i === 4)
    scene +=
      forest(70, "#59a058") +
      r(0, 70, 320, 110, "#59a058", 0) +
      forest(111, "#257968") +
      r(0, 111, 320, 69, "#257968", 0) +
      palm(124, 172, 1.12) +
      palm(202, 175, 0.94) +
      forest(160, "#104f50") +
      forest(176, "#427c37") +
      repeat(8, (j) => flower(j * 43, 152 + (j % 3) * 9, 0.72));
  if (i === 5 || i === 8) {
    if (i === 8)
      scene += repeat(6, (j) =>
        line(
          "M" +
            (48 + j * 6) +
            " 122A" +
            (112 - j * 6) +
            " " +
            (100 - j * 6) +
            " 0 0 1 " +
            (272 - j * 6) +
            " 122",
          ["#fa6680", "#ffa458", "#ffec7b", "#77d988", "#4bb4ec", "#ac72ec"][j],
          7,
        ),
      );
    scene +=
      hills("#68aa70", "#9ace54") +
      repeat(
        48,
        (j) =>
          `<g transform="translate(${(j * 71) % 320} ${121 + ((j * 17) % 67)}) scale(${0.24 + (j % 6) * 0.11})">${line("M0 0V30", "#468346", 3) + flower(0, 0, 1).replaceAll("white", [w, "#ff9fb8", "#debcff"][j % 3])}</g>`,
      );
  }
  if (i === 6)
    scene +=
      repeat(
        4,
        (j) =>
          `<g transform="translate(${j * 100} ${(j % 2) * 19})">${p("M-100 150L0 20L100 150Z", j % 2 ? "#7394b9" : "#547795") + p("M-36 67L0 20L36 67L9 55L-4 72L-18 58Z", w)}</g>`,
      ) +
      r(0, 142, 320, 38, w, 0) +
      repeat(
        14,
        (j) =>
          `<g transform="translate(${j * 25} ${(j % 3) * 12})">${p("M-23 148L0 82L23 148Z", "#277069") + p("M-14 121L0 81L14 121Z", w)}</g>`,
      );
  if (i === 7)
    scene +=
      repeat(12, (j) => {
        let y = 57 + ((j * 37) % 53);
        return (
          r(j * 28, y, 27, 130, j % 2 ? "#44366a" : "#352752", 2) +
          repeat(12, (k) =>
            r(
              j * 28 + 5 + (k % 2) * 10,
              y + 7 + Math.floor(k / 2) * 12,
              6,
              7,
              (k + j) % 3 ? "#ffde8b" : "#7e71ad",
              1,
            ),
          )
        );
      }) + forest(174, "#211c4b");
  // The window uses a self-contained SVG background, so its gradients live here.
  const vistaPaints = new Map();
  scene = scene.replace(/fill="#([0-9a-f]{6})"/gi, (_, hex) => {
    const key = "sky" + hex;
    if (!vistaPaints.has(key)) {
      const tint = (f) =>
        "#" +
        hex
          .match(/../g)
          .map((h) =>
            Math.round(
              f > 0
                ? parseInt(h, 16) * (1 - f) + 255 * f
                : parseInt(h, 16) * (1 + f),
            )
              .toString(16)
              .padStart(2, "0"),
          )
          .join("");
      vistaPaints.set(key, gradient(key, tint(0.12), tint(-0.17)));
    }
    return 'fill="url(#' + key + ')"';
  });
  const picture =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs>' +
    gradient(
      "sky",
      ...(rain
        ? night
          ? ["#222641", "#666784"]
          : ["#637e9e", "#c1dbe2"]
        : sky),
    ) +
    gradient(
      "water",
      night ? "#9570ba" : sun ? "#ffb976" : "#74dacf",
      night ? "#283870" : "#327eae",
    ) +
    Array.from(vistaPaints.values()).join("") +
    "</defs>" +
    scene +
    "</svg>";
  return (
    'url("data:image/svg+xml,' + encodeURIComponent(picture) + '") center/cover'
  );
}
const scenery = landscapes.map((_, i) => landscape(i));
function viewMenu() {
  modal(
    '<div class="shop"><h2>Vista da janela</h2><div class="samples">' +
      landscapes
        .map((name, i) =>
          btn(
            '<span class="landscape"></span>' + name,
            "setView(" + i + ")",
            room().finish[0] !== 4 && (room().view || 0) === i,
          ),
        )
        .join("") +
      "</div>" +
      btn("Voltar", "book.close()") +
      "</div>",
  );
  book.querySelectorAll(".landscape").forEach((el, i) => {
    el.style.background = scenery[i];
    el.style.borderRadius = "12px";
    el.style.height = "clamp(60px,13vh,115px)";
  });
}
function setView(i) {
  let h = room();
  h.view = i;
  if (h.finish[0] === 4) h.finish[0] = 0;
  book.close();
  pop();
  draw();
}

const nightViews = landscapes.map((_, i) => landscape(i, true));
