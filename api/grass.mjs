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
  // A longer calendar window ending on the same day covers a shorter one.
  for (const span of Object.values(periods)) {
    if (span < weeks) continue;
    const key = JSON.stringify([handle, end, span]);
    const cached = cache.get(key);
    if (cached && cached.expires > Date.now()) {
      cache.delete(key);
      cache.set(key, cached);
      return cached.days;
    }
    if (cached) cache.delete(key);
  }
  const key = JSON.stringify([handle, end, weeks]);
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
    if (query.getAll('handle').length !== 1 || !/^[a-zA-Z0-9_]{1,32}$/.test(handle)) {
      return error('Provide a solved.ac handle using ?handle=your_handle.', 400);
    }
    const options = {
      theme: query.get('theme') ?? 'light',
      color: query.get('color') ?? 'mint',
      size: query.get('size') ?? 'full',
      style: query.get('style') ?? 'classic',
    };
    const period = query.get('period') ?? (options.size === 'half' ? '6m' : '1y');
    const allowed = { theme: ['light', 'dark'], color: colors, size: ['full', 'half'], period: Object.keys(periods), style: styles };
    for (const [name, choices] of Object.entries(allowed)) {
      const value = name === 'period' ? period : options[name];
      if (query.getAll(name).length > 1 || !choices.includes(value)) {
        return error(`Invalid ${name}. Choose from: ${choices.join(', ')}.`, 400);
      }
    }
    if (!process.env.SOLVED_CLIENT_ID || !process.env.SOLVED_CLIENT_SECRET) {
      return error('Codegrass is awaiting server configuration.', 503);
    }

    try {
      const end = calendarDate.format(new Date());
      const weeks = periods[period];
      const days = await activityFor(handle, end, weeks);
      const svg = render({ handle, days, end, weeks, ...options });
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
