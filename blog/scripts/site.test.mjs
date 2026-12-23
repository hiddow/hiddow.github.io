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

test('更新感知推理文章保留正文、原始来源、兼容地址及 RSS GUID', async () => {
  const post = await html('update-aware-reasoning/index.html');
  assert.match(post, /事件到底发生了什么/);
  assert.match(post, /openai\.com\/safety-alignment\/update-aware-reasoning/);
  assert.match(post, /x\.com\/MicahCarroll\/status\/2134781958031086029/);
  assert.equal(await html('posts/update-aware-reasoning/index.html'), post);
  assert.equal(await html('update-aware-reasoning.html'), post);
  assert.match(await html('rss.xml'), /<guid>https:\/\/hiddow\.github\.io\/update-aware-reasoning\/<\/guid>/);
});

test('Addy Osmani 译文包含全部八个章节、来源与完整结语', async () => {
  const post = await html('posts/critical-thinking-when-agents-do-the-work/index.html');
  assert.equal([...post.matchAll(/<section class="sec"/g)].length, 8);
  assert.match(post, /href="https:\/\/x\.com\/addyosmani\/status\/2117512471930167377"/);
  assert.match(post, /独立思考，提出更好的问题，为最终结果负起责任。/);
  assert.match(post, /href="\/"[^>]*>← 返回 IfShare/);
  assert.doesNotMatch(post, /校对一下这个翻译|\*\*/);
});
