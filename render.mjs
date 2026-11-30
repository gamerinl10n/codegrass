const themes = {
  light: {
    background: "#F4FBF8", tint: "#DCF4ED", panel: "#FFFFFF", border: "#98DDCA",
    text: "#163B34", muted: "#42685F", accent: "#0F766E",
    levels: ["#E8F2EE", "#B5E7D9", "#70CCB4", "#309D8B", "#0F665D"],
  },
  dark: {
    background: "#101D1D", tint: "#183530", panel: "#132524", border: "#31554D",
    text: "#E5F8F1", muted: "#A1C6BB", accent: "#8CE2CC",
    levels: ["#223B37", "#20564D", "#2E8474", "#50BAA5", "#8CE2CC"],
  },
};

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

export function render({handle, days, end, weeks = 53, theme = "light"}) {
  if (!Object.hasOwn(themes, theme)) throw new RangeError("Theme must be light or dark.");
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 53) {
    throw new RangeError("Weeks must be an integer from 1 to 53.");
  }
  const lastDay = new Date(`${end}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(end) || Number.isNaN(+lastDay) || dateKey(lastDay) !== end) {
    throw new RangeError("End must be a calendar date in YYYY-MM-DD form.");
  }

  const palette = themes[theme];
  const start = +lastDay - dayMs * (lastDay.getUTCDay() + (weeks - 1) * 7);
  const width = Math.max(392, 75 + weeks * 13);
  const gridX = 52;
  const gridY = 108;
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
    const x = gridX + Math.floor(offset / 7) * 13;
    const y = gridY + day.getUTCDay() * 13;
    total += BigInt(count);
    if (count > 0) activeDays++;

    const month = day.getUTCMonth();
    if (month !== lastMonth) {
      if (x - lastMonthLabelX >= 29 && x + 25 <= width - 15) {
        months.push(`<text x="${x}" y="98">${monthNames[month]}</text>`);
        lastMonthLabelX = x;
      }
      lastMonth = month;
    }

    cells.push(`<rect x="${x}" y="${y}" width="10" height="10" rx="3" fill="${palette.levels[level(count)]}"><title>${date}: ${count} solved</title></rect>`);
  }

  const summary = `${total.toLocaleString("en-US")} solved · ${activeDays} active days`;
  const title = `${escapeXml(handle)} · problem-solving activity`;
  const legendX = width - 138;
  const legend = palette.levels.map((color, i) =>
    `<rect x="${legendX + 27 + i * 13}" y="215" width="10" height="10" rx="3" fill="${color}"/>`,
  ).join("");
  const weekLabels = [["Mon", 1], ["Wed", 3], ["Fri", 5]].map(([label, row]) =>
    `<text x="24" y="${gridY + row * 13 + 9}">${label}</text>`,
  ).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="242" viewBox="0 0 ${width} 242" role="img" aria-labelledby="card-title card-description">
  <title id="card-title">${title}</title>
  <desc id="card-description">${summary} from ${dateKey(new Date(start))} through ${end}. Color intensities: 0, 1, 2 to 4, 5 to 9, and 10 or more problems.</desc>
  <defs>
    <linearGradient id="surface" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${palette.tint}"/>
      <stop offset=".65" stop-color="${palette.background}"/>
    </linearGradient>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="241" rx="14" fill="url(#surface)" stroke="${palette.border}"/>
  <rect x="12.5" y="78.5" width="${width - 25}" height="122" rx="10" fill="${palette.panel}" stroke="${palette.border}"/>
  <g font-family="system-ui, -apple-system, sans-serif">
    <g fill="${palette.accent}">
      <rect x="22" y="21" width="5" height="5" rx="1.4" opacity=".48"/>
      <rect x="29" y="21" width="5" height="5" rx="1.4"/>
      <rect x="22" y="28" width="5" height="5" rx="1.4" opacity=".78"/>
      <rect x="29" y="28" width="5" height="5" rx="1.4" opacity=".6"/>
      <text x="42" y="31" font-size="10" font-weight="700" letter-spacing="1.6">CODEGRASS</text>
    </g>
    <text x="22" y="59" font-size="20" font-weight="700" fill="${palette.text}">${escapeXml(handle)}</text>
    <g font-size="10" fill="${palette.muted}">
      ${months.join("")}${weekLabels}
      <text x="22" y="223" font-size="11" font-weight="600">${summary}</text>
      <text x="${legendX}" y="223">Less</text>
      <text x="${legendX + 95}" y="223">More</text>
    </g>
    ${cells.join("\n    ")}
    ${legend}
  </g>
</svg>
`;
}
