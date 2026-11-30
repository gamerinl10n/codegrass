import { forestScene } from "./forest.mjs";

const mint = {
  light: {
    background: "#F4FBF8", tint: "#DCF4ED", panel: "#FFFFFF", border: "#98DDCA",
    muted: "#42685F",
    levels: ["#E8F2EE", "#B5E7D9", "#70CCB4", "#309D8B", "#0F665D"],
  },
  dark: {
    background: "#101D1D", tint: "#183530", panel: "#132524", border: "#31554D",
    muted: "#A1C6BB",
    levels: ["#223B37", "#20564D", "#2E8474", "#50BAA5", "#8CE2CC"],
  },
};

const palettes = {
  mint,
  blue: {
    light: {
    background: "#F3F8FF", tint: "#DEECFF", panel: "#FFFFFF", border: "#A8C7ED",
    muted: "#335B80", levels: ["#E7EFFB","#BCD9FD","#79B4F1","#4189D2","#1D5C99"],
    },
    dark: {
    background: "#112032", tint: "#192F49", panel: "#13273B", border: "#34516D",
    muted: "#A9C9E8", levels: ["#223A53","#23486C","#32689D","#529DDB","#9AD0FF"],
    },
  },
  violet: {
    light: {
    background: "#FAF7FF", tint: "#EDE2FC", panel: "#FFFFFF", border: "#D2BBEE",
    muted: "#624882", levels: ["#F0EAF8","#DBCBF4","#B79BE5","#8B65C4","#633A9C"],
    },
    dark: {
    background: "#20182C", tint: "#302040", panel: "#291C38", border: "#574369",
    muted: "#CCB9E3", levels: ["#352845","#4F346A","#745498","#AA83D6","#D6B8FF"],
    },
  },
  rose: {
    light: {
    background: "#FFF6F8", tint: "#FBE1E9", panel: "#FFFFFF", border: "#EBB6C8",
    muted: "#784459", levels: ["#F8E9EE","#F3C5D6","#E892B1","#CC557E","#A62D5B"],
    },
    dark: {
    background: "#2A1922", tint: "#402331", panel: "#33202B", border: "#694050",
    muted: "#E1B0C2", levels: ["#422B37","#66354B","#984E6D","#D87097","#FFA5C8"],
    },
  },
  amber: {
    light: {
    background: "#FFFAEF", tint: "#FBECCB", panel: "#FFFFFF", border: "#E9CB8D",
    muted: "#6A522F", levels: ["#F6EEDF","#F0D9A3","#E9B860","#C8842A","#945717"],
    },
    dark: {
    background: "#281E13", tint: "#3B2B16", panel: "#322416", border: "#645033",
    muted: "#DDC198", levels: ["#3D3021","#65451F","#96682B","#D39945","#FFD487"],
    },
  },
  slate: {
    light: {
    background: "#F5F7FA", tint: "#E5EAF1", panel: "#FFFFFF", border: "#B8C5D4",
    muted: "#495B70", levels: ["#EBEFF4","#D0DAE6","#9EB1C8","#6C86A4","#465F7D"],
    },
    dark: {
    background: "#191F29", tint: "#252F3D", panel: "#202834", border: "#465569",
    muted: "#B6C4D6", levels: ["#303B4B","#425269","#5E7492","#849DBD","#B5CCED"],
    },
  },
};

export const colors = Object.freeze(Object.keys(palettes));

const dayMs = 86_400_000;
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const escapeXml = value => String(value)
  .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "\uFFFD")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const dateKey = date => date.toISOString().slice(0, 10);

function level(count) {
  if (count >= 10) return 4;
  if (count >= 5) return 3;
  if (count >= 2) return 2;
  return count > 0 ? 1 : 0;
}

export const styles = Object.freeze(["classic", "garden", "block-garden", "forest"]);

