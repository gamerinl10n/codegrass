const height = 188;
const tileEdge = "M0 0 24 2 17 9 -7 7Z";

const terrain = {
  light: {
    grass: ["#86C864", "#7CC15E", "#90CE6C", "#78BD5B"],
    meadow: ["#B0D788", "#B5DA8F", "#ACD586"],
    moss: "#80AC5F", soil: "#AC8059", soilShade: "#8E6449", turf: "#6F9950",
    trunk: "#76543B", pine: ["#315D47", "#4F8861", "#83B97A"],
    oak: ["#35712D", "#76B632", "#B6E348"],
    cherry: ["#AF697F", "#E5A4B3", "#FFE1DC"],
    maple: ["#923F36", "#C86348", "#EDA172"],
    gold: ["#99672F", "#D6A94F", "#F9E5A3"],
    flower: ["#FFF1A4", "#FFF6DB", "#F6B3A9"],
  },
  dark: {
    grass: ["#5B8E55", "#538750", "#61955B", "#50834D"],
    meadow: ["#496B49", "#4D704B", "#456847"],
    moss: "#456D4A", soil: "#79593F", soilShade: "#5E4439", turf: "#395E45",
    trunk: "#D19865", pine: ["#244A3B", "#387053", "#6BA674"],
    oak: ["#234F31", "#589632", "#A4D851"],
    cherry: ["#935A73", "#D390A6", "#F6CDD2"],
    maple: ["#823D39", "#BC5946", "#E99268"],
    gold: ["#926332", "#CFA052", "#F6DE9C"],
    flower: ["#FFDB7A", "#F5E5C9", "#F09DA7"],
  },
};

function pine(colors) {
  const [shadow, mid, light] = colors.pine;
  return `<path d="M-1.5 0v-8h3v8z" fill="${colors.trunk}"/>
  <path d="M0-29 6-19 4-19 9-12 7-12 12-5Q0 1-12-5L-7-12H-9L-4-19H-6Z" fill="${shadow}"/>
  <path d="M0-29v26Q-7-3-12-5L-7-12H-9L-4-19H-6Z" fill="${mid}"/>
  <path d="M0-29 6-19Q0-16-6-19Z" fill="${light}"/>
  <path d="M-7-12Q-3-10 0-11L0-8Q-5-8-9-10Z" fill="${light}" opacity=".56"/>`;
}

const stages = [
  [1, "sprout"], [3, "sapling"], [6, "oak"], [9, "pine"],
  [19, "cherry"], [29, "maple"], [Infinity, "gold"],
];

