const key = 'cubicle-browser-favorites';
export function getFavorites() {
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value.filter(item => item && typeof item.name === 'string' && typeof item.url === 'string' && /^(?:https?|file):\/\//i.test(item.url)) : []; } catch { return []; }
}
export function setFavorite(url, name) {
  const favorites = getFavorites();
  const parsed = new URL(url);
  let fileName = parsed.pathname.split('/').filter(Boolean).pop() || '';
  try { fileName = decodeURIComponent(fileName); } catch { /* Keep the encoded name. */ }
  if (!favorites.some(item => item.url === url)) favorites.push({ url, name: name || parsed.hostname || fileName || 'Local file' });
  localStorage.setItem(key, JSON.stringify(favorites));
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('browser-favorites-change'));
}
export function removeFavorite(url) { localStorage.setItem(key, JSON.stringify(getFavorites().filter(item => item.url !== url))); if (typeof window !== 'undefined') window.dispatchEvent(new Event('browser-favorites-change')); }