const plants = [
  '<rect x="1" y="1" width="8" height="8" rx="2.5"/>',
  '<path d="M1.5 8.8C1.7 4.2 4.7 2 9 1.5C8.9 5.9 6.2 8.7 1.5 8.8Z"/>',
  '<path opacity=".72" d="M5 8C1.8 8 .5 5.9 .5 3C3.2 3.1 5.1 4.8 5 8Z"/><path d="M4.5 9C4.2 4.8 6 2 9.5 1C9.7 5 7.9 7.6 5.4 8.6V9.5H4.5Z"/>',
  '<path opacity=".68" d="M5 8.8C2 8.8 .3 7.1 .3 4.3C3 4.4 4.6 6 5 8.8ZM5 8.8C5.4 6 7 4.4 9.7 4.3C9.7 7.1 8 8.8 5 8.8Z"/><path d="M4.5 9.5V6C2.8 4.1 3.3 2.3 5 .5C6.7 2.3 7.2 4.1 5.5 6V9.5Z"/>',
  '<path opacity=".68" d="M5 9.5C2.7 9.5 1.2 8.5 .7 6.8C2.8 6.8 4.1 7.8 5 9.5ZM5 9.5C5.9 7.8 7.2 6.8 9.3 6.8C8.8 8.5 7.3 9.5 5 9.5Z"/><path fill-rule="evenodd" d="M5 1.4C6.2-.1 8.1.9 7.9 2.6C9.7 2.8 9.9 4.8 8.2 5.5C8.8 7.1 7 8.2 5.7 7L5.5 9.5H4.5L4.3 7C3 8.2 1.2 7.1 1.8 5.5C.1 4.8.3 2.8 2.1 2.6C1.9.9 3.8-.1 5 1.4ZM6 4.1a1 1 0 1 0-2 0a1 1 0 1 0 2 0Z"/>',
];

function plant(x, y, width, palette, intensity, label = "") {
  const fill = intensity === 0 ? palette.levels[0] : palette.levels[4];
  return `<g transform="translate(${x} ${y}) scale(${width / 10} 1)" fill="${fill}">${label}${plants[intensity]}</g>`;
}

const blockGrowth = [
  "",
  "",
  '<path d="M4 6V3H3V2H5V3H7V4H5V6Z"/>',
  '<path d="M2 6V4H1V3H3V6ZM5 6V2H6V3H7V6ZM8 6V3H9V6Z"/>',
  '<path d="M1 6V4H2V3H3V6ZM5 6V2H6V6ZM8 6V4H9V6Z"/><path fill="#FFD477" d="M5 0H6V1H7V2H6V3H5V2H4V1H5Z"/>',
];

function block(x, y, width, palette, intensity, label = "") {
  const tile = intensity === 0
    ? `<path fill="${palette.levels[0]}" d="M0 3H10V10H0Z"/><path fill="#A78059" opacity=".24" d="M0 7H10V10H0ZM2 5H4V6H2ZM7 4H8V5H7Z"/>`
    : `<path fill="#A78059" d="M0 6H10V10H0Z"/><path fill="#745538" d="M0 9H10V10H0ZM2 7H4V8H2ZM7 8H9V9H7Z"/><path fill="${palette.levels[4]}" d="M0 4H10V7H7V8H6V7H3V8H2V7H0Z"/><path fill="${palette.levels[3]}" d="M0 4H10V5H0Z"/>${blockGrowth[intensity]}`;
  return `<g transform="translate(${x} ${y}) scale(${width / 10} 1)" fill="${palette.levels[4]}" shape-rendering="crispEdges">${label}${tile}</g>`;
}

