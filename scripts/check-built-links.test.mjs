import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkBuiltLinks } from './check-built-links.mjs';

test('resolves encoded article routes, images, query strings, and srcset variants', () => {
  const output = mkdtempSync(join(tmpdir(), 'blog-links-'));
  try {
    mkdirSync(join(output, 'articles/Travel/New York'), { recursive: true });
    mkdirSync(join(output, '_astro'), { recursive: true });
    writeFileSync(join(output, 'index.html'), `
      <a href="/">Home</a>
      <a href="/articles/Travel/New%20York/?view=full#intro">Article</a>
      <img src="/_astro/small.webp" srcset="/_astro/small.webp 640w, /_astro/large.webp 1280w">
      <a href="https://example.com/elsewhere">External</a>
    `);
    writeFileSync(join(output, 'articles/Travel/New York/index.html'), '<h1 id="intro">Article</h1>');
    writeFileSync(join(output, '_astro/small.webp'), 'small');
    writeFileSync(join(output, '_astro/large.webp'), 'large');

    const result = checkBuiltLinks(output);
    assert.equal(result.pages, 2);
    assert.equal(result.checked, 5);
    assert.deepEqual(result.errors, []);
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});

test('reports broken article and responsive image references', () => {
  const output = mkdtempSync(join(tmpdir(), 'blog-links-'));
  try {
    writeFileSync(join(output, 'index.html'), `
      <a href="/articles/missing/">Article</a>
      <img srcset="/_astro/missing.webp 640w">
    `);
    const result = checkBuiltLinks(output);
    assert.equal(result.errors.length, 2);
    assert.match(result.errors[0], /articles\/missing/);
    assert.match(result.errors[1], /_astro\/missing.webp/);
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});

test('verifies the project prefix even when a root-relative link would work locally', () => {
  const output = mkdtempSync(join(tmpdir(), 'life-links-'));
  try {
    writeFileSync(join(output, 'index.html'), '<a href="/dragon-life/">Home</a><img src="/pic.jpg"><img src="pic.jpg">');
    writeFileSync(join(output, 'pic.jpg'), 'pic');
    const result = checkBuiltLinks(output, '/dragon-life/');
    assert.equal(result.errors.length, 1);
    assert.match(result.errors[0], /outside site base/);
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
