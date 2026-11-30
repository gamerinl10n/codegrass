const halfTileWidth = 23;
const halfTileHeight = 10;
const height = 169;
const tileEdge = "M0 0 23 10 0 20 -23 10Z";

const terrain = {
  light: {
    grass: ["#B5DB82", "#A5D47D", "#BEDF91", "#9FCC76"],
    moss: "#80AC5F", soil: "#AC8059", soilShade: "#8E6449", turf: "#6F9950",
    trunk: "#76543B", pine: ["#315D47", "#4F8861", "#83B97A"],
    oak: ["#3D7352", "#6BA465", "#A9CD77"], stone: "#E0D6B4",
    flower: ["#FFF1A4", "#FFF6DB", "#F6B3A9"],
  },
  dark: {
    grass: ["#608652", "#577E51", "#668B5D", "#577952"],
    moss: "#456D4A", soil: "#79593F", soilShade: "#5E4439", turf: "#395E45",
    trunk: "#D19865", pine: ["#244A3B", "#387053", "#6BA674"],
    oak: ["#315D47", "#559466", "#91BB6A"], stone: "#B8AB8A",
    flower: ["#FFDB7A", "#F5E5C9", "#F09DA7"],
  },
};

function plotCoordinates(count) {
  const points = [];
  // Fill the right and forward edges of each square before opening the next one.
  for (let ring = 0; points.length < count; ring++) {
    for (let row = 0; row <= ring && points.length < count; row++) {
      points.push([ring, row]);
    }
    for (let col = ring - 1; col >= 0 && points.length < count; col--) {
      points.push([col, ring]);
    }
  }
  return points;
}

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

function flowers(colors, seed) {
  const bloom = colors.flower[seed % colors.flower.length];
  return `<path d="M0 0q1-3 1-5M1 0q3-2 4-3M0-1q-2-2-3-2" fill="none" stroke="${colors.turf}" stroke-width=".9" stroke-linecap="round"/>
  <circle cx="1" cy="-5" r="1.5" fill="${bloom}"/><circle cx="5" cy="-3" r="1.1" fill="${bloom}"/>`;
}

function tile(plot, colors) {
  const { x, y, depth, index, activity } = plot;
  const grass = colors.grass[index % colors.grass.length];
  const dirtLeft = `M-23 10 0 20V${20 + depth}L-23 ${10 + depth}Z`;
  const dirtRight = `M0 20 23 10V${10 + depth}L0 ${20 + depth}Z`;
  const texture = index % 2
    ? `<path d="m-10 12 3-1 3 1-3 1zm17-7 3 1-3 1-3-1zM6 15l3-1 2 1-3 1z" fill="${colors.moss}" opacity=".5"/>`
    : `<path d="m-13 10 4-1 4 1-4 1zm20 3 4-1 3 1-4 1z" fill="${colors.moss}" opacity=".52"/>`;
  const ground = `<path d="${dirtLeft}" fill="${colors.soilShade}"/>
  <path d="${dirtRight}" fill="${colors.soil}"/>
  <path d="M-23 11 0 21 23 11v2L0 23-23 13Z" fill="${colors.turf}"/>
  <path d="M-16 16l5 2m4 2 3 1m10-1 5-2m4-2 3-1" fill="none" stroke="${colors.trunk}" stroke-linecap="round" opacity=".5"/>
  <path d="${tileEdge}" fill="${grass}" stroke="${colors.moss}" stroke-width=".45" stroke-linejoin="round"/>
  <path d="M-21 10 0 1l21 9" fill="none" stroke="#fff" stroke-width=".65" opacity=".27"/>
  ${texture}`;

  let decoration = "";
  const offset = index % 2 ? 3 : -3;
  if (activity) {
    const treeSize = Math.min(1.18, .66 + Math.log2(activity.solved + 1) * .115);
    const tree = index % 3 === 0 ? pine(colors) : oak(colors);
    const companion = activity.solved >= 5
      ? `<g transform="translate(12 11) scale(.46)">${pine(colors)}</g>`
      : `<g transform="translate(12 12)">${flowers(colors, index)}</g>`;
    const extra = activity.solved >= 10
      ? `<g transform="translate(-12 12)">${flowers(colors, index + 1)}</g>` : "";
    decoration = `<ellipse cx="${offset + 1}" cy="12" rx="8" ry="3" fill="${colors.turf}" opacity=".24"/>
    <g transform="translate(${offset} 11) scale(${treeSize})">${tree}</g>${companion}${extra}`;
  } else if (index % 2 === 0) {
    decoration = `<g transform="translate(-4 13)">${flowers(colors, index)}</g>
    <path d="m5 9 4-2 5 2-3 2-5 0z" fill="${colors.stone}" stroke="${colors.moss}" stroke-width=".55"/>`;
  } else {
    decoration = `<path d="M-8 12q-7-3-3-5h8q6 0 8-3l6 2q-2 4-9 4h-8q-3 0 1 2Z" fill="${colors.stone}" opacity=".82"/>`;
  }

  return `<g transform="translate(${x} ${y})">${ground}${decoration}</g>`;
}

export function forestScene({ width, theme, palette, weeks, total, activeDays, dayCount, title, description }) {
  const colors = terrain[theme];
  const points = plotCoordinates(weeks.length + 3);
  const plots = points.map(([col, row], index) => {
    const activity = weeks[index - 3];
    const elevation = activity ? Math.min(3, Math.floor((activity.streak - 1) / 2)) * 4 : 0;
    return {
      index,
      order: col + row,
      x: (col - row) * halfTileWidth,
      y: (col + row) * halfTileHeight - elevation,
      depth: 9 + elevation,
      activity,
    };
  }).sort((a, b) => a.order - b.order || a.x - b.x);

  const left = Math.min(...plots.map(plot => plot.x)) - halfTileWidth;
  const right = Math.max(...plots.map(plot => plot.x)) + halfTileWidth;
  const top = Math.min(...plots.map(plot => plot.y - (plot.activity ? 28 : 0)));
  const bottom = Math.max(...plots.map(plot => plot.y + 20 + plot.depth));
  const scale = Math.min(1.62, (width - 62) / (right - left), 113 / (bottom - top));
  const translateX = width / 2 - (left + right) * scale / 2;
  const translateY = 69 - (top + bottom) * scale / 2;
  const shadowX = (left + right) / 2;
  const shadowRadius = (right - left) * .42;

  const trackX = width - 211;
  const trackWidth = 110;
  const filled = trackWidth * activeDays / dayCount;
  const progress = filled > 0
    ? `<rect x="${trackX}" y="147" width="${filled.toFixed(3)}" height="8" rx="4" fill="${palette.levels[4]}"/>`
    : "";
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
  <path d="M22 137H${width - 22}" stroke="${palette.border}" opacity=".85"/>
  <g font-family="system-ui, -apple-system, sans-serif" fill="${palette.muted}">
    <text x="22" y="154" font-size="12" font-weight="650">${total.toLocaleString("en-US")} solved</text>
    <text x="${width - 22}" y="154" font-size="12" font-weight="650" text-anchor="end">${activeDays} / ${dayCount} days</text>
  </g>
  <rect x="${trackX}" y="147" width="${trackWidth}" height="8" rx="4" fill="${palette.levels[0]}" stroke="${palette.border}" stroke-width=".6"/>
  ${progress}
</svg>
`;
}
