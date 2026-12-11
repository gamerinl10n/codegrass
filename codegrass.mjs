#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { colors, defaultStyle, render, styles } from './render.mjs';
import { fetchDailyActivity } from './solved.mjs';

const usage = 'Usage: node codegrass.mjs (--input activity.json | --handle username) [--output codegrass.svg] [--theme light|dark] [--size full|half] [--style STYLE] [--color COLOR] [--weeks 1..53] [--end YYYY-MM-DD]';

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value;
}

function parseDays(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('days must be an object mapping YYYY-MM-DD dates to counts.');
  }
  const days = new Map(Object.entries(input));
  for (const [date, count] of days) {
    if (!validDate(date) || !Number.isSafeInteger(count) || count < 0) {
      throw new Error(`Invalid activity entry for ${JSON.stringify(date)}.`);
    }
  }
  return days;
}

try {
  const { values } = parseArgs({
    options: {
      input: { type: 'string' },
      handle: { type: 'string' },
      output: { type: 'string', default: 'codegrass.svg' },
      theme: { type: 'string', default: 'light' },
      weeks: { type: 'string' },
      size: { type: 'string' },
      style: { type: 'string', default: defaultStyle },
      color: { type: 'string', default: 'mint' },
      end: { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) {
    console.log(usage);
  } else {
    if (Boolean(values.input) === Boolean(values.handle)) throw new Error(usage);
    if (values.size !== undefined && !['full', 'half'].includes(values.size)) throw new Error('--size must be full or half.');
    if (!styles.includes(values.style)) throw new Error('Unknown --style.');
    if (!colors.includes(values.color)) throw new Error('Unknown --color.');
    const weekValue = values.weeks ?? (values.size === 'half' ? '26' : '53');
    const weeks = Number(weekValue);
    if (!/^\d+$/.test(weekValue) || weeks < 1 || weeks > 53) {
      throw new Error('--weeks must be a whole number from 1 to 53.');
    }
    if (!['light', 'dark'].includes(values.theme)) throw new Error('--theme must be light or dark.');

    const activity = values.input ? JSON.parse(await readFile(values.input, 'utf8')) : { handle: values.handle };
    const handle = activity?.handle;
    if (typeof handle !== 'string' || !/^[a-zA-Z0-9_]{1,32}$/.test(handle)) {
      throw new Error('handle must contain 1 to 32 letters, digits or underscores.');
    }
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
    const end = values.end ?? activity.end ?? today;
    if (!validDate(end) || end < '0002-01-01') throw new Error('Invalid end date. Use YYYY-MM-DD.');
    const days = values.handle ? await fetchDailyActivity(handle, end, weeks) : parseDays(activity.days);
    await writeFile(values.output, render({ handle, days, end, weeks, theme: values.theme, style: values.style, color: values.color, size: values.size }));
    console.log(`Wrote ${values.output}`);
  }
} catch (error) {
  console.error(`codegrass: ${error.message}`);
  process.exitCode = 1;
}