function treeArt(colors) {
  const { trunk, oak, cherry, maple, gold } = colors;
  const branches = `<path d="M0 0V-15M0-5Q-6-8-7-14M0-7Q6-9 7-15" fill="none" stroke="${trunk}" stroke-width="2.6"/>`;
  return {
    sprout: sprout(colors),
    sapling: `<path d="M0 0V-13M0-5L-5-10M0-6L5-10" fill="none" stroke="${trunk}" stroke-width="1.8"/>
      <path fill="${oak[0]}" d="M-4-9Q-10-8-10-14Q-4-14-4-9M4-9Q4-14 10-14Q10-8 4-9"/>
      <path fill="${oak[1]}" d="M0-12Q-5-17 2-19Q5-14 0-12"/>`,
    oak: `${branches}
      <path fill="${oak[0]}" d="M-8-8A6 6 0 0 1-8-20A8 8 0 0 1 8-20A6 6 0 1 1 6-8Q0-5-8-8"/>
      <circle fill="${oak[1]}" cy="-19" r="8"/><circle fill="${oak[1]}" cx="-7" cy="-14" r="5"/>
      <path fill="${oak[2]}" d="M-7-19Q-6-28 4-25Q1-19-7-19"/>`,
    pine: pine(colors),
    cherry: `${branches}
      <path fill="${cherry[0]}" d="M-14-13Q-17-20-9-21Q0-32 10-21Q18-20 14-13Q10-9 6-12Q0-10-5-13Q-11-8-14-13"/>
      <path fill="${cherry[1]}" d="M-15-16Q-16-22-10-22Q-9-28-4-26Q1-32 6-26Q12-27 11-22Q17-22 14-16Q9-13 6-17Q1-13-4-17Q-10-12-15-16"/>
      <path fill="${cherry[2]}" d="M-11-21Q-9-26-5-24Q-2-30 3-26Q4-21-3-22Q-6-18-11-21M-10-2h4v2h-4M5 0h3v2H5M8-4h3v2H8"/>`,
    maple: `${branches}
      <path fill="${maple[0]}" d="M0-10L-12-8-10-13-16-17-12-18-14-24-6-21-5-27-2-25 1-31 5-22 12-26 11-20 16-19 11-14 14-11 6-12 5-8Z"/>
      <path fill="${maple[1]}" d="M-12-14L-16-17-12-18-14-24-6-21-5-27-2-25 1-31 5-22 12-26 8-18 2-17-2-12-5-16Z"/>
      <path fill="${maple[2]}" d="M-5-17L-12-20-8-21-9-25-5-23-2-27-1-21 3-20Z"/>`,
    gold: `<path fill="${trunk}" d="M-6 0Q2-8-8-14L-10-21-6-20Q-6-14 0-13L-1-24H3V-14Q9-17 8-22H12C14-10-3-10 6 0Z"/>
      <path fill="${gold[0]}" d="M-16-17Q-18-24-9-25Q0-39 9-25Q18-24 16-17Q12-13 6-17Q1-15-5-18Q-12-13-16-17"/>
      <path fill="${gold[1]}" d="M-16-20Q-16-27-9-26Q-6-34 1-32Q8-33 9-26Q16-27 16-20Q9-17 5-21Q0-18-6-22Q-10-17-16-20"/>
      <path fill="${gold[2]}" d="M-9-26Q-4-35 5-31Q3-26-9-26M-12-15l1 3 3 1-3 1-1 3-1-3-3-1 3-1ZM12-33l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>`,
  };
}

function sprout(colors) {
  return `<path d="M0 0v-6" stroke="${colors.trunk}" stroke-width="1.2"/>
  <path d="M0-4Q-6-4-5-8Q-1-8 0-4Q1-9 5-9Q6-5 0-4Z" fill="${colors.pine[0]}"/>`;
}

function meadow(colors, seed, blooming) {
  const grass = seed % 2
    ? "M0 0q-1-3-3-3m3 3q0-4 2-5m-2 5q2-2 4-2"
    : "M0 0q-2-3-4-2m4 2q0-3-1-4m1 4q1-3 4-3";
  const blooms = [
    '<path d="M2-5h4m-2-2v4" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    '<path d="M2-6 4-7 6-6 5-4H3Z" fill="currentColor"/>',
    '<circle cx="4" cy="-5.5" r="1.6" fill="currentColor"/><circle cx="7" cy="-3" r="1" fill="currentColor"/>',
  ];
  const flower = seed % blooms.length;
  return `<path d="${grass}" fill="none" stroke="${colors.turf}" stroke-width="1.2" stroke-linecap="round"/>${blooming
    ? `<g color="${colors.flower[flower]}"><path d="M2 0 4-5" stroke="${colors.turf}" stroke-width=".9"/>${blooms[flower]}</g>`
    : ""}`;
}

