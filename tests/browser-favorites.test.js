import test from 'node:test';
import assert from 'node:assert/strict';
import { getFavorites, setFavorite, removeFavorite } from '../src/browser-favorites.js';

test('favorites retain and remove local files as well as web pages', () => {
  const values = new Map();
  globalThis.localStorage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  setFavorite('file:///tmp/my%20page.html', '');
  setFavorite('https://example.com/', 'Example');
  assert.deepEqual(getFavorites(), [
    { url: 'file:///tmp/my%20page.html', name: 'my page.html' },
    { url: 'https://example.com/', name: 'Example' },
  ]);
  removeFavorite('file:///tmp/my%20page.html');
  assert.equal(getFavorites().length, 1);
  delete globalThis.localStorage;
});
