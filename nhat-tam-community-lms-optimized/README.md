# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.66`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật nổi bật phiên bản `Ver.sw01.66`
1. **Tối giản đáp án 介護福祉士 & 社会福祉士 (`ExamRunner.jsx`, `kaigoExamBank.js`, `shakaiExamBank.js`):**
   - Phần chọn đáp án chỉ hiển thị duy nhất **`⭕️`** hoặc **`❌`** gọn gàng.
   - Đáp án đúng chỉ hiển thị **`Đáp án đúng: ⭕️`** hoặc **`Đáp án đúng: ❌`**.
   - Xóa hoàn toàn dòng giải thích dạng “Trích từ...”, thay bằng giải thích chi tiết kiến thức trọng tâm song ngữ Nhật–Việt để ôn tập.
2. **Bổ sung Giáo án bài giảng Kaiwa 2026–2027 & bỏ chữ `(0)` (`LessonsTab.jsx`, `KaiwaLessonsSection.jsx`, `kaiwaLessonsData.js`, `contentTextOverridesService.js`):**
   - Xóa `(0)` khỏi nút **Giáo án bài giảng**.
   - Thêm 10 bài giảng Kaiwa sát thực tế 2026–2027 kèm 1 đoạn hội thoại mẫu có nút **Ẩn / Hiện** và icon **✍️** chỉnh sửa trực tiếp (có hộp thoại xác nhận lại).
3. **Đồng bộ nút chỉnh sửa văn bản toàn hệ thống thành icon `✍️` có xác nhận lại** (`ExamRunner.jsx`, `DokkaiN3Section.jsx`, `LearnWithNhatTamSection.jsx`, `KaiwaLessonsSection.jsx`).
4. **Thêm nút phát âm `🔊` cho Từ vựng trong “Học cùng Nhất Tâm” (`japaneseSpeech.js`, `LearnWithNhatTamSection.jsx`):**
   - Nhấn lần 1 phát âm **giọng nữ**, nhấn lần 2 phát âm **giọng nam** thay đổi tuần hoàn.
