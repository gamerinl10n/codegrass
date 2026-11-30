const themes = {
  light: {
    background: "#ffffff", border: "#d0d7de", text: "#1f2328", muted: "#57606a",
    levels: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  },
  dark: {
    background: "#0d1117", border: "#30363d", text: "#f0f6fc", muted: "#9198a1",
    levels: ["#21262d", "#0e4429", "#006d32", "#26a641", "#39d353"],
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
  const width = Math.max(360, 62 + weeks * 13);
  const gridX = 42;
  const gridY = 82;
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
      if (x - lastMonthLabelX >= 29 && x + 25 <= width - 12) {
        months.push(`<text x="${x}" y="73">${monthNames[month]}</text>`);
        lastMonthLabelX = x;
      }
      lastMonth = month;
    }

    cells.push(`<rect x="${x}" y="${y}" width="10" height="10" rx="2" fill="${palette.levels[level(count)]}"><title>${date}: ${count} solved</title></rect>`);
  }

  const summary = `${total} solved · ${activeDays} active days`;
  const title = `${escapeXml(handle)} · problem-solving activity`;
  const legendX = width - 138;
  const legend = palette.levels.map((color, i) =>
    `<rect x="${legendX + 27 + i * 13}" y="185" width="10" height="10" rx="2" fill="${color}"/>`,
  ).join("");
  const weekLabels = [["Mon", 1], ["Wed", 3], ["Fri", 5]].map(([label, row]) =>
    `<text x="12" y="${gridY + row * 13 + 9}">${label}</text>`,
  ).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="212" viewBox="0 0 ${width} 212" role="img" aria-labelledby="card-title card-description">
  <title id="card-title">${title}</title>
  <desc id="card-description">${summary} from ${dateKey(new Date(start))} through ${end}. Color intensities: 0, 1, 2 to 4, 5 to 9, and 10 or more problems.</desc>
  <rect x=".5" y=".5" width="${width - 1}" height="211" rx="10" fill="${palette.background}" stroke="${palette.border}"/>
  <g font-family="system-ui, -apple-system, sans-serif">
    <text x="16" y="29" font-size="16" font-weight="700" fill="${palette.text}">${title}</text>
    <text x="16" y="48" font-size="12" fill="${palette.muted}">${summary}</text>
    <g font-size="10" fill="${palette.muted}">${months.join("")}${weekLabels}
      <text x="${legendX}" y="194">Less</text>
      <text x="${legendX + 95}" y="194">More</text>
    </g>
    ${cells.join("\n    ")}
    ${legend}
  </g>
</svg>
`;
}
