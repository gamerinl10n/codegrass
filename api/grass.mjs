import { getCache } from '@vercel/functions';
import { colors, render, styles } from '../render.mjs';
import { fetchDailyActivity, SolvedActivityError } from '../solved.mjs';

const hourMs = 60 * 60 * 1000;
const calendarDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });
const cache = new Map();
const inFlight = new Map();
const periods = { '3m': 13, '6m': 26, '1y': 53 };
const cacheOptions = { namespace: 'codegrass-activity-v1' };
const rangeCache = {
  async get(key) {
    try {
      const value = await getCache(cacheOptions).get(key);
      return Array.isArray(value) ? value : null;
    } catch {
      return null;
    }
  },
  async set(key, entries, ttl) {
    try {
      await getCache(cacheOptions).set(key, entries, { ttl });
    } catch {
      // Cache availability should not determine whether the card can render.
    }
  },
};

function error(message, status, headers = {}) {
  return new Response(message + '\n', {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

async function activityFor(handle, end, weeks) {
  const key = JSON.stringify([handle, end, weeks]);
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) return cached.days;
  if (inFlight.has(key)) return inFlight.get(key);
  if (inFlight.size >= 8) throw new SolvedActivityError('Too many active lookups.', 429);

  const pending = fetchDailyActivity(handle, end, weeks, { signal: AbortSignal.timeout(20_000), rangeCache })
    .then(days => {
      cache.delete(key);
      cache.set(key, { days, expires: Date.now() + hourMs });
      if (cache.size > 128) cache.delete(cache.keys().next().value);
      return days;
    })
    .finally(() => inFlight.delete(key));
  inFlight.set(key, pending);
  return pending;
}

export default {
  async fetch(request) {
    if (request.method !== 'GET') return error('Use GET.', 405, { Allow: 'GET' });

    const query = new URL(request.url).searchParams;
    const handle = query.get('handle');
    const theme = query.get('theme') ?? 'light';
    if (query.getAll('handle').length !== 1 || !/^[a-zA-Z0-9_]{1,32}$/.test(handle)) {
      return error('Provide a solved.ac handle using ?handle=your_handle.', 400);
    }
    if (query.getAll('theme').length > 1 || !['light', 'dark'].includes(theme)) {
      return error('Theme must be light or dark.', 400);
    }
    const color = query.get('color') ?? 'mint';
    if (query.getAll('color').length > 1 || !colors.includes(color)) {
      return error('Color must be one of: ' + colors.join(', ') + '.', 400);
    }
    const size = query.get('size') ?? 'full';
    const period = query.get('period') ?? (size === 'half' ? '6m' : '1y');
    if (query.getAll('size').length > 1 || !['full', 'half'].includes(size)) {
      return error('Size must be full or half.', 400);
    }
    if (query.getAll('period').length > 1 || !Object.hasOwn(periods, period)) {
      return error('Period must be 3m, 6m, or 1y.', 400);
    }
    const style = query.get('style') ?? 'classic';
    if (query.getAll('style').length > 1 || !styles.includes(style)) {
      return error('Style must be one of: ' + styles.join(', ') + '.', 400);
    }
    if (!process.env.SOLVED_CLIENT_ID || !process.env.SOLVED_CLIENT_SECRET) {
      return error('Codegrass is awaiting server configuration.', 503);
    }

    try {
      const end = calendarDate.format(new Date());
      const weeks = periods[period];
      const days = await activityFor(handle, end, weeks);
      const svg = render({ handle, days, end, weeks, theme, color, size, style });
      return new Response(svg, {
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=600',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    } catch (cause) {
      if (cause instanceof SolvedActivityError && cause.status === 404) {
        return error('solved.ac user was not found.', 404);
      }
      if (cause instanceof SolvedActivityError && cause.status === 429) {
        return error('Codegrass is busy. Try again later.', 503, { 'Retry-After': '60' });
      }
      return error('Could not load solved.ac activity.', 502);
    }
  },
};