export function render({handle, days, end, weeks = 53, theme = "light", color = "mint", size, style = "classic"}) {
  if (!Object.hasOwn(palettes, color)) throw new RangeError("Unknown card color.");
  const themes = palettes[color];
  if (!Object.hasOwn(themes, theme)) throw new RangeError("Theme must be light or dark.");
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 53) {
    throw new RangeError("Weeks must be an integer from 1 to 53.");
  }
  const lastDay = new Date(`${end}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(end) || Number.isNaN(+lastDay) || dateKey(lastDay) !== end) {
    throw new RangeError("End must be a calendar date in YYYY-MM-DD form.");
  }

  if (!styles.includes(style)) throw new RangeError("Unknown card style.");
  const forest = style === "forest";
  const weekly = forest ? Array(weeks).fill(0) : null;
  const drawTile = style === "garden" ? plant : style === "block-garden" ? block : null;
  const palette = themes[theme];
  const calendarStart = +lastDay - dayMs * (lastDay.getUTCDay() + (weeks - 1) * 7);
  const start = forest && weeks === 53 ? +lastDay - 364 * dayMs : calendarStart;
  const width = size === "half" ? 380 : size === "full" ? 760 : Math.max(392, 71 + weeks * 13);
  const step = Math.min(13, Math.floor((width - 71) / weeks));
  const cellWidth = step - 3;
  const gridX = 52;
  const gridY = 40;
  const cells = [];
  const months = [];
  let lastMonth = -1;
  let lastMonthLabelX = -Infinity;
  let total = 0n;
  let activeDays = 0;

  for (let timestamp = start, offset = 0; timestamp <= +lastDay; timestamp += dayMs, offset++) {
    const day = new Date(timestamp);
    const date = dateKey(day);
    const count = days.get(date) ?? 0;
    if (!Number.isSafeInteger(count) || count < 0) throw new RangeError("Daily counts must be nonnegative safe integers.");
    const x = gridX + Math.floor(offset / 7) * step;
    const y = gridY + day.getUTCDay() * 13;
    total += BigInt(count);
    if (count > 0) activeDays++;
    if (weekly) {
      const week = Math.floor((timestamp - calendarStart) / (7 * dayMs));
      weekly[week] = Math.min(100, weekly[week] + count);
      continue;
    }

    const month = day.getUTCMonth();
    if (month !== lastMonth) {
      if (x - lastMonthLabelX >= 29 && x + 25 <= width - 15) {
        months.push(`<text x="${x}" y="31">${monthNames[month]}</text>`);
        lastMonthLabelX = x;
      }
      lastMonth = month;
    }

    const label = `<title>${date}: ${count} solved</title>`;
    const intensity = level(count);
    cells.push(drawTile ? drawTile(x, y, Math.min(10, step - 1), palette, intensity, label) : `<rect x="${x}" y="${y}" width="${cellWidth}" height="10" rx="${Math.min(3, cellWidth / 2)}" fill="${palette.levels[intensity]}">${label}</rect>`);
  }

  const summary = `${total.toLocaleString("en-US")} solved · ${activeDays} active days`;
  const title = `${escapeXml(handle)} · problem-solving activity`;
  if (weekly) {
    const growth = [];
    let streak = 0;
    for (const [index, solved] of weekly.entries()) {
      streak = solved ? streak + 1 : 0;
      if (solved) growth.push({ solved, streak, date: dateKey(new Date(Math.max(start, calendarStart + index * 7 * dayMs))) });
    }
    return forestScene({
      width, theme, palette, weeks: growth, total, activeDays, dayCount: (+lastDay - start) / dayMs + 1, title,
      description: `${summary} from ${dateKey(new Date(start))} through ${end}. ${growth.length} active ${growth.length === 1 ? "week" : "weeks"}.`,
    });
  }
  const legendX = width - 143;
  const legend = palette.levels.map((color, i) =>
    drawTile ? drawTile(legendX + 29 + i * 13, 145, 10, palette, i) : `<rect x="${legendX + 27 + i * 13}" y="145" width="10" height="10" rx="3" fill="${color}"/>`,
  ).join("");
  const weekLabels = [["Mon", 1], ["Wed", 3], ["Fri", 5]].map(([label, row]) =>
    `<text x="22" y="${gridY + row * 13 + 9}">${label}</text>`,
  ).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="169" viewBox="0 0 ${width} 169" role="img" aria-labelledby="card-title card-description">
  <title id="card-title">${title}</title>
  <desc id="card-description">${summary} from ${dateKey(new Date(start))} through ${end}. ${drawTile ? "Growth stages" : "Color intensities"}: 0, 1, 2 to 4, 5 to 9, and 10 or more problems.</desc>
  <defs>
    <linearGradient id="surface" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${palette.tint}"/>
      <stop offset=".65" stop-color="${palette.background}"/>
    </linearGradient>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="168" rx="12" fill="url(#surface)" stroke="${palette.border}"/>
  <rect x="12.5" y="12.5" width="${width - 25}" height="118" rx="10" fill="${palette.panel}" stroke="${palette.border}"/>
  <g font-family="system-ui, -apple-system, sans-serif">
    <g font-size="11" font-weight="500" fill="${palette.muted}">
      ${months.join("")}${weekLabels}
      <text x="22" y="153" font-size="12" font-weight="650">${summary}</text>
      <text x="${legendX}" y="153">Less</text>
      <text x="${legendX + 97}" y="153">More</text>
    </g>
    ${cells.join("\n    ")}
    ${legend}
  </g>
</svg>
`;
}
