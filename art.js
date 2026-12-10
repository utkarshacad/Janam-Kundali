var ART = (function () {
  var P = {
    kite: '<path class="a" d="M150 44 182 86 150 128 118 86Z"/><path d="M150 44v84M118 86h64"/><path d="M150 128c-8 12 8 22 0 34s8 22 0 34"/><path class="a" d="M143 146l14 4M143 172l14-4"/><path d="M150 128C124 160 96 170 66 204"/><path d="M42 98h52a12 12 0 0 0-12-14 17 17 0 0 0-32 2 10 10 0 0 0-8 12Z"/><path d="M178 158q5-6 10 0 5-6 10 0"/>',
    tree: '<path d="M86 128C66 124 64 96 84 88C84 64 108 54 124 64C140 52 166 62 164 86C182 92 180 124 158 128C150 138 134 138 126 132C118 138 98 138 86 128Z"/><path d="M114 134C116 160 114 186 108 206M126 134C124 160 126 186 132 206"/><circle class="a" cx="102" cy="104" r="5"/><circle class="a" cx="128" cy="84" r="5"/><circle class="a" cx="148" cy="108" r="5"/><path d="M64 206h112"/>',
    hourglass: '<rect x="78" y="34" width="84" height="10" rx="4"/><rect x="78" y="212" width="84" height="10" rx="4"/><path d="M86 44v168M154 44v168"/><path d="M96 44C96 92 116 102 116 128S96 164 96 212M144 44C144 92 124 102 124 128S144 164 144 212"/><path class="a" d="M109 101Q120 107 131 101M120 136v28M98 188Q120 170 142 188"/>',
    mountain: '<path d="M36 202 96 92l34 58 28-38 50 90Z"/><path class="a" d="M96 92V56l26 9-26 9"/><path d="M82 118l14-26 14 26-8-5-6 8-6-8Z"/><path d="M30 202h184"/>',
    vase: '<path d="M96 202c-16-20-12-52 4-62v-16h40v16c16 10 20 42 4 62Z"/><path d="M120 124c-2-26-10-40-20-56M120 124c2-26 14-42 24-60M120 124V58"/><circle class="a" cx="100" cy="62" r="10"/><circle class="a" cx="145" cy="58" r="10"/><circle class="a" cx="120" cy="48" r="9"/><path d="M110 98q-14-4-18-16 14 2 18 16M130 104q14-4 18-16-14 2-18 16"/>',
    book: '<path class="a" d="M38 172q42-22 82 0 40-22 82 0v-62q-42-22-82 0-40-22-82 0Z"/><path d="M120 110v62M56 126q22-8 46 0M56 142q22-8 46 0M138 126q22-8 46 0M138 142q22-8 46 0"/><path d="M160 36c30 22 22 62-10 72l-10 10M150 108c0-30 10-50 10-72"/>',
    moon: '<path class="a" d="M142 46a52 52 0 1 0 32 92 42 42 0 1 1-32-92Z"/><path d="M46 188q14-10 28 0t28 0 28 0 28 0 28 0"/><path d="M64 62l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM188 58l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>',
    sun: '<path class="a" d="M66 168a54 54 0 0 1 108 0"/><path d="M120 92V70M80 110 66 96M160 110l14-14M54 146H36M186 146h18"/><path d="M34 168h172M50 194q35-14 70 0t70 0"/>',
    lotus: '<path class="a" d="M120 66c-16 22-16 54 0 72 16-18 16-50 0-72Z"/><path d="M118 140c-28-4-46-26-48-52 26 4 42 24 48 52ZM122 140c28-4 46-26 48-52-26 4-42 24-48 52Z"/><path d="M116 142c-32 4-56-8-68-28 26-6 50 4 68 28ZM124 142c32 4 56-8 68-28-26-6-50 4-68 28Z"/><path d="M62 170q14-8 29 0t29 0 29 0 29 0"/><path d="M90 192q15-7 30 0t30 0"/>',
    mirror: '<circle class="a" cx="112" cy="96" r="52"/><circle cx="112" cy="96" r="40"/><path d="M150 134l38 58"/><path d="M98 100q14 14 28 0M100 84h0M124 84h0"/><path d="M176 52l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>',
    coins: '<ellipse cx="82" cy="190" rx="26" ry="8"/><path d="M56 190v-14M108 190v-14"/><ellipse cx="82" cy="176" rx="26" ry="8"/><path d="M56 176v-14M108 176v-14"/><ellipse cx="82" cy="162" rx="26" ry="8"/><ellipse cx="150" cy="190" rx="26" ry="8"/><path d="M124 190v-14M176 190v-14"/><ellipse cx="150" cy="176" rx="26" ry="8"/><path d="M124 176v-14M176 176v-14"/><ellipse cx="150" cy="162" rx="26" ry="8"/><path d="M124 162v-14M176 162v-14"/><ellipse cx="150" cy="148" rx="26" ry="8"/><circle class="a" cx="118" cy="84" r="30"/><path d="M108 72h20M108 82h20M112 72q14 0 14 10t-14 10l16 14"/>',
    plane: '<path class="a" d="M44 118 198 60l-64 130-22-50Z"/><path d="M112 140 198 60"/><path d="M112 140v26l14-14"/>',
    house: '<path d="M58 202v-84l62-50 62 50v84Z"/><path class="a" d="M106 202v-40h28v40"/><path d="M76 134h24v24H76ZM142 134h24v24h-24Z"/><path d="M150 92V72h14v32"/><path d="M157 64q-7-10 2-18t0-16"/><path d="M30 202h180"/>',
    palette: '<path d="M68 172c-30-30-10-92 52-92 60 0 80 52 50 70-14 10-20-10-34 0-16 10 4 40-26 40-16 0-30-8-42-18Z"/><circle class="a" cx="96" cy="112" r="8"/><circle cx="126" cy="100" r="8"/><circle cx="156" cy="114" r="8"/><circle cx="86" cy="146" r="8"/><path d="M150 62l50-32M150 62l-8 14 12-4Z"/>',
    shield: '<path d="M120 46l60 20v46c0 48-28 76-60 92-32-16-60-44-60-92V66Z"/><path d="M120 62l44 15v36c0 36-20 58-44 72"/><path class="a" d="M94 124l18 18 34-38"/>',
    rings: '<circle cx="100" cy="136" r="40"/><circle cx="142" cy="136" r="40"/><path class="a" d="M128 80l6-10h16l6 10-14 16Z"/><path class="a" d="M128 80h28"/><path d="M166 64l7-7M171 82h9M118 64l-6-6"/>',
    boat: '<path class="a" d="M66 150h108l-16 26H82Z"/><path d="M120 150V58l50 82ZM120 70l-36 70h36"/><path d="M24 190q16-10 32 0t32 0 32 0 32 0 32 0 32 0"/>',
    road: '<path d="M86 214l28-82M154 214l-28-82"/><path d="M120 206v-12M120 182v-10M120 162v-8M120 146v-6"/><path d="M38 132h164"/><path d="M38 132q44-34 82-6 38-30 82 6"/><circle class="a" cx="158" cy="78" r="18"/>',
    stairs: '<path d="M34 204h40v-32h40v-32h40v-32h40V76"/><path class="a" d="M194 76V36l24 9-24 9"/><circle cx="94" cy="130" r="7"/><path d="M94 137v18M94 143l-9 7M94 143l10-5M94 155l-7 17M94 155l7 17"/>',
    basket: '<path d="M58 140h124l-16 62H74Z"/><path d="M66 162h108M72 182h96M98 140v62M120 140v62M142 140v62"/><circle cx="92" cy="122" r="18"/><circle class="a" cx="124" cy="112" r="21"/><circle cx="156" cy="124" r="17"/><path d="M124 91q6-14 18-14-4 12-18 14"/>',
    birds: '<path class="a" d="M84 176a36 36 0 0 1 72 0"/><path d="M40 176h160M62 194h42M124 194h54M88 210h64"/><path d="M114 92q10-10 20 0 10-10 20 0M150 64q7-8 14 0 7-8 14 0M76 112q8-8 16 0 8-8 16 0"/>',
    kundali: '<path d="M40 40h160v160H40Z"/><path class="a" d="M40 40l160 160M200 40 40 200M120 40l80 80-80 80-80-80Z"/><circle cx="120" cy="84" r="4"/><circle cx="78" cy="120" r="4"/><circle cx="160" cy="150" r="4"/><circle cx="92" cy="176" r="4"/>',
    leaf: '<path class="a" d="M60 186C60 110 120 56 188 52c0 76-52 130-128 134Z"/><path d="M60 186 160 84M96 150h34M120 124h30M80 166l-4-28"/>'
  };
  var HOUSE = ["", "mirror", "coins", "plane", "house", "palette", "shield", "rings", "boat", "road", "stairs", "basket", "birds"];
  var PLANET = {Sun: "sun", Moon: "moon", Mars: "mountain", Mercury: "book", Jupiter: "tree", Venus: "vase", Saturn: "hourglass", Rahu: "kite", Ketu: "lotus"};
  var TINT = ["blush", "butter", "mint", "sky"];
  function ink(src) {
    return src.replace(/<path([^>]*?) d="([^"]+)"\/>/g, function (m, a, d) {
      return d.split(/(?=M)/).map(function (p) { return '<path' + a + ' d="' + p.trim() + '"/>'; }).join("");
    }).replace(/<(path|circle|ellipse|rect|line)\b/g, '<$1 pathLength="100"');
  }
  function draw(name, tint, cls) {
    var t = tint || TINT[(name.length) % 4];
    return '<svg class="art ' + (cls || "") + '" viewBox="0 0 240 240" aria-hidden="true"><circle class="blob" cx="122" cy="128" r="96" style="fill:var(--' + t + ')"/><g class="ink" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + ink(P[name] || P.leaf) + '</g></svg>';
  }
  return {draw: draw, house: function (h, t, c) { return draw(HOUSE[h], t, c); }, planet: function (k, t, c) { return draw(PLANET[k], t, c); }, P: P};
})();
