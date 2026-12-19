// =============================================================================
// PHÁT ÂM TIẾNG NHẬT CHUẨN (Web Speech API ja-JP)
// - Chỉ giữ lại giọng nữ tiếng Nhật tự nhiên, mượt mà (đã xóa hoàn toàn giọng nam)
// - Khắc phục lỗi khựng/cắt chữ bằng tham chiếu giữ bộ nhớ & độ trễ hủy mượt mà
// =============================================================================

const PREFERRED_FEMALE_VOICE_HINTS = [
  'nanami',        // Microsoft Edge / Windows Neural Female (rất mượt)
  'kyoko',         // macOS / iOS Siri Female
  'o-ren',         // iOS Enhanced Female
  'haruka',        // Microsoft Windows Female
  'ayumi',         // Microsoft Windows Female
  'sayaka',        // Microsoft Windows Female
  'google 日本語', // Chrome Desktop / Android Female
  'google japanese',
  'mizuki',
  'mayu',
  'shiori',
  'female',
  'woman'
];

const EXCLUDED_MALE_VOICE_HINTS = [
  'otoya', 'ichiro', 'keita', 'hattori', 'takumi', 'daichi', 'naoki',
  'male', 'man', 'shinji', 'kenji'
];

let cachedVoices = [];
let activeUtterance = null;
let pendingSpeakTimer = null;

function refreshVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length > 0) cachedVoices = list;
  } catch {
    // Bỏ qua nếu trình duyệt chặn
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  try {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  } catch {
    // Bỏ qua
  }
}

function pickJapaneseFemaleVoice() {
  const voices = refreshVoices();
  const jpVoices = voices.filter((v) => /ja[-_]?jp|^ja$/i.test(v.lang || ''));
  if (jpVoices.length === 0) return null;

  // Lọc bỏ toàn bộ giọng nam
  const femaleCandidates = jpVoices.filter((v) => {
    const meta = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
    return !EXCLUDED_MALE_VOICE_HINTS.some((h) => meta.includes(h));
  });
  const pool = femaleCandidates.length > 0 ? femaleCandidates : jpVoices;

  // Chọn giọng nữ tiếng Nhật mượt và tự nhiên nhất theo thứ tự ưu tiên
  for (const hint of PREFERRED_FEMALE_VOICE_HINTS) {
    const matched = pool.find((v) => {
      const meta = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
      return meta.includes(hint);
    });
    if (matched) return matched;
  }

  return pool[0];
}

function cleanSingleSegment(raw) {
  return String(raw || '')
    .split(/[／/]/)[0]
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[〜～・※\[\]【】「」『』]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Chuẩn hóa chuỗi phát âm tiếng Nhật:
 * - Ưu tiên reading thuần Hiragana/Katakana để tránh TTS đọc nhầm âm On/Kun của Kanji.
 * - Với từ có dấu "/" (VD: ガスレンジ／ガスコンロ), đọc gọn vế đầu rõ ràng.
 */
export function normalizeJapaneseSpeechText(word, reading = '') {
  const rawReading = String(reading || '').trim();
  const cleanedReading = cleanSingleSegment(rawReading);

  // Chỉ ưu tiên reading nếu nó là cách đọc Kana sạch (không phải On:/Kun:/Ngữ pháp...)
  if (cleanedReading && /^[ぁ-んァ-ヶー・\s]+$/.test(cleanedReading)) {
    return cleanedReading;
  }

  const cleanedWord = cleanSingleSegment(word);
  if (cleanedWord) return cleanedWord;
  return cleanedReading;
}

/**
 * Dừng phát âm ngay lập tức và dọn timer đang chờ.
 */
export function stopJapaneseSpeech() {
  if (pendingSpeakTimer) {
    clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  activeUtterance = null;
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Bỏ qua
  }
}

/**
 * Phát âm từ vựng tiếng Nhật mượt mà bằng giọng nữ (ja-JP).
 * Hỗ trợ callback onStart / onEnd để hiển thị hiệu ứng nút loa.
 */
export function speakJapaneseWord(text, { onStart, onEnd } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const cleanText = String(text || '').trim();
  if (!cleanText) return false;

  const synth = window.speechSynthesis;
  const runSpeak = () => {
    try {
      if (synth.paused) {
        synth.resume();
      }
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'ja-JP';

      const femaleVoice = pickJapaneseFemaleVoice();
      if (femaleVoice) {
        utter.voice = femaleVoice;
      }

      // Giữ pitch & tốc độ tự nhiên (không ép biến dạng pitch cao gây rè/giật)
      utter.pitch = 1.0;
      utter.rate = 0.92;
      utter.volume = 1.0;

      utter.onstart = () => {
        if (typeof onStart === 'function') onStart();
      };
      utter.onend = () => {
        if (activeUtterance === utter) activeUtterance = null;
        if (typeof onEnd === 'function') onEnd();
      };
      utter.onerror = () => {
        if (activeUtterance === utter) activeUtterance = null;
        if (typeof onEnd === 'function') onEnd();
      };

      // Giữ tham chiếu module-level để tránh Chrome/Safari thu hồi bộ nhớ giữa chừng
      activeUtterance = utter;
      synth.speak(utter);
    } catch {
      activeUtterance = null;
      if (typeof onEnd === 'function') onEnd();
    }
  };

  if (pendingSpeakTimer) {
    clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }

  try {
    if (synth.speaking || synth.pending) {
      synth.cancel();
      // Chờ nhẹ 60ms để engine giải phóng luồng cũ trước khi đọc từ mới (tránh nuốt âm đầu / khựng tiếng)
      pendingSpeakTimer = setTimeout(() => {
        pendingSpeakTimer = null;
        runSpeak();
      }, 60);
    } else {
      runSpeak();
    }
    return true;
  } catch {
    return false;
  }
}
