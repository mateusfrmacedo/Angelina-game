// Small, repeatable surfaces. The transparent areas let the player's paint show through.
function surface(name, width, height, art) {
  const tile =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    width +
    '" height="' +
    height +
    '">' +
    art +
    "</svg>";
  document.documentElement.style.setProperty(
    "--" + name,
    'url("data:image/svg+xml,' + encodeURIComponent(tile) + '")',
  );
}
function makeMaterials() {
  let seed = 164;
  const random = (n) => {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed * n) / 2147483647);
  };
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const stroke = (d, color = "white", opacity = 0.3, width = 1) =>
    '<path fill="none" stroke="' +
    color +
    '" opacity="' +
    opacity +
    '" stroke-width="' +
    width +
    '" d="' +
    d +
    '"/>';
  const shade = "#4a1b25";
  const grain =
    many(42, (i) => {
      const x = random(210),
        y = random(60) + 2;
      return stroke(
        "M" +
          x +
          " " +
          y +
          "q18 " +
          (random(6) - 3) +
          " 39 0t" +
          (10 + random(35)) +
          " 0",
        i % 2 ? shade : "white",
        0.105,
        0.5 + random(10) / 10,
      );
    }) +
    many(3, (j) =>
      stroke(
        "M90 32q16 -" + (j * 4 + 4) + " 34 0q-18 " + (j * 3 + 4) + " -34 0",
        shade,
        0.1,
      ),
    );
  surface("grain", 284, 64, grain);
  surface(
    "boards",
    284,
    128,
    grain +
      '<g transform="translate(284 64) scale(-1 1)">' +
      grain +
      "</g>" +
      many(4, (j) => {
        const y = j * 32,
          x = [38, 179, 93, 235][j];
        return (
          stroke("M0 " + y + "h284M" + x + " " + y + "v32", shade, 0.32, 2) +
          stroke(
            "M0 " + (y + 2) + "h284M" + (x + 2) + " " + (y + 2) + "v28",
            "white",
            0.36,
          ) +
          '<rect y="' +
          y +
          '" width="284" height="32" opacity=".06" fill="' +
          (j % 2 ? shade : "white") +
          '"/>'
        );
      }),
  );
  surface(
    "ceramic",
    56,
    44,
    '<defs><linearGradient id="glaze" x2=".35" y2="1"><stop stop-color="white" stop-opacity=".5"/><stop offset=".52" stop-color="white" stop-opacity=".09"/><stop offset="1" stop-color="#543568" stop-opacity=".12"/></linearGradient></defs><rect width="56" height="44" fill="#392849" opacity=".2"/><rect x="1" y="1" width="54" height="42" rx="4" fill="url(#glaze)" stroke="#fffee8" stroke-opacity=".65"/>' +
      stroke("M4 19V6Q4 4 7 4H48", "white", 0.54, 1.5),
  );
  surface(
    "parquet",
    96,
    96,
    many(
      4,
      (i) =>
        '<g transform="translate(0 ' +
        24 * i +
        ')">' +
        stroke("M0 0l48 24L96 0M0 -24l48 24 48 -24", shade, 0.26, 2) +
        stroke("M0 2l48 24L96 2", "white", 0.42, 2) +
        '<path fill="white" opacity=".13" d="M0 0l48 24v24L0 24Z"/></g>',
    ) + grain,
  );
  surface(
    "weave",
    6,
    6,
    stroke("M0 1h6M0 4h6", "white", 0.15) +
      stroke("M1 0v6M4 0v6", shade, 0.065),
  );
  surface(
    "suede",
    80,
    80,
    many(350, (i) =>
      stroke(
        "M" + random(80) + " " + random(80) + "l1 -1",
        i % 2 ? "white" : shade,
        0.095,
      ),
    ),
  );
  surface(
    "lawn",
    180,
    96,
    many(
      82,
      (i) =>
        '<g transform="translate(' +
        random(180) +
        " " +
        random(96) +
        ") scale(" +
        (random(7) + 4) / 10 +
        ')"><path d="M0 0l-5 -7 5 4 2 -8 1 9 5 -5 -3 7Z" fill="' +
        (i % 2 ? "#fffba2" : "#195c44") +
        '" opacity=".32"/></g>',
    ),
  );
  surface(
    "dobby",
    36,
    36,
    '<circle cx="17" cy="17" r="3" fill="#693161" opacity=".12"/><circle cx="18" cy="18" r="3" fill="white" opacity=".53"/>',
  );
}
makeMaterials();
function dressRoom(h) {
  const scene = $("scene"),
    floor = $("floor"),
    outside = state.room === 6;
  const [, paper, tile] = h.finish;
  if (!outside) {
    scene.style.backgroundImage = [
      "var(--dobby)",
      "repeating-linear-gradient(90deg,#fff4 0 23px,#76435a12 23px 25px,transparent 25px 48px)",
      "none",
      "repeating-linear-gradient(#fff3 0 21px,transparent 21px 42px),repeating-linear-gradient(90deg,#fff3 0 21px,transparent 21px 42px)",
    ][paper];
    scene.style.backgroundSize = "auto";
    floor.style.backgroundImage = [
      "var(--boards),var(--photo-plank)",
      "var(--ceramic),var(--photo-stone)",
      "var(--weave), var(--photo-linen)",
      "var(--parquet), var(--photo-oak)",
    ][tile];
    floor.style.backgroundBlendMode = [
      "normal,soft-light",
      "normal,soft-light",
      "normal,soft-light",
      "normal,soft-light",
    ][tile];
    floor.style.backgroundSize = [
      "auto,420px 300px",
      "auto,360px 300px",
      "auto, 200px",
      "auto, 250px",
    ][tile];
  } else {
    floor.style.backgroundImage = "var(--lawn),var(--photo-grass)";
    floor.style.backgroundBlendMode = "normal,overlay";
    floor.style.backgroundSize = "auto,290px";
  }
  for (const piece of scene.querySelectorAll(".item")) {
    const o = h.stuff[piece.dataset.i];
    if (o.y >= 65 && o.n !== "Tapete" && seriesMap[o.n]?.[0] !== 9)
      piece.classList.add("grounded");
  }
}
// Local versions of the photographic surfaces listed in materiais/README.md.
for (const [key, file] of Object.entries({
  oak: "oak_veneer_01",
  plank: "oak_wood_planks",
  stone: "marble_01",
  grass: "grass_ground",
  linen: "rough_linen",
  leather: "brown_leather",
})) {
  const src = asset("materiais/" + file + ".jpg");
  document.documentElement.style.setProperty(
    "--photo-" + key,
    'url("' + src + '")',
  );
  $("paints").insertAdjacentHTML(
    "beforeend",
    '<pattern id="texture-' +
      key +
      '" width="100" height="100" patternUnits="userSpaceOnUse"><image href="' +
      src +
      '" width="100" height="100" preserveAspectRatio="none"/></pattern>',
  );
}
$("paints").insertAdjacentHTML(
  "beforeend",
  '<pattern id="scales" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0Q5 6 10 0M-5 5Q0 11 5 5Q10 11 15 5" stroke="#511a4366" fill="none" stroke-width="1.2"/><path d="M0 1Q5 7 10 1M-5 6Q0 12 5 6Q10 12 15 6" stroke="#ffffff7a" fill="none" stroke-width=".7"/></pattern>',
);
