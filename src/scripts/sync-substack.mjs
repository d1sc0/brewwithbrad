import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SETTINGS_PATH = path.join(__dirname, '../content/site-settings.json');
const OUTPUT_PATH = path.join(__dirname, '../data/substack.json');

function decodeHtmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tagName) {
  const regex = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? decodeHtmlEntities(match[1]) : '';
}

function parseRssItems(xml, limit = 10) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const itemXml of itemMatches.slice(0, limit)) {
    const title = extractTag(itemXml, 'title');
    const link = extractTag(itemXml, 'link');
    const pubDate = extractTag(itemXml, 'pubDate');
    const rawDesc = extractTag(itemXml, 'description');
    const excerpt =
      rawDesc.length > 180 ? `${rawDesc.slice(0, 177).trimEnd()}...` : rawDesc;

    if (title && link) {
      items.push({ title, link, pubDate, excerpt });
    }
  }

  return items;
}

async function main() {
  if (!fs.existsSync(SETTINGS_PATH)) {
    console.log('sync-substack: site-settings.json not found, skipping.');
    return;
  }

  const settings = JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
  const substackUrl = (settings.substackUrl || '').trim().replace(/\/+$/, '');

  if (!substackUrl || !substackUrl.startsWith('http')) {
    console.log('sync-substack: substackUrl is not configured yet, keeping empty feed.');
    fs.writeFileSync(
      OUTPUT_PATH,
      JSON.stringify({ lastSynced: null, substackUrl: '', posts: [] }, null, 2) + '\n',
      'utf8',
    );
    return;
  }

  const feedUrl = substackUrl.endsWith('/feed') ? substackUrl : `${substackUrl}/feed`;

  try {
    const res = await fetch(feedUrl, {
      headers: { 'User-Agent': 'brewwithbrad-site-builder/1.0' },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${feedUrl}`);
    }

    const xml = await res.text();
    const posts = parseRssItems(xml, 12);

    fs.writeFileSync(
      OUTPUT_PATH,
      JSON.stringify(
        {
          lastSynced: new Date().toISOString(),
          substackUrl,
          posts,
        },
        null,
        2,
      ) + '\n',
      'utf8',
    );
    console.log(`sync-substack: synced ${posts.length} posts from ${feedUrl}`);
  } catch (err) {
    console.warn(`sync-substack: failed to fetch feed (${err.message}). Keeping existing cache.`);
  }
}

main();
