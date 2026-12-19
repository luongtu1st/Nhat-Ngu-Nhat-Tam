// =============================================================================
// PHÁT ÂM TIẾNG NHẬT CHUẨN (Web Speech API ja-JP)
// - Nhấn lần 1: Giọng nữ (Female)
// - Nhấn lần 2: Giọng nam (Male)
// - Thay đổi tuần hoàn Nữ -> Nam -> Nữ cho từng từ vựng
// =============================================================================

const FEMALE_VOICE_HINTS = [
  'kyoko', 'o-ren', 'haruka', 'nanami', 'sayaka', 'ayumi', 'mizuki', 'mayu',
  'shiori', 'female', 'woman', 'google 日本語'
];

const MALE_VOICE_HINTS = [
  'otoya', 'ichiro', 'keita', 'hattori', 'takumi', 'daichi', 'naoki',
  'male', 'man'
];

let cachedVoices = [];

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

function pickJapaneseVoice(gender = 'female') {
  const voices = refreshVoices();
  const jpVoices = voices.filter((v) => /ja[-_]?jp|^ja$/i.test(v.lang || ''));
  if (jpVoices.length === 0) return { voice: null, exactGenderMatched: false };

  const hints = gender === 'male' ? MALE_VOICE_HINTS : FEMALE_VOICE_HINTS;
  const matched = jpVoices.find((v) => {
    const name = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
    return hints.some((h) => name.includes(h));
  });
  if (matched) return { voice: matched, exactGenderMatched: true };

  // Nếu thiết bị có >= 2 giọng Nhật khác nhau, chọn giọng khác biệt cho nam/nữ
  if (jpVoices.length >= 2) {
    return {
      voice: gender === 'male' ? jpVoices[1] : jpVoices[0],
      exactGenderMatched: false
    };
  }
  return { voice: jpVoices[0], exactGenderMatched: false };
}

/**
 * Làm sạch chuỗi cần phát âm (ưu tiên đọc từ chính / hiragana sạch, bỏ chú thích ngoặc thừa).
 */
export function normalizeJapaneseSpeechText(word, reading = '') {
  const rawWord = String(word || '').trim();
  const rawReading = String(reading || '').trim();
  // Nếu có reading thuần hiragana/katakana (không phải On/Kun hỗn hợp), dùng word hoặc reading sạch
  const cleanWord = rawWord
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[〜～・]/g, '')
    .trim();
  if (cleanWord) return cleanWord;
  return rawReading.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').trim();
}

/**
 * Phát âm từ tiếng Nhật với giọng nữ ('female') hoặc giọng nam ('male').
 * Trả về true nếu trình duyệt hỗ trợ phát âm.
 */
export function speakJapaneseWord(text, gender = 'female') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const cleanText = String(text || '').trim();
  if (!cleanText) return false;

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'ja-JP';

    const { voice, exactGenderMatched } = pickJapaneseVoice(gender);
    if (voice) utter.voice = voice;

    if (gender === 'male') {
      // Nếu thiết bị có sẵn giọng nam bản địa -> giữ pitch tự nhiên hơi trầm;
      // Nếu chỉ có 1 giọng Nhật mặc định -> hạ pitch rõ rệt để phân biệt rành mạch giọng nam
      utter.pitch = exactGenderMatched ? 0.92 : 0.72;
      utter.rate = 0.92;
    } else {
      utter.pitch = exactGenderMatched ? 1.05 : 1.15;
      utter.rate = 0.95;
    }

    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
