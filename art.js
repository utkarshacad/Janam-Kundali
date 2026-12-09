var ART = (function () {
  var P = {
    kite: '<path class="a" d="M150 38 186 80 150 128 116 82Z"/><path d="M150 38v90M116 82l70-2"/><path d="M150 128c-10 18 10 26-2 44"/><path d="M143 148l9 4M152 163l-9 3"/><path d="M150 128C118 168 88 160 58 206"/><path d="M34 82h58a12 12 0 0 0-12-14 17 17 0 0 0-32 2 10 10 0 0 0-14 12Z"/><path d="M188 146q6-6 12 0 6-6 12 0M172 166q4-4 8 0 4-4 8 0"/>',
    tree: '<path d="M120 206v-76M120 156l-24-22M120 144l26-22"/><path d="M78 112a28 28 0 0 1 20-46 31 31 0 0 1 54-6 27 27 0 0 1 22 44 23 23 0 0 1-27 22H96a24 24 0 0 1-18-14Z"/><circle class="a" cx="104" cy="92" r="5"/><circle class="a" cx="138" cy="80" r="5"/><circle class="a" cx="150" cy="108" r="5"/><path d="M58 206h124"/>',
    hourglass: '<path d="M78 40h84M78 200h84"/><path d="M88 40c0 50 64 50 64 80s-64 30-64 80M152 40c0 50-64 50-64 80s64 30 64 80"/><path class="a" d="M104 72h32M120 122v34M100 190q20-24 40 0"/>',
    mountain: '<path d="M28 202 94 88l36 60 30-40 54 94Z"/><path class="a" d="M94 88V52l26 9-26 9"/><path d="M80 112l14-24 14 24-8-5-6 8-6-8Z"/><path d="M20 202h204"/>',
    vase: '<path d="M96 202c-16-20-12-52 4-62v-16h40v16c16 10 20 42 4 62Z"/><path d="M120 124c-2-26-10-40-20-56M120 124c2-26 14-42 24-60M120 124V58"/><circle class="a" cx="100" cy="62" r="10"/><circle class="a" cx="145" cy="58" r="10"/><circle class="a" cx="120" cy="48" r="9"/><path d="M110 98q-14-4-18-16 14 2 18 16M130 104q14-4 18-16-14 2-18 16"/>',
    book: '<path class="a" d="M38 172q42-22 82 0 40-22 82 0v-62q-42-22-82 0-40-22-82 0Z"/><path d="M120 110v62M56 126q22-8 46 0M56 142q22-8 46 0M138 126q22-8 46 0M138 142q22-8 46 0"/><path d="M160 36c30 22 22 62-10 72l-10 10M150 108c0-30 10-50 10-72"/>',
    moon: '<path class="a" d="M142 46a52 52 0 1 0 32 92 42 42 0 1 1-32-92Z"/><path d="M28 188q15-10 30 0t30 0 30 0 30 0 30 0 30 0"/><path d="M60 60l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM190 52l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>',
    sun: '<path class="a" d="M60 170a60 60 0 0 1 120 0"/><path d="M120 90V66M76 108 62 94M164 108l14-14M48 146H26M192 146h22"/><path d="M18 170h204M20 198q50-20 100 0t100 0"/>',
    lotus: '<circle class="a" cx="120" cy="66" r="14"/><path d="M120 80c-16 16-20 44-18 66M120 80c16 16 20 44 18 66"/><path d="M68 172c22-22 82-22 104 0-22 12-82 12-104 0Z"/><path d="M66 58a56 56 0 0 1 108 0" stroke-dasharray="2 9"/>',
    mirror: '<circle class="a" cx="112" cy="96" r="52"/><circle cx="112" cy="96" r="40"/><path d="M150 134l38 58"/><path d="M98 100q14 14 28 0M100 84h0M124 84h0"/><path d="M176 52l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>',
    coins: '<ellipse cx="80" cy="190" rx="28" ry="9"/><path d="M52 190v-14M108 190v-14"/><ellipse cx="80" cy="176" rx="28" ry="9"/><path d="M52 176v-14M108 176v-14"/><ellipse cx="80" cy="162" rx="28" ry="9"/><ellipse cx="150" cy="190" rx="28" ry="9"/><path d="M122 190v-14M178 190v-14"/><ellipse cx="150" cy="176" rx="28" ry="9"/><path d="M122 176v-14M178 176v-14"/><ellipse cx="150" cy="162" rx="28" ry="9"/><path d="M122 162v-14M178 162v-14"/><ellipse cx="150" cy="148" rx="28" ry="9"/><circle class="a" cx="118" cy="82" r="30"/><path d="M110 70h18M110 80h18M114 70q14 0 14 10t-14 10l16 14"/>',
    plane: '<path class="a" d="M38 118 204 56l-70 136-22-52Z"/><path d="M112 140 204 56"/><path d="M28 182q30-44 72-30" stroke-dasharray="3 9"/>',
    house: '<path d="M58 202v-84l62-50 62 50v84Z"/><path class="a" d="M106 202v-40h28v40"/><path d="M76 134h24v24H76ZM142 134h24v24h-24Z"/><path d="M150 92V72h14v32"/><path d="M157 64q-7-10 2-18t0-16"/><path d="M30 202h180"/>',
    palette: '<path d="M68 172c-30-30-10-92 52-92 60 0 80 52 50 70-14 10-20-10-34 0-16 10 4 40-26 40-16 0-30-8-42-18Z"/><circle class="a" cx="96" cy="112" r="8"/><circle cx="126" cy="100" r="8"/><circle cx="156" cy="114" r="8"/><circle cx="86" cy="146" r="8"/><path d="M150 62l50-32M150 62l-8 14 12-4Z"/>',
    knight: '<path d="M84 202h76M92 190h60"/><path class="a" d="M98 190c0-28 14-40 10-60-16 0-26-12-18-26l26-36 8 16c26 6 36 46 26 106"/><circle cx="112" cy="96" r="3"/><path d="M118 70l-4-14"/>',
    rings: '<circle cx="100" cy="132" r="40"/><circle cx="142" cy="132" r="40"/><path class="a" d="M128 84l8-12h14l8 12-15 16Z"/><path class="a" d="M60 64q6-12 16-4 10-8 16 4-4 10-16 18-12-8-16-18Z"/>',
    boat: '<path class="a" d="M66 150h108l-16 26H82Z"/><path d="M120 150V58l50 82ZM120 70l-36 70h36"/><path d="M24 190q16-10 32 0t32 0 32 0 32 0 32 0 32 0"/>',
    road: '<path d="M98 212l18-74M142 212l-18-74M120 206v-8M120 186v-10M120 166v-8"/><path d="M26 150l52-62 32 38 32-48 72 72"/><circle class="a" cx="174" cy="58" r="16"/>',
    stairs: '<path d="M34 204h40v-32h40v-32h40v-32h40V76"/><path class="a" d="M194 76V36l24 9-24 9"/><circle cx="96" cy="140" r="8"/><path d="M96 148v20M96 156l-10 8M96 156l10-6M96 168l-8 14M96 168l8 14"/>',
    basket: '<path d="M58 140h124l-16 62H74Z"/><path d="M66 162h108M72 182h96M98 140v62M120 140v62M142 140v62"/><circle cx="92" cy="122" r="18"/><circle class="a" cx="124" cy="112" r="21"/><circle cx="156" cy="124" r="17"/><path d="M124 91q6-14 18-14-4 12-18 14"/>',
    birds: '<path class="a" d="M40 134 192 92a11 11 0 0 1 6 20L56 150Z"/><path d="M116 114 90 70h14l46 34M130 130l-18 44h14l40-56M44 136l-8-26h10l18 20"/><path d="M40 62q8-8 16 0 8-8 16 0M150 40q6-6 12 0 6-6 12 0M176 158q5-5 10 0 5-5 10 0"/>',
    kundali: '<path d="M40 40h160v160H40Z"/><path class="a" d="M40 40l160 160M200 40 40 200M120 40l80 80-80 80-80-80Z"/><circle cx="120" cy="84" r="4"/><circle cx="78" cy="120" r="4"/><circle cx="160" cy="150" r="4"/><circle cx="92" cy="176" r="4"/>',
    leaf: '<path class="a" d="M60 186C60 110 120 56 188 52c0 76-52 130-128 134Z"/><path d="M60 186 160 84M96 150h34M120 124h30M80 166l-4-28"/>'
  };
  var HOUSE = ["", "mirror", "coins", "plane", "house", "palette", "knight", "rings", "boat", "road", "stairs", "basket", "birds"];
  var PLANET = {Sun: "sun", Moon: "moon", Mars: "mountain", Mercury: "book", Jupiter: "tree", Venus: "vase", Saturn: "hourglass", Rahu: "kite", Ketu: "lotus"};
  var TINT = ["blush", "butter", "mint", "sky"];
  function draw(name, tint, cls) {
    var t = tint || TINT[(name.length) % 4];
    return '<svg class="art ' + (cls || "") + '" viewBox="0 0 240 240" aria-hidden="true"><circle class="blob" cx="122" cy="128" r="96" style="fill:var(--' + t + ')"/><g class="ink" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.leaf) + '</g></svg>';
  }
  return {draw: draw, house: function (h, t, c) { return draw(HOUSE[h], t, c); }, planet: function (k, t, c) { return draw(PLANET[k], t, c); }, P: P};
})();
