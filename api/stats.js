/**
 * BUKAN BOT — Upstash Redis Live Analytics Endpoint (/api/stats)
 * Melacak secara terpisah & akurat (global, per kategori, & per produk/item):
 * - visits    (kunjungan)
 * - views     (dilihat)
 * - copies    (disalin)
 * - downloads (diunduh)
 *
 * Env variables di Vercel:
 *   UPSTASH_REDIS_REST_URL
 *   UPSTASH_REDIS_REST_TOKEN
 */

const VALID_CATS = ['mvp', 'prompts', 'kode', 'video', 'skill', 'prd'];
const SAFE_ITEM_RE = /^[a-zA-Z0-9._-]{1,96}$/;

function arrayToObj(arr) {
  const out = {};
  if (!Array.isArray(arr)) return out;
  for (let i = 0; i < arr.length; i += 2) {
    out[arr[i]] = Number(arr[i + 1] || 0);
  }
  return out;
}

export default async function handler(req, res) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (!url || !token) {
    return res.status(200).json({ configured: false });
  }

  const pipeline = async (commands) => {
    const r = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(commands)
    });
    if (!r.ok) throw new Error(`Upstash HTTP ${r.status}`);
    return r.json();
  };

  try {
    if (req.method === 'POST') {
      const body = typeof req.body === 'string'
        ? JSON.parse(req.body || '{}')
        : (req.body || {});
      const type = String(body.type || '').toLowerCase();
      const cat = VALID_CATS.includes(body.category) ? body.category : '';
      const rawItem = typeof body.item === 'string' ? body.item.trim() : '';
      const item = SAFE_ITEM_RE.test(rawItem) ? rawItem : '';

      const cmds = [];
      if (type === 'visit') {
        cmds.push(['HINCRBY', 'bukanbot:totals', 'visits', '1']);
      } else if (type === 'view') {
        cmds.push(['HINCRBY', 'bukanbot:totals', 'views', '1']);
        if (cat) cmds.push(['HINCRBY', 'bukanbot:cat:views', cat, '1']);
        if (item) cmds.push(['HINCRBY', 'bukanbot:item:views', item, '1']);
      } else if (type === 'copy') {
        cmds.push(['HINCRBY', 'bukanbot:totals', 'copies', '1']);
        if (cat) cmds.push(['HINCRBY', 'bukanbot:cat:copies', cat, '1']);
        if (item) cmds.push(['HINCRBY', 'bukanbot:item:copies', item, '1']);
      } else if (type === 'download') {
        cmds.push(['HINCRBY', 'bukanbot:totals', 'downloads', '1']);
        if (cat) cmds.push(['HINCRBY', 'bukanbot:cat:downloads', cat, '1']);
        if (item) cmds.push(['HINCRBY', 'bukanbot:item:downloads', item, '1']);
      }

      if (cmds.length) {
        await pipeline(cmds);
      }
    }

    const results = await pipeline([
      ['HGETALL', 'bukanbot:totals'],
      ['HGETALL', 'bukanbot:cat:views'],
      ['HGETALL', 'bukanbot:cat:copies'],
      ['HGETALL', 'bukanbot:cat:downloads'],
      ['HGETALL', 'bukanbot:item:views'],
      ['HGETALL', 'bukanbot:item:copies'],
      ['HGETALL', 'bukanbot:item:downloads'],
      ['GET', 'bukanbot:visits'],
      ['GET', 'bukanbot:downloads']
    ]);

    const totals = arrayToObj(results[0]?.result);
    const catViews = arrayToObj(results[1]?.result);
    const catCopies = arrayToObj(results[2]?.result);
    const catDownloads = arrayToObj(results[3]?.result);
    const itemViews = arrayToObj(results[4]?.result);
    const itemCopies = arrayToObj(results[5]?.result);
    const itemDownloads = arrayToObj(results[6]?.result);
    const legacyVisits = Number(results[7]?.result || 0);
    const legacyDownloads = Number(results[8]?.result || 0);

    const categories = {};
    VALID_CATS.forEach((c) => {
      categories[c] = {
        views: Number(catViews[c] || 0),
        copies: Number(catCopies[c] || 0),
        downloads: Number(catDownloads[c] || 0)
      };
    });

    const itemKeys = new Set([
      ...Object.keys(itemViews),
      ...Object.keys(itemCopies),
      ...Object.keys(itemDownloads)
    ]);
    const items = {};
    itemKeys.forEach((k) => {
      items[k] = {
        views: Number(itemViews[k] || 0),
        copies: Number(itemCopies[k] || 0),
        downloads: Number(itemDownloads[k] || 0)
      };
    });

    return res.status(200).json({
      configured: true,
      visits: Number(totals.visits || 0) + legacyVisits,
      views: Number(totals.views || 0),
      copies: Number(totals.copies || 0),
      downloads: Number(totals.downloads || 0) + legacyDownloads,
      categories,
      items
    });
  } catch (err) {
    return res.status(200).json({ configured: false });
  }
}
