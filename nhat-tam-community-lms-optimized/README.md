# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.72`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật phiên bản `Ver.sw01.72`
1. **Fix phát âm mượt mà & chỉ giữ lại giọng nữ (`src/lib/japaneseSpeech.js`, `src/features/LearnWithNhatTamSection.jsx`):**
   - Xóa hoàn toàn giọng nam (`MALE_VOICE_HINTS`, `speechGenderByWord`, hạ pitch nam).
   - Ưu tiên các giọng nữ tiếng Nhật mượt nhất (`Nanami`, `Kyoko`, `O-Ren`, `Haruka`, `Google 日本語`), giữ tham chiếu `activeUtterance` tránh GC cắt chữ, tự `resume()` khi bị paused, đệm `60ms` khi hủy lượt cũ để không bị khựng/nuốt âm đầu, ưu tiên đọc theo Kana sạch và thêm hiệu ứng nhịp trên nút `🔊` khi đang đọc.
2. **Đồng bộ & mở rộng gấp đôi từ điển ふりがな (Ruby) toàn hệ thống — ngoại trừ mục Hán tự (`src/components/RubyText.jsx`, `src/index.css`, `LearnWithNhatTamSection.jsx`, `DokkaiN3Section.jsx`, `KaiwaLessonsSection.jsx`, `WelfareTab.jsx`, `ExamRunner.jsx`, `AiTutorTab.jsx`):**
   - Mở rộng từ **1.400 → 2.858 từ** N5–N1 (kèm 15 chữ Hán đơn lẻ an toàn khi đứng độc lập, không dùng regex lookbehind để tương thích Safari/WebView cũ).
   - Bổ sung CSS `ruby-align: center` + `<rt>` `0.52em` giúp chữ Kanji gọn gàng, không bị giãn rộng bất thường.
   - Bọc `<RubyText>` + `<RubyToggleControl>` đồng bộ trên toàn hệ thống (tiêu đề bài học, từ vựng, ví dụ, ghi chú, Test nhanh, Đọc hiểu, Kaiwa, Trung tâm Luyện đề, Sổ tay câu sai, Từ điển AI); giữ **tắt và ẩn nút Ruby hoàn toàn** ở mục **Hán tự** trong *Học cùng Nhất Tâm*.
3. **Đủ 2 Tình huống & 2 Đoạn hội thoại mẫu cho tất cả 41 bài Kaiwa (`src/data/kaiwaLessonsData.js`, `src/features/KaiwaLessonsSection.jsx`, `src/lib/contentTextOverridesService.js`):**
   - 41/41 bài đều có đủ **2 Tình huống (`ロールプレイ１・２`)** và **2 Đoạn hội thoại mẫu (`Đoạn hội thoại mẫu 1` & `Đoạn hội thoại mẫu 2`)**.
   - Mỗi đoạn có nút **Ẩn / Hiện hội thoại** và **`✍️ Sửa`** độc lập (có hộp thoại xác nhận lại).
