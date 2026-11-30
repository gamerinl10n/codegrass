const height = 188;
const tileEdge = "M0 0 24 2 17 9 -7 7Z";

const terrain = {
  light: {
    grass: ["#86C864", "#7CC15E", "#90CE6C", "#78BD5B"],
    meadow: ["#B0D788", "#B5DA8F", "#ACD586"],
    moss: "#80AC5F", soil: "#AC8059", soilShade: "#8E6449", turf: "#6F9950",
    trunk: "#76543B", pine: ["#315D47", "#4F8861", "#83B97A"],
    oak: ["#3D7352", "#6BA465", "#A9CD77"], stone: "#E0D6B4",
    flower: ["#FFF1A4", "#FFF6DB", "#F6B3A9"],
  },
  dark: {
    grass: ["#5B8E55", "#538750", "#61955B", "#50834D"],
    meadow: ["#496B49", "#4D704B", "#456847"],
    moss: "#456D4A", soil: "#79593F", soilShade: "#5E4439", turf: "#395E45",
    trunk: "#D19865", pine: ["#244A3B", "#387053", "#6BA674"],
    oak: ["#315D47", "#559466", "#91BB6A"], stone: "#B8AB8A",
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

function oak(colors) {
  const [shadow, mid, light] = colors.oak;
  return `<path d="M-1.8 0v-13h3v4l5-4 1 2-5 5v6z" fill="${colors.trunk}"/>
  <path d="M-12-10Q-16-16-10-20Q-11-27-3-27Q3-33 8-25Q15-25 14-17Q18-10 9-7Q2-3-3-7Q-10-5-12-10Z" fill="${shadow}"/>
  <path d="M-12-12Q-16-16-10-20Q-11-27-3-27Q3-33 8-25Q15-25 14-17Q14-11 6-12Q1-8-5-12Q-10-9-12-12Z" fill="${mid}"/>
  <path d="M-9-20Q-9-26-3-25Q2-31 7-25Q11-24 11-20Q7-17 3-20Q-2-16-8-18Z" fill="${light}"/>
  <path d="M-7-22q1-4 5-3" fill="none" stroke="#fff" opacity=".35" stroke-linecap="round"/>`;
}

function birch(colors) {
  return `<path d="M-1.4 0 -1.1-23H1.1L1.4 0Z" fill="${colors.stone}"/>
  <path d="M-1.2-4h2.5m-2.5-5h1.7m-.1-5h1" stroke="${colors.trunk}" stroke-width="1"/>
  <path d="M0-32Q10-30 9-21Q12-11 1-12Q-9-12-8-21Q-10-28 0-32Z" fill="${colors.oak[0]}"/>
  <path d="M0-31Q7-29 6-23Q8-17 1-17Q-6-17-6-23Q-7-28 0-31Z" fill="${colors.oak[2]}"/>`;
}

function cherry(colors) {
  return `<path d="M-1.5 0v-11l-4-4 1-1 4 3 5-5 1 1-4 6V0Z" fill="${colors.trunk}"/>
  <path d="M-10-13Q-15-18-9-22Q-10-28-4-27Q0-33 5-27Q11-28 12-22Q16-16 8-13Q3-9-1-12Q-5-9-10-13Z" fill="${colors.flower[2]}"/>
  <path d="M-8-19Q-8-25-3-24Q0-28 4-24Q9-25 9-20Q5-17 1-20Q-3-16-8-19Z" fill="${colors.flower[1]}" opacity=".75"/>`;
}

const trees = [pine, oak, birch, cherry];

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

function tile({ x, y, index, day, leftEdge, rightEdge }, colors) {
  const { date, count } = day;
  const seed = Math.imul(index + 1, 2654435761) >>> 0;
  const grass = count > 0 ? colors.grass[seed % colors.grass.length] : colors.meadow[(seed >>> 16) % colors.meadow.length];
  const tree = trees[(seed >>> 12) % trees.length];
  const treeScale = Math.min(1.16, .84 + Math.log2(count + 1) * .062);
  const left = leftEdge ? `<path d="M-7 7 17 9V23L-7 21Z" fill="${colors.soilShade}"/>` : "";
  const right = rightEdge ? `<path d="M17 9 24 2V16L17 23Z" fill="${colors.soil}"/>` : "";
  const edgeGrass = [
    leftEdge ? "M-7 7 17 9v4l-3-.3-2 1-3-1.4-3 .4-4-1.1-3 .5-3-1.1-3 .1Z" : "",
    rightEdge ? "M17 9 24 2v4l-2 2-1 2-2 .8-2 2.2Z" : "",
  ].join("");
  const fringe = edgeGrass ? `<path d="${edgeGrass}" fill="${colors.moss}"/>` : "";
  const plant = count > 0 ? `<g transform="translate(8.5 6) scale(${treeScale})">${tree(colors)}</g>` : "";
  const groundcover = count > 0 || seed % 7 < 5
    ? `<g transform="translate(${count ? 15 : 6 + seed % 7} 6) scale(${count ? .85 : .63})" opacity="${count ? 1 : .64}">${meadow(colors, seed, count >= 4 || (!count && seed % 11 === 0))}</g>`
    : "";
  const extra = count >= 8 ? `<g transform="translate(0 5) scale(.7)">${meadow(colors, seed + 1, true)}</g>` : "";
  return `<g transform="translate(${x} ${y})"><title>${date}: ${count} solved</title>${left}${right}${fringe}<path d="${tileEdge}" fill="${grass}" stroke="${colors.turf}" stroke-opacity=".22" stroke-width=".65"/>${groundcover}${extra}${plant}</g>`;
}

export function forestScene({ width, theme, palette, days, total, activeDays, title, description }) {
  const colors = terrain[theme];
  const columns = Math.ceil(Math.sqrt(days.length * (width >= 500 ? 3.2 : 1.6)));
  const plots = days.map((day, index) => {
    const col = index % columns;
    const row = Math.floor(index / columns);
    return {
      index, day,
      x: col * 24 - row * 7,
      y: col * 2 + row * 7,
      leftEdge: index + columns >= days.length,
      rightEdge: col === columns - 1 || index === days.length - 1,
    };
  }).sort((a, b) => a.y - b.y || a.x - b.x);

  const left = Math.min(...plots.map(plot => plot.x)) - 10;
  const right = Math.max(...plots.map(plot => plot.x)) + 27;
  const top = Math.min(...plots.map(plot => plot.y - (plot.day.count ? 33 : 0)));
  const bottom = Math.max(...plots.map(plot => plot.y + 23));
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
      ${plots.map(plot => tile(plot, colors)).join("\n")}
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
