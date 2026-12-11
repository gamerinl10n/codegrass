import { snow, snowdrift, winterTrees } from "./winter.mjs";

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

const limits = [1, 3, 6, 9, 19, 29, Infinity];
const summerSpecies = ["sprout", "sapling", "oak", "pine", "cherry", "maple", "gold"];
const winterSpecies = ["sprout", "bare", "birch", "pine", "snowpine", "star", "planetaria"];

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
    cherry: `<path fill="${trunk}" d="M-3 0Q0-5-4-8L-11-14-8-16-3-11-4-20-1-20 0-10Q6-11 9-18L11-16Q9-10 2-7Q0-4 3 0Z"/>
      <path fill="${cherry[0]}" d="M-14-12Q-18-16-13-20Q-12-24-8-23Q-6-30 1-28Q7-30 9-23Q15-24 15-19Q19-14 13-12Q9-9 6-14Q1-12-2-16Q-4-12-8-13Q-11-9-14-12Z"/>
      <path fill="${cherry[1]}" d="M-16-16Q-16-21-12-20Q-11-25-6-22Q-2-22-3-18Q-5-14-9-16Q-13-12-16-16ZM-8-24Q-7-28-4-27Q0-33 4-28Q9-29 9-24Q9-20 4-21Q0-17-4-21Q-8-20-8-24ZM3-18Q4-23 8-21Q12-25 14-20Q18-19 15-15Q12-12 10-16Q5-13 3-18Z"/>
      <path fill="${cherry[2]}" d="M-8-24Q-7-28-4-27Q0-33 4-28Q1-28 0-25Q-3-26-4-23ZM-16-17Q-16-21-12-20Q-11-25-6-22Q-9-22-10-18Q-14-19-16-17ZM5-19Q8-23 11-20Q9-17 5-19ZM-11-3Q-7-4-7-1Q-10 0-11-3ZM6 0Q7-3 10-2Q9 1 6 0ZM12-9Q15-7 12-5Z"/>`,
    maple: `<path fill="${trunk}" d="M-3 0L-1-6-10-13-8-15-2-11 1-22 3-21 2-10 10-16 11-14 2-7 2-2 4 0Z"/>
      <path fill="${maple[0]}" d="M-15-11L-12-15-17-18-12-19-15-25-7-22-6-28-3-25 1-31 5-23 12-27 11-21 16-22 14-17 17-15 11-13 13-9 6-11 4-8 0-14-6-10-6-13Z"/>
      <path fill="${maple[1]}" d="M-16-17L-12-19-15-25-8-22-9-26-3-21-5-16-12-13-10-17ZM-6-23L-6-28-3-25 1-31 5-23 12-27 9-20 4-21 0-16ZM3-16L8-20 10-18 16-22 14-17 10-14 12-12 6-13Z"/>
      <path fill="${maple[2]}" d="M-6-23L-6-28-3-25 1-31 2-24 6-24 0-19ZM-15-25L-8-22-9-26-4-20-10-19ZM6-16L11-20 10-16Z"/>`,
    gold: `<path fill="${trunk}" d="M-7 0Q-3-2-4-6Q-4-10 1-12Q-9-12-12-21L-9-22Q-6-14 0-16L-3-25 2-24 4-15Q9-16 10-22L13-20Q12-13 5-10Q0-6 7 0L1-1-1 1-3-1Z"/>
      <path fill="#492E26" opacity=".45" d="M-5 0Q-2-3-3-6Q-3-10 4-12Q-1-8 0-5Q0-2-5 0Z"/>
      <path fill="${gold[0]}" d="M-17-18Q-18-25-9-25Q-10-33 0-33Q10-34 10-25Q18-25 17-18Q12-13 5-18L6-21Q0-18-5-21L-4-18Q-11-13-17-18Z"/>
      <path fill="${gold[1]}" d="M-17-19Q-17-25-12-25Q-5-26-4-20Q-8-18-11-20Q-14-17-17-19ZM-10-24Q-9-31-5-31Q1-36 6-32Q10-31 10-25Q6-22 2-24Q-4-20-10-24ZM5-20Q7-27 13-24Q17-23 17-19Q14-17 11-20Q8-18 5-20Z"/>
      <path fill="${gold[2]}" d="M-9-27Q-4-36 5-32Q2-28-2-29Q-4-26-9-27ZM-17-21Q-15-26-9-24Q-12-21-17-21ZM7-22Q10-26 14-23Z M-11-15L-10-12-7-11-10-10-11-7-12-10-15-11-12-12ZM13-34L14-31 17-30 14-29 13-26 12-29 9-30 12-31Z"/>`,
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

function tile({ x, y, index, day, clearing, leftEdge, rightEdge }, { colors, trees, speciesByStage, cover }) {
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
  const species = count > 0 ? speciesByStage[limits.findIndex(max => count <= max)] : null;
  const plant = species
    ? `<g data-tree="${species}" transform="translate(8.5 6) scale(.82 1)">${trees[species]}</g>` : "";
  const groundcover = seed % 7 < (clearing ? 2 : 6)
    ? `<g transform="translate(${5 + seed % 11} 6) scale(${clearing ? .64 : .94})" opacity="${clearing ? .55 : .85}">${cover(colors, seed, !clearing && seed % 11 === 0)}</g>`
    : "";
  const extra = !clearing && seed % 3 === 0 ? `<g transform="translate(1 5) scale(.68)">${cover(colors, seed + 1, false)}</g>` : "";
  return `<g transform="translate(${x} ${y})"><title data-day="${date}" data-count="${count}">${date}: ${count} solved</title>${left}${right}${fringe}<path d="${tileEdge}" fill="${grass}" stroke="${colors.turf}" stroke-opacity=".22" stroke-width=".65"/>${groundcover}${extra}${plant}</g>`;
}

export function forestScene({ winter = false, width, theme, palette, days, total, activeDays, title, description }) {
  const colors = winter ? snow[theme] : terrain[theme];
  const scene = {
    colors,
    trees: winter ? winterTrees(colors, sprout(colors), pine(colors)) : treeArt(colors),
    speciesByStage: winter ? winterSpecies : summerSpecies,
    cover: winter ? snowdrift : meadow,
  };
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
      <stop stop-color="${colors.sky ?? palette.tint}"/><stop offset="1" stop-color="${palette.background}"/>
    </radialGradient>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="12" fill="url(#forest-sky)" stroke="${palette.border}"/>
  <g aria-hidden="true">${winter ? snowflakes(colors, width) : ""}
    <path d="M24 43h17m-10 6h17M${width - 55} 105h23m-17 6h17" fill="none" stroke="${palette.muted}" opacity=".18" stroke-linecap="round"/>
    <path d="M45 92v6m-3-3h6m${width - 104} -50v6m-3-3h6" fill="none" stroke="${palette.muted}" opacity=".26" stroke-linecap="round"/>
    <g transform="translate(${translateX} ${translateY}) scale(${scale})">
      <ellipse cx="${shadowX}" cy="${bottom - 7}" rx="${shadowRadius}" ry="11" fill="${palette.muted}" opacity=".11"/>
      ${plots.map(plot => tile(plot, scene)).join("\n")}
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

function snowflakes(colors, width) {
  return Array.from({ length: Math.floor(width / 12) }, (_, i) =>
    `<circle cx="${12 + (i * 137) % (width - 24)}" cy="${10 + (i * 43) % 136}" r="${i % 3 === 0 ? 1.6 : .9}" fill="${colors.frost}" opacity=".7"/>`
  ).join("");
}
