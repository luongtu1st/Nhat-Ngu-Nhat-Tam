export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      message: 'Chưa cấu hình GEMINI_API_KEY trên Vercel. Đang dùng chế độ trả lời mẫu cục bộ.'
    });
  }

  try {
    const { prompt, mode, userLevel } = req.body || {};
    const systemInstruction = `Bạn là Gia sư AI 24/7 của nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm. Hỗ trợ học viên trình độ ${userLevel || 'N3'} ở chế độ "${mode || 'kaiwa'}". Trả lời rõ ràng, có Kanji kèm Hiragana trong ngoặc đơn và dịch nghĩa tiếng Việt dễ hiểu.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: prompt || 'Xin chào' }] }]
        })
      }
    );

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(502).json({ fallback: true, message: 'Không nhận được phản hồi từ Gemini.' });
    }
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
