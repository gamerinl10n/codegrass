export const snow = {
  light: {
    grass: ["#D2E6F3", "#C7DDED", "#DCECF7", "#CDDFEF"],
    meadow: ["#F4FBFF", "#E7F3FC", "#EFF6FF"],
    moss: "#EEF8FF", soil: "#9AB6D1", soilShade: "#7895B4", turf: "#8DAAC4",
    trunk: "#644F55", pine: ["#174556", "#247071", "#509994"],
    bark: "#FDFDF8", frost: "#FFFFFF", ice: "#678FC6", violet: "#51498D",
    sky: "#C4DEFA", star: "#FFF6CC",
  },
  dark: {
    grass: ["#465F80", "#3F5678", "#506C8D", "#445E83"],
    meadow: ["#6280A1", "#58779B", "#6A87A8"],
    moss: "#8AAACE", soil: "#364B72", soilShade: "#24375A", turf: "#273D5C",
    trunk: "#302D42", pine: ["#102C40", "#185063", "#3A828A"],
    bark: "#D4E6FD", frost: "#C4E7FF", ice: "#8DDDFC", violet: "#443679",
    sky: "#222D54", star: "#FFF0BD",
  },
};

export function snowdrift(colors, seed) {
  if (seed % 4 === 0) return `<path d="M0 0l-3-3m3 3v-5m0 5 3-2" stroke="${colors.trunk}" fill="none"/>`;
  return `<path fill="${colors.soil}" d="M-5 0Q0-5 5 0Q1 2-5 0"/>
    <path fill="${colors.frost}" d="M-5 0Q-2-6 3-1Z"/>`;
}

export function winterTrees(colors, sprout, pine) {
  const { trunk, bark, frost, ice, violet, star } = colors;
  const fork = `<path fill="none" stroke="${trunk}" stroke-width="1.7" stroke-linecap="round"
    d="M0 0L-1-10 1-20M0-6L-7-11-9-17M-7-11L-12-12M-1-10L6-13 9-19M6-13L12-15M0-14L-4-17-4-21"/>`;
  const crystal = `<path fill="${star}" d="M0-4L1-1 4 0 1 1 0 4-1 1-4 0-1-1Z"/>`;
  return {
    sprout,
    bare: fork,
    birch: `<path stroke="${trunk}" stroke-width="1.5" fill="none" d="M0-8L-8-15-9-21M-8-15L-13-17M1-14L9-19 10-25M9-19L13-20M1-20L-5-24-5-27"/>
      <path fill="${bark}" stroke="#556583" d="M-3 0L1-28 2-28 2 0Z"/>
      <path stroke="#36445B" stroke-width="1.6" d="M-2-4h3M2-9H0M-1-13h2M2-18H0M0-22h1"/>`,
    pine,
    snowpine: `${pine}
      <path fill="${colors.soil}" d="M0-31L7-19 3-18 10-11 6-10 12-5 5-4 0-6-5-4-12-5-6-11-10-11-4-18-7-19Z"/>
      <path fill="${colors.pine[0]}" d="M-6-19Q0-16 6-19L3-15H-4ZM-9-11Q0-8 9-11L5-7H-6Z"/>
      <path fill="${frost}" d="M0-31L7-20 3-21 0-19-3-21-7-20ZM-4-17L0-15 4-17 10-12 4-13 0-11-5-13-10-12ZM-7-10L0-8 7-10 12-6 5-7 0-5-5-7-12-6Z"/>`,
    star: `${fork}
      <path fill="${violet}" d="M-13-13L-10-24-5-19 0-30 5-20 12-24 10-13 4-15 0-10-5-16Z"/>
      <path fill="${ice}" d="M-13-13L-10-24-6-16ZM-5-19L0-30 2-17 0-12ZM5-20L12-24 8-15Z"/>
      <g transform="translate(0 -24)">${crystal}</g><g transform="translate(10 -16) scale(.75)">${crystal}</g>`,
    planetaria: `<path fill="${trunk}" d="M-6 0Q0-6-5-11L-12-18-8-18-2-14 0-26 3-15 12-21 9-15Q0-9 5 0Z"/>
      <ellipse cy="-22" rx="15" ry="11" fill="${violet}" opacity=".9"/>
      <path fill="${ice}" opacity=".64" d="M-14-18Q-5-17 1-27Q6-34 12-28Q7-27 3-21Q-6-11-14-18"/>
      <ellipse cy="-22" rx="19" ry="4.5" transform="rotate(-24 0 -22)" fill="none" stroke="${frost}" stroke-width="1.2"/>
      <path d="M-10-22L-4-27 3-21 9-26" stroke="${star}" fill="none"/>
      <g fill="${star}"><circle cx="-10" cy="-22" r="1.5"/><circle cx="-4" cy="-27" r="1.8"/><circle cx="9" cy="-26" r="1.5"/></g>
      <g transform="translate(3 -21)">${crystal}</g><g transform="translate(-12 -12) scale(.7)">${crystal}</g>`,
  };
}
