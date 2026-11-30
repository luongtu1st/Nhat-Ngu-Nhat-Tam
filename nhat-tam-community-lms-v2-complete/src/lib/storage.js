export function loadLocalState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveLocalState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Bỏ qua nếu vượt quota storage
  }
}

export async function hashPassword(plainText) {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(plainText);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback môi trường không có HTTPS crypto.subtle
  }
  return 'plain_' + btoa(unescape(encodeURIComponent(plainText)));
}

// Bộ đệm dịch thuật cục bộ để tiết kiệm API call
const TRANSLATION_CACHE_KEY = 'nt_translation_cache_v2';

export function getCachedTranslation(text, targetLang) {
  const cache = loadLocalState(TRANSLATION_CACHE_KEY, {});
  const key = `${targetLang}::${text.trim()}`;
  return cache[key] || null;
}

export function setCachedTranslation(text, targetLang, translatedText) {
  const cache = loadLocalState(TRANSLATION_CACHE_KEY, {});
  const key = `${targetLang}::${text.trim()}`;
  const keys = Object.keys(cache);
  if (keys.length > 200) {
    delete cache[keys[0]];
  }
  cache[key] = translatedText;
  saveLocalState(TRANSLATION_CACHE_KEY, cache);
}
