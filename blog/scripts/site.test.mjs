import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { articles } from '../src/lib/articles.mjs';

const html = (path) => readFile(new URL('../dist/' + path, import.meta.url), 'utf8');
test('首页与 RSS 都指向实际存在的文章', async () => {
  const home = await html('index.html');
  const rss = await html('rss.xml');
  assert.match(home, /<html lang="zh-CN"/);
  for (const post of articles) {
    const page = await html(post.href.slice(1) + 'index.html');
    assert.ok(home.includes(`href="${post.href}"`));
    assert.ok(rss.includes('https://hiddow.github.io' + post.href));
    assert.ok(page.includes(post.title));
  }
});
test('AI 长文原有内容、图表、出处和返回链接保持完整', async () => {
  const article = await html('posts/ai-10x-in-2027/index.html');
  assert.equal([...article.matchAll(/<section\b/g)].length, 24);
  assert.equal([...article.matchAll(/class="chart"/g)].length, 3);
  assert.match(article, /<table>/);
  assert.match(article, /href="\.\.\/\.\.\/"/);
  assert.match(article, /href="https:\/\/blog\.eladgil\.com\/p\/ai-10x-in-2027"/);
  assert.match(article, /href="https:\/\/x\.com\/eladgil\/status\/2133665154470683001"/);
  assert.doesNotMatch(article, /href="\[/);
  assert.match(await html('404.html'), /返回首页/);
});
