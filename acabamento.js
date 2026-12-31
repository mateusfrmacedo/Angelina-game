// Reuse paint servers across the room and catalogue without duplicating gradient IDs.
document.body.insertAdjacentHTML(
  "beforeend",
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs id="paints"></defs></svg>',
);
const paints = new Set();
function finishArt(s) {
  const detailed = String(s).replace(
    /<rect x="([^"]+)" y="([^"]+)" width="([\d.]+)" height="([\d.]+)" rx="([\d.]+)" fill="(#[a-f\d]{6})"\/>/gi,
    (original, x, y, width, height, rx, fill) => {
      if (width < 12 || height < 6 || width * height < 210) return original;
      const timber = [wood, "#925038", "#af7354"].includes(fill);
      const glass = ["#a9e5f6", "#9bdef0", "#c1eeff", "#abecff"].includes(fill);
      const kind = timber ? "oak" : rx >= 8 ? "leather" : "linen";
      const surface = glass
        ? ""
        : original.replace(fill, "url(#texture-" + kind + ")");
      const radius = Math.min(rx, width / 2, height / 2);
      const gleam =
        "M" +
        (+x + radius + 1) +
        " " +
        (+y + 2) +
        "h" +
        Math.max(1, width - 2 * radius - 2);
      return (
        original +
        '<g opacity="' +
        (timber ? 0.36 : 0.14) +
        '" stroke="none">' +
        surface +
        '</g><path fill="none" stroke="#ffffff" opacity=".53" stroke-width="1.2" d="' +
        gleam +
        '"/>'
      );
    },
  );
  return detailed.replace(
    /<(ellipse|path|rect|circle|polygon)\b([^>]*?)fill="#([a-f\d]{6})"/gi,
    (_, tag, attrs, hex) => {
      const round = tag === "ellipse" || tag === "circle",
        id = (round ? "pearl" : "satin") + hex;
      if (!paints.has(id)) {
        const tint = (t) =>
          "rgb(" +
          hex
            .match(/../g)
            .map((h) =>
              Math.round(
                parseInt(h, 16) * (1 - Math.abs(t)) +
                  (t > 0 ? 255 : 0) * Math.abs(t),
              ),
            )
            .join(",") +
          ")";
        const stops = (
          round
            ? [
                [0, 0.48],
                [0.58, 0.03],
                [0.95, -0.29],
                [1, -0.13],
              ]
            : [
                [0, 0.36],
                [0.07, 0.19],
                [0.38, 0.07],
                [0.63, -0.02],
                [0.88, -0.08],
                [0.97, -0.21],
                [1, -0.08],
              ]
        )
          .map(
            ([x, t]) =>
              '<stop offset="' + x + '" stop-color="' + tint(t) + '"/>',
          )
          .join("");
        $("paints").insertAdjacentHTML(
          "beforeend",
          round
            ? '<radialGradient id="' +
                id +
                '" cx=".35" cy=".26" r=".78">' +
                stops +
                "</radialGradient>"
            : '<linearGradient id="' +
                id +
                '" x2=".1" y2="1">' +
                stops +
                "</linearGradient>",
        );
        paints.add(id);
      }
      return "<" + tag + attrs + 'fill="url(#' + id + ')"';
    },
  );
}
function detailedPiece(n, c) {
  const row = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join("");
  const trim = (d, stroke = w, width = 1) =>
    '<path d="' +
    d +
    '" stroke="' +
    stroke +
    '" fill="none" stroke-width="' +
    width +
    '"/>';
  const stitch = (d) => '<g stroke-dasharray="2 2">' + trim(d) + "</g>";
  const feet = pair(
    (i) =>
      r(15 + i * 81, 76, 9, 21, wood, 3) + r(15 + i * 81, 91, 9, 5, gold, 2),
  );
  const knob = (x, y) => e(x, y + 1, 3, 3, dark) + e(x, y, 3, 3, gold);
  switch (n) {
    case "Cama":
      return (
        feet +
        r(5, 23, 17, 63, wood, 8) +
        e(13, 23, 6, 6, gold) +
        r(10, 55, 104, 33, wood, 6) +
        r(12, 52, 100, 23, w, 9) +
        r(15, 40, 39, 17, w, 8) +
        trim("M19 47Q26 42 47 45", "#edb998") +
        r(42, 45, 73, 36, c, 8) +
        r(38, 44, 15, 37, w, 5) +
        stitch("M56 49H107Q111 49 111 55V76H56Z") +
        row(3, (i) => flower(66 + i * 17, i % 2 ? 57 : 66, 0.59)) +
        trim("M15 83H36", "#ffe9aa", 2)
      );
    case "Sofá":
    case "Poltrona":
      return (
        (n === "Sofá"
          ? "<g>"
          : '<g transform="translate(16 0) scale(.73 1)">') +
        feet +
        r(10, 18, 100, 66, c, 17) +
        pair(
          (i) =>
            r(14 + 46 * i, 22, 46, 44, c, 12) +
            stitch("M" + (20 + i * 46) + " 49v-14q0-8 8-8h18q8 0 8 8v14") +
            e(37 + i * 46, 40, 2, 2, c),
        ) +
        r(8, 62, 104, 25, c, 8) +
        pair(
          (i) =>
            r(13 + i * 47, 58, 47, 16, c, 7) +
            '<g transform="translate(' +
            (31 + i * 58) +
            " 47) rotate(" +
            (i ? 16 : -16) +
            ')">' +
            r(-12, -12, 24, 24, i ? "#ffd49f" : "#85d7cb", 6) +
            flower(0, 0, 0.7) +
            "</g>" +
            r(3 + 96 * i, 46, 18, 40, c, 9) +
            trim("M" + (7 + 96 * i) + " 61v-6q0-5 5-5"),
        ) +
        "</g>"
      );
    case "Tapete":
      return (
        e(60, 81, 58, 17, c) +
        e(60, 80, 53, 14, w) +
        e(60, 80, 48, 11, c) +
        row(16, (i) =>
          flower(
            60 + 43 * Math.cos((i * Math.PI) / 8),
            80 + 8 * Math.sin((i * Math.PI) / 8),
            0.23,
          ),
        ) +
        e(60, 80, 29, 6, w)
      );
    case "Urso":
      return (
        pair(
          (i) =>
            e(34 + 52 * i, 20, 15, 15, c) +
            e(34 + 52 * i, 20, 9, 9, "#ffc2ad") +
            e(34 + 52 * i, 66, 12, 16, c),
        ) +
        e(60, 70, 24, 25, c) +
        e(60, 72, 16, 18, w) +
        pair(
          (i) =>
            e(37 + i * 46, 84, 14, 13, c) + e(37 + i * 46, 85, 8, 7, "#ffd9ac"),
        ) +
        e(60, 36, 34, 29, c) +
        pair(
          (i) =>
            e(46 + 28 * i, 35, 4, 5, dark) + e(45 + 28 * i, 33, 1.5, 1.5, w),
        ) +
        e(60, 49, 13, 10, w) +
        e(60, 45, 5, 3, dark) +
        p("M60 48V51Q57 55 54 52M60 51Q63 55 66 52") +
        p("M60 68L47 61V76L60 70L73 76V61Z", "#ee6a81") +
        e(60, 69, 4, 4, gold)
      );
    case "Pia":
    case "Pia de banho":
      return (
        feet +
        r(11, 39, 98, 49, c) +
        pair(
          (i) =>
            r(16 + i * 46, 46, 42, 37, c) +
            knob(50 + 20 * i, 56) +
            trim("M" + (20 + i * 46) + " 75V51h20"),
        ) +
        r(6, 35, 108, 10, w) +
        p(
          "M53 35V15Q53 2 67 5Q78 7 75 21H69Q71 11 64 11Q60 11 60 16V35Z",
          "#bccedf",
        ) +
        pair((i) => r(36 + i * 41, 29, 8, 6, i ? "#ed7b77" : "#81cff1")) +
        e(60, 38, 28, 6, "#abe0ea") +
        trim("M39 38Q60 43 80 38")
      );
    case "Planta":
      return (
        '<g class="leaves">' +
        [-57, 55, 0, -30, 33, -76, 72]
          .map(
            (a, i) =>
              '<g transform="translate(60 66) rotate(' +
              a +
              ") scale(" +
              (1 - i * 0.07) +
              ')">' +
              p(
                "M0 0Q-28-31 0-61Q26-35 0 0Z",
                ["#349579", "#56ba83", "#94cd67"][i % 3],
              ) +
              trim("M0 0V-51M0-21L-9-33M0-29L9-42", "#d5ed92", 1.6) +
              "</g>",
          )
          .join("") +
        "</g>" +
        p("M37 64H83L77 91Q76 97 68 97H52Q44 97 43 91Z", c) +
        r(35, 61, 50, 10, c) +
        trim("M43 77H77M46 89H74", w, 2) +
        row(5, (i) => e(48 + i * 6, 83, 1.5, 1.5, gold))
      );
    case "Quadro":
      return (
        r(12, 8, 96, 80, wood) +
        r(17, 13, 86, 70, w, 2) +
        r(22, 18, 76, 60, c, 1) +
        e(77, 37, 11, 11, gold) +
        p("M22 56Q41 25 65 54T98 48V78H22Z", "#5ea79c") +
        p("M22 63Q45 71 75 55Q89 49 98 55V78H22Z", "#99ca74") +
        row(5, (i) => flower(31 + i * 14, 69 - 5 * (i % 2), 0.36))
      );
    case "Cabeceira":
    case "Cômoda":
    case "Ilha": {
      const y = n === "Cômoda" ? 12 : 37;
      return (
        feet +
        r(13, y, 94, 88 - y, c) +
        r(8, y - 6, 104, 10, wood, 4) +
        row(
          y === 12 ? 3 : 2,
          (i) =>
            r(18, y + 7 + i * 22, 84, 18, w, 4) + knob(60, y + 15 + i * 22),
        ) +
        trim("M14 " + (y - 3) + "h90")
      );
    }
    case "Luz":
    case "Abajur": {
      const high = n === "Luz",
        y = high ? 5 : 19;
      return (
        r(31, 89, 58, 8, wood) +
        r(55, 39, 10, 51, gold) +
        (high ? "" : e(60, 73, 19, 16, c)) +
        trim("M82 42V68", dark, 2) +
        e(82, 68, 3, 4, gold) +
        p("M20 57L35 " + y + "H85L100 57Z", c) +
        row(5, (i) =>
          trim(
            "M" + (39 + i * 10) + " " + (y + 3) + "L" + (28 + 16 * i) + " 54",
            "#ffedcb",
            1.4,
          ),
        ) +
        e(60, 57, 40, 4, w) +
        flower(60, 34, 0.82)
      );
    }
    case "Geladeira":
      return (
        r(31, 6, 58, 92, dark) +
        r(28, 2, 64, 36, c, 10) +
        r(28, 39, 64, 56, c, 8) +
        pair((i) => r(34, 17 + i * 30, 5, 16, w, 2)) +
        trim("M34 12Q35 7 44 7H78M87 47V81", w, 2) +
        '<g transform="rotate(9 69 62)">' +
        r(58, 51, 22, 25, w, 1) +
        flower(68, 52, 0.42) +
        trim("M62 61H76M62 66H72", "#af729d", 2) +
        "</g>" +
        flower(76, 21, 0.75) +
        e(55, 25, 4, 4, gold)
      );
    case "Fogão":
      return (
        feet +
        pair((i) => r(26 + i * 40, 5, 28, 10, dark)) +
        r(18, 12, 84, 78, c) +
        r(16, 10, 88, 8, w) +
        r(23, 39, 74, 45, dark) +
        r(30, 48, 60, 30, "#476087") +
        trim("M35 67L49 53M47 67L61 53", "#94c4d8", 3) +
        r(25, 37, 70, 7, w) +
        row(
          4,
          (i) =>
            e(31 + i * 19, 27, 6, 6, w) +
            trim("M" + (31 + i * 19) + " 27l1-4", dark, 2),
        )
      );
    case "Mesa":
    case "Banco":
      return (
        pair(
          (i) =>
            r(15 + i * 80, 62, 10, 35, wood, 4) +
            r(15 + i * 80, 88, 10, 5, gold, 2),
        ) +
        r(13, 63, 94, 13, wood) +
        r(5, 55, 110, 14, c, 7) +
        trim("M12 59H105", w, 2) +
        row(5, (i) => e(36 + i * 12, 72, 1, 1, gold))
      );
  }
}
