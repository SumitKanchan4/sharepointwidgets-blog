import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import TurndownService from 'turndown';

const XML_PATH = './blogger-export.xml';
const OUT_DIR = './src/content/blog';

// Map messy Blogger labels into 8 clean pillars
const CATEGORY_RULES = [
  { pillar: 'AI & Agents', match: ['ai', 'copilot', 'chatbot', 'qnamaker', 'agent', 'llm'] },
  { pillar: 'Azure & Identity', match: ['azure', 'oauth', 'saml', 'sso', 'federated', 'openid', 'mfa', 'keyvault', 'secret', 'clientid', 'identity', 'certificate', 'authentication', 'authorization', 'token'] },
  { pillar: 'SPFx & Dev', match: ['spfx', 'react', 'gulp', 'npm', 'package', 'sppkg', 'webpart', 'extension', 'propertypane', 'sp-core-library', 'vs code'] },
  { pillar: 'Power Platform', match: ['power', 'flow', 'automate', 'canvas', 'bi', 'nintex', 'workflow', 'connector', 'apply to each'] },
  { pillar: 'PowerShell & PnP', match: ['powershell', 'pnp', 'csom', 'runbook', 'script', 'sharegate', 'migration'] },
  { pillar: 'Modern JS / TypeScript', match: ['javascript', 'typescript', 'js', 'jquery', 'angular', 'node', 'ecma', 'arrow', 'destructuring', 'spread', 'regex', 'regular expression', 'json'] },
  { pillar: 'Troubleshooting', match: ['error', 'debug', 'debu', 'warn', 'troubleshoot', 'threshold', 'failed', 'issue', 'limit'] },
  { pillar: 'SharePoint Online', match: ['sharepoint', 'spo', 'o365', 'list', 'library', 'formatting', 'view', 'hero', 'page', 'site', 'rest', '2013', '2010', '2019'] },
];

function mapCategories(rawLabels = []) {
  const labels = (Array.isArray(rawLabels) ? rawLabels : [rawLabels]).map(String);
  const matched = new Set();

  for (const label of labels) {
    const low = label.toLowerCase();
    for (const rule of CATEGORY_RULES) {
      if (rule.match.some((kw) => low.includes(kw))) {
        matched.add(rule.pillar);
        break;
      }
    }
  }
  return matched.size > 0 ? Array.from(matched) : ['SharePoint Online'];
}

function getBloggerPermalink(entry, title, pubDate) {
  // 1. Google Takeout often stores exact path in blogger:filename (e.g. /2025/05/slug.html)
  if (entry['blogger:filename']) {
    const fn = String(entry['blogger:filename']).trim();
    return fn.startsWith('/') ? fn : `/${fn}`;
  }
  // 2. Fallback to alternate <link> tag
  if (entry.link) {
    const links = Array.isArray(entry.link) ? entry.link : [entry.link];
    const alt = links.find((l) => l && l['@_rel'] === 'alternate' && l['@_href']);
    if (alt) {
      try {
        return new URL(alt['@_href']).pathname;
      } catch {}
    }
  }
  // 3. Last-resort slug from date + title
  const [y, m] = pubDate.split('-');
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `/${y}/${m}/${slug}.html`;
}

const xmlData = fs.readFileSync(XML_PATH, 'utf-8');
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
const parsed = parser.parse(xmlData);

const turndown = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
const entries = parsed.feed?.entry || [];

fs.mkdirSync(OUT_DIR, { recursive: true });

let count = 0;
for (const entry of entries) {
  // Match Google Takeout's Blogger format
  const type = String(entry['blogger:type'] || '').toUpperCase();
  const status = String(entry['blogger:status'] || '').toUpperCase();
  if (type !== 'POST' || status !== 'LIVE') continue;

  const title = (entry.title?.['#text'] || entry.title || 'Untitled').toString().trim();
  const rawDate = entry.published || entry['blogger:created'] || entry.updated || '2020-01-01';
  const pubDate = new Date(rawDate).toISOString().split('T')[0];

  const permalink = getBloggerPermalink(entry, title, pubDate);
  const htmlContent = entry.content?.['#text'] || entry.content || '';
  const markdownBody = turndown.turndown(String(htmlContent));

  const categories = Array.isArray(entry.category) ? entry.category : entry.category ? [entry.category] : [];
  const rawTags = categories
    .map((c) => c?.['@_term'] || c)
    .filter((t) => typeof t === 'string' && !t.includes('schemas.google.com'));

  const cleanCategories = mapCategories(rawTags);
  const slug = path.basename(permalink, '.html').replace(/[^a-zA-Z0-9-_]/g, '-') || `post-${count}`;
  const safeTitle = title.replace(/"/g, '\\"');

  const frontmatter = [
    '---',
    `title: "${safeTitle}"`,
    `pubDate: "${pubDate}"`,
    `description: "${safeTitle}"`,
    `permalink: "${permalink}"`,
    `categories: [${cleanCategories.map((c) => `"${c}"`).join(', ')}]`,
    '---',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(OUT_DIR, `${slug}.md`), frontmatter + markdownBody, 'utf-8');
  count++;
}

console.log(`Migrated ${count} live posts into ${OUT_DIR}`);