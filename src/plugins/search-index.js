import fs from 'fs';
import path from 'path';

const Entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&nbsp;': ' ' };

function toText(html) {
  return html
    .replace(/<a[^>]*class="[^"]*hash-link[^"]*"[^>]*>[\s\S]*?<\/a>/g, '')
    .replace(/<\/(td|th|li|p)>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/gi, (entity) => Entities[entity] ?? '')
    .replace(/[​\s]+/g, ' ')
    .trim();
}

function toSummary(html) {
  const cleaned = html
    .replace(/<table[\s\S]*?<\/table>/g, '')
    .replace(/<pre[\s\S]*?<\/pre>/g, '')
    .replace(/<figure[\s\S]*?<\/figure>/g, '')
    .replace(/<div[^>]*class="[^"]*admonition[^"]*"[^>]*>[\s\S]*?<\/div>/g, '');
  const paragraphs = [...cleaned.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
    .map((m) => toText(m[1]))
    .filter((line) => line.length >= 8 && !/^[※注]/.test(line));
  if (paragraphs.length > 0) return paragraphs[0];
  const items = [...cleaned.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)]
    .map((m) => toText(m[1]))
    .filter((line) => line.length >= 6);
  return items[0] ?? '';
}

function readMetaDescription(html) {
  const match =
    html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) ??
    html.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/i);
  return match ? toText(match[1]) : '';
}

function listHtmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return listHtmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

// ビルドした各ページの本文を見出しごとに分け、サイドバーの検索窓とリンクプレビューが読む索引（search-index.json）を書き出す
export default function searchIndex() {
  return {
    name: 'search-index',
    async postBuild({ outDir, baseUrl }) {
      const entries = [];
      for (const file of listHtmlFiles(path.join(outDir, 'docs'))) {
        const html = fs.readFileSync(file, 'utf8');
        const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1];
        if (!article) continue;
        const body = article.replace(/<nav[\s\S]*?<\/nav>/g, '').replace(/<button[\s\S]*?<\/button>/g, '');
        const title = toText(body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
        const description = readMetaDescription(html);
        const route = path.relative(outDir, file).replace(/\\/g, '/').replace(/(\/index)?\.html$/, '');
        const url = baseUrl + route;
        const parts = body.split(/<h[23][^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/);
        const introHtml = parts[0].replace(/<h1[\s\S]*?<\/h1>/, '');
        entries.push({
          page: title,
          heading: '',
          url,
          text: toText(introHtml),
          summary: description || toSummary(introHtml),
        });
        for (let i = 1; i < parts.length; i += 3) {
          const sectionSummary = toSummary(parts[i + 2]);
          entries.push({
            page: title,
            heading: toText(parts[i + 1]),
            url: `${url}#${parts[i]}`,
            text: toText(parts[i + 2]),
            summary: sectionSummary || description,
          });
        }
      }
      fs.writeFileSync(path.join(outDir, 'search-index.json'), JSON.stringify(entries));
    },
  };
}