function tile({ x, y, index, day, clearing, leftEdge, rightEdge }, colors, trees) {
  const { date, count } = day;
  const seed = Math.imul(index + 1, 2654435761) >>> 0;
  const shades = clearing ? colors.meadow : colors.grass;
  const grass = shades[(seed >>> 16) % shades.length];
  const left = leftEdge ? `<path d="M-7 7 17 9V23L-7 21Z" fill="${colors.soilShade}"/>` : "";
  const right = rightEdge ? `<path d="M17 9 24 2V16L17 23Z" fill="${colors.soil}"/>` : "";
  const edgeGrass = [
    leftEdge ? "M-7 7 17 9v4l-3-.3-2 1-3-1.4-3 .4-4-1.1-3 .5-3-1.1-3 .1Z" : "",
    rightEdge ? "M17 9 24 2v4l-2 2-1 2-2 .8-2 2.2Z" : "",
  ].join("");
  const fringe = edgeGrass ? `<path d="${edgeGrass}" fill="${colors.moss}"/>` : "";
  const species = count > 0 ? stages.find(([max]) => count <= max)[1] : null;
  const plant = species
    ? `<g data-tree="${species}" transform="translate(8.5 6) scale(.82 1)">${trees[species]}</g>` : "";
  const groundcover = seed % 7 < (clearing ? 2 : 6)
    ? `<g transform="translate(${5 + seed % 11} 6) scale(${clearing ? .64 : .94})" opacity="${clearing ? .55 : .85}">${meadow(colors, seed, !clearing && seed % 11 === 0)}</g>`
    : "";
  const extra = !clearing && seed % 3 === 0 ? `<g transform="translate(1 5) scale(.68)">${meadow(colors, seed + 1, false)}</g>` : "";
  return `<g transform="translate(${x} ${y})"><title data-day="${date}" data-count="${count}">${date}: ${count} solved</title>${left}${right}${fringe}<path d="${tileEdge}" fill="${grass}" stroke="${colors.turf}" stroke-opacity=".22" stroke-width=".65"/>${groundcover}${extra}${plant}</g>`;
}

export function forestScene({ width, theme, palette, days, total, activeDays, title, description }) {
  const colors = terrain[theme];
  const trees = treeArt(colors);
  let left = Infinity;
  let right = -Infinity;
  let top = Infinity;
  let bottom = -Infinity;
  const columns = Math.ceil(Math.sqrt(days.length * (width >= 500 ? 3.2 : 1.6)));
  const plots = days.map((day, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    const x = col * 24 - row * 7;
    const y = col * 2 + row * 7;
    left = Math.min(left, x - 10);
    right = Math.max(right, x + 27);
    top = Math.min(top, y - 28);
    bottom = Math.max(bottom, y + 23);
    return {
      index, day,
      clearing: Math.sin(col * .55 + row * .3) + Math.cos(row * .84 - col * .22) > .15,
      x, y,
      leftEdge: index + columns >= days.length,
      rightEdge: col === columns - 1 || index === days.length - 1,
    };
  }).sort((a, b) => a.y - b.y || a.x - b.x);

  const scale = Math.min(1.62, (width - 38) / (right - left), 131 / (bottom - top));
  const translateX = width / 2 - (left + right) * scale / 2;
  const translateY = 78 - (top + bottom) * scale / 2;
  const shadowX = (left + right) / 2;
  const shadowRadius = (right - left) * .42;

  const dayCount = days.length;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="card-title card-description">
  <title id="card-title">${title}</title>
  <desc id="card-description">${description} ${activeDays} of ${dayCount} days filled.</desc>
  <defs>
    <radialGradient id="forest-sky" cx=".49" cy=".43" r=".72">
      <stop stop-color="${palette.tint}"/><stop offset="1" stop-color="${palette.background}"/>
    </radialGradient>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="12" fill="url(#forest-sky)" stroke="${palette.border}"/>
  <g aria-hidden="true">
    <path d="M24 43h17m-10 6h17M${width - 55} 105h23m-17 6h17" fill="none" stroke="${palette.muted}" opacity=".18" stroke-linecap="round"/>
    <path d="M45 92v6m-3-3h6m${width - 104} -50v6m-3-3h6" fill="none" stroke="${palette.muted}" opacity=".26" stroke-linecap="round"/>
    <g transform="translate(${translateX} ${translateY}) scale(${scale})">
      <ellipse cx="${shadowX}" cy="${bottom - 7}" rx="${shadowRadius}" ry="11" fill="${palette.muted}" opacity=".11"/>
      ${plots.map(plot => tile(plot, colors, trees)).join("\n")}
    </g>
  </g>
  <path d="M22 156H${width - 22}" stroke="${palette.border}" opacity=".85"/>
  <g font-family="system-ui, -apple-system, sans-serif" fill="${palette.muted}">
    <text x="22" y="173" font-size="12" font-weight="650">${total.toLocaleString("en-US")} solved</text>
    <text x="${width - 22}" y="173" font-size="12" font-weight="650" text-anchor="end">${activeDays} / ${dayCount} days</text>
  </g>
</svg>
`;
}
