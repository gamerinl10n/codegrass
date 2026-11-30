const dayMs = 86_400_000;
const dateKey = time => new Date(time).toISOString().slice(0, 10);

export class SolvedActivityError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function fetchDailyActivity(handle, end, weeks, {
  clientId = process.env.SOLVED_CLIENT_ID,
  clientSecret = process.env.SOLVED_CLIENT_SECRET,
  request = fetch,
  signal,
  rangeCache,
} = {}) {
  if (!clientId || !clientSecret) {
    throw new Error('Set SOLVED_CLIENT_ID and SOLVED_CLIENT_SECRET for --handle mode.');
  }
  const last = new Date(end + 'T00:00:00Z');
  const start = +last - (last.getUTCDay() + (weeks - 1) * 7) * dayMs;
  const days = new Map();
  const window = 31 * dayMs;
  for (let cursor = start; cursor <= +last;) {
    const from = dateKey(cursor);
    // Align cached ranges so overlapping cards can reuse complete blocks across days.
    const boundary = rangeCache ? (Math.floor(cursor / window) + 1) * window : cursor + window;
    const rangeEnd = Math.min(+last, boundary - dayMs);
    const to = dateKey(rangeEnd);
    const key = JSON.stringify([handle, from, to]);
    cursor = rangeEnd + dayMs;
    const cached = await rangeCache?.get(key);
    if (cached) {
      for (const [day, count] of cached) days.set(day, count);
      continue;
    }
    const url = new URL('/api/v4/users/' + encodeURIComponent(handle) + '/activity/days', 'https://solved.ac');
    url.search = new URLSearchParams({ from, to }).toString();
    let response;
    const requestTimeout = AbortSignal.timeout(15_000);
    try {
      response = await request(url, {
        headers: { accept: 'application/json', 'x-client-id': clientId, 'x-client-secret': clientSecret },
        redirect: 'error',
        signal: signal ? AbortSignal.any([requestTimeout, signal]) : requestTimeout,
      });
    } catch {
      throw new Error('Could not reach the solved.ac API.');
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error('solved.ac rejected the app credentials or access to this activity.');
    }
    if (response.status === 404) throw new SolvedActivityError('solved.ac user was not found.', 404);
    if (response.status === 429) throw new SolvedActivityError('solved.ac API rate limit reached. Try again later.', 429);
    if (!response.ok) throw new Error('solved.ac API returned HTTP ' + response.status + '.');

    const payload = await response.json().catch(() => null);
    if (payload?.from !== from || payload.to !== to || !Array.isArray(payload.days)) {
      throw new Error('Unexpected activity response from solved.ac.');
    }
    const entries = [];
    for (const entry of payload.days) {
      const { day, solvedCount } = entry ?? {};
      if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)
        || !Number.isFinite(Date.parse(day)) || dateKey(Date.parse(day)) !== day
        || day < from || day > to || days.has(day)
        || !Number.isSafeInteger(solvedCount) || solvedCount < 0) {
        throw new Error('Invalid daily activity in solved.ac response.');
      }
      days.set(day, solvedCount);
      entries.push([day, solvedCount]);
    }
    await rangeCache?.set(key, entries, rangeEnd < +last - 2 * dayMs ? 7 * 86400 : 3600);
  }
  return days;
}
