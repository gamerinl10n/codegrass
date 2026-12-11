const height = 188;
const tileEdge = "M0 0 24 2 17 9 -7 7Z";

const terrain = {
  light: {
    grass: ["#86C864", "#7CC15E", "#90CE6C", "#78BD5B"],
    meadow: ["#B0D788", "#B5DA8F", "#ACD586"],
    moss: "#80AC5F", soil: "#AC8059", soilShade: "#8E6449", turf: "#6F9950",
    trunk: "#76543B", pine: ["#315D47", "#4F8861", "#83B97A"],
    flower: ["#FFF1A4", "#FFF6DB", "#F6B3A9"],
  },
  dark: {
    grass: ["#5B8E55", "#538750", "#61955B", "#50834D"],
    meadow: ["#496B49", "#4D704B", "#456847"],
    moss: "#456D4A", soil: "#79593F", soilShade: "#5E4439", turf: "#395E45",
    trunk: "#D19865", pine: ["#244A3B", "#387053", "#6BA674"],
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

function treeHeight(count) {
  if (count === 1) return .28;
  if (count <= 3) return .48 + (count - 2) * .08;
  if (count <= 6) return .71 + (count - 4) * .055;
  return 1.16 - .18 / (1 + (count - 7) / 5);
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
  const plant = count === 1 ? `<g transform="translate(8.5 6)">${trees.sprout}</g>`
    : count > 1 ? `<g transform="translate(8.5 6) scale(.86 ${treeHeight(count)})">${trees.pine}</g>` : "";
  const groundcover = seed % 7 < (clearing ? 2 : 6)
    ? `<g transform="translate(${5 + seed % 11} 6) scale(${clearing ? .64 : .94})" opacity="${clearing ? .55 : .85}">${meadow(colors, seed, !clearing && seed % 11 === 0)}</g>`
    : "";
  const extra = !clearing && seed % 3 === 0 ? `<g transform="translate(1 5) scale(.68)">${meadow(colors, seed + 1, false)}</g>` : "";
  return `<g transform="translate(${x} ${y})"><title data-day="${date}" data-count="${count}">${date}: ${count} solved</title>${left}${right}${fringe}<path d="${tileEdge}" fill="${grass}" stroke="${colors.turf}" stroke-opacity=".22" stroke-width=".65"/>${groundcover}${extra}${plant}</g>`;
}

export function forestScene({ width, theme, palette, days, total, activeDays, title, description }) {
  const colors = terrain[theme];
  const trees = { pine: pine(colors), sprout: sprout(colors) };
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
