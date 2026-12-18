import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import worker from '../worker/chat.mjs';

test('all sitemap pages have correct metadata and working internal URLs', () => {
  const read = (path) => readFileSync(path, 'utf8');
  const pages = Array.from(read('out/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), (m) => new URL(m[1]));
  assert.ok(pages.length >= 11);
  const root = pages[0];
  assert.ok(read('out/robots.txt').includes(root.href + 'sitemap.xml'));
  for (const url of pages) {
    const html = read('out/' + url.pathname.slice(root.pathname.length) + 'index.html');
    assert.ok(html.includes('rel="canonical" href="' + url.href + '"'), url.href);
    assert.ok(html.includes('property="og:url" content="' + url.href + '"'), url.href);
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const target = new URL(href, url);
      if (target.origin !== root.origin) continue;
      assert.ok(target.pathname.startsWith(root.pathname), href);
      let path = 'out/' + decodeURIComponent(target.pathname.slice(root.pathname.length));
      assert.ok(existsSync(path), path);
      if (statSync(path).isDirectory()) path += '/index.html';
      assert.ok(existsSync(path), path);
      if (target.hash) assert.ok(read(path).includes('id="' + target.hash.slice(1) + '"'), href);
    }
  }
  assert.ok(existsSync('out/share.png'));
});

test('no Groq secrets in exported client files', () => {
  for (const file of readdirSync('out', { recursive: true })) {
    if (/\.(js|html|txt|json)$/.test(file) && statSync('out/' + file).isFile()) {
      assert.ok(
        !/gsk_[a-zA-Z0-9]{20,}|NEXT_PUBLIC_GROQ_API_KEY/.test(readFileSync('out/' + file, 'utf8')),
        file,
      );
    }
  }
});
test('chat worker rejects invalid origins, missing secrets, rate limits and invalid input', async () => {
  const origin = 'https://example.com';
  const request = () =>
    new Request('https://chat.example.com', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json', 'Content-Length': '2' },
      body: '{}',
    });
  const env = { PORTFOLIO_ORIGIN: origin };
  assert.equal((await worker.fetch(request(), {})).status, 403);
  assert.equal((await worker.fetch(request(), env)).status, 503);
  env.GROQ_API_KEY = 'test';
  env.LIMITER = { limit: () => ({ success: false }) };
  assert.equal((await worker.fetch(request(), env)).status, 429);
  env.LIMITER = { limit: () => ({ success: true }) };
  assert.equal((await worker.fetch(request(), env)).status, 400);
});

import { answerFor } from '../app/assistant.mjs';
test('project questions beat generic matches and retain the topic on follow-up', () => {
  const project = {
    slug: 'yodoq-job-queue',
    name: 'YODOQ',
    link: '/projects/yodoq-job-queue',
    tags: ['Go'],
    desc: 'Job leases',
    evaluation: 'Track retries',
  };
  const reply = answerFor('How does YODOQ work?', [project]);
  assert.equal(reply.text, project.desc);
  assert.equal(reply.href, project.link);
  assert.match(answerFor(reply.suggestions[0], [project], reply.slug).text, /Go/);
  assert.equal(answerFor('Experience', [project], reply.slug).href, '/#experience');
  assert.equal(answerFor('What is your tech stack?', [project], reply.slug).href, '/#skills');
});
test('every project has an interactive simulation and the résumé is downloadable', () => {
  const html = readFileSync('out/index.html', 'utf8');
  assert.match(html, /Sameem-Qureshi-Resume.pdf/);
  assert.equal(readFileSync('out/Sameem-Qureshi-Resume.pdf').subarray(0, 4).toString(), '%PDF');
  for (const project of readdirSync('out/projects', { withFileTypes: true }).filter((item) =>
    item.isDirectory(),
  )) {
    const page = readFileSync('out/projects/' + project.name + '/index.html', 'utf8');
    assert.match(page, /id="demo"/);
    assert.match(page, /Interactive simulation/);
  }
});
test('polite questions do not match a queue lease', () => {
  const projects = [
    { slug: 'yodoq-job-queue', name: 'YODOQ' },
    {
      slug: 'docuvision-rag',
      name: 'DocuVision RAG',
      link: '/projects/docuvision-rag',
      desc: 'PDF search',
    },
  ];
  assert.equal(answerFor('Please explain DocuVision RAG', projects).text, 'PDF search');
  assert.equal(answerFor('Please show your résumé PDF', projects).href, '/#contact');
});

test('all projects have separate links to a case study, demo and source', () => {
  const home = readFileSync('out/index.html', 'utf8');
  const cards = Array.from(home.matchAll(/<article class="case-card [^"]+">([\s\S]*?)<\/article>/g));
  assert.equal(cards.length, 5);
  for (const [, card] of cards) {
    const urls = Array.from(card.matchAll(/href="([^"]+)"/g), (m) => m[1]);
    assert.equal(urls.length, 3);
    assert.equal(urls[1], urls[0] + '#demo');
    assert.match(urls[2], /^https:\/\/github.com\/sameemqureshi\//);
  }
});

test('keyboard visitors have landmarks and the 404 is readable before hydration', () => {
  const html = readFileSync('out/404.html', 'utf8');
  assert.match(html, /Page not found/);
  assert.doesNotMatch(html, /<main[^>]*opacity:0/);
  for (const file of readdirSync('out', { recursive: true })) {
    if (!file.endsWith('index.html') || file.includes('404') || file.includes('_not-found')) continue;
    const doc = readFileSync('out/' + file, 'utf8');
    assert.match(doc, /href="#main-content"/, file);
    assert.match(doc, /<main id="main-content"/, file);
  }
});
