import { articles } from '../lib/articles.mjs';

const escape = (s) => s.replace(/[<>&"']/g, (c) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
})[c]);

export function GET({ site }) {
  const items = articles.map((post) => {
    const url = new URL(post.href, site).href;
    return `<item><title>${escape(post.title)}</title><link>${escape(url)}</link><guid>${escape(url)}</guid><description>${escape(post.description)}</description><pubDate>${new Date(post.originalDate + 'T00:00:00Z').toUTCString()}</pubDate></item>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>IfShare</title><link>${escape(site.href)}</link><description>技术、产品与阅读</description><language>zh-CN</language><atom:link href="${new URL('/rss.xml', site).href}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
