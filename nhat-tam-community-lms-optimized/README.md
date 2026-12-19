# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.67`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Rà soát & sửa lỗi toàn hệ thống phiên bản `Ver.sw01.67`
1. **Chặn lỗi đảo đáp án `⭕️`/`❌` khi xáo trộn câu hỏi (`src/features/welfare/ExamRunner.jsx`):** giữ cố định thứ tự `⭕️`/`❌` và đối chiếu trực tiếp giá trị đáp án thực tế thay vì chỉ số cứng.
2. **Sửa lỗi nút `Dịch VI: Tắt` chưa ẩn nghĩa tiếng Việt chính (`src/features/LearnWithNhatTamSection.jsx`):** áp dụng đồng bộ cho cả nghĩa chính lẫn dịch ví dụ trên cả Flashcard và Danh sách, đồng thời tự động dừng giọng đọc `speechSynthesis` khi đổi bài hoặc thoát bài.
3. **Sửa điều hướng tab Giáo án bài giảng (`src/features/LessonsTab.jsx`) & link chia sẻ (`src/lib/appRouter.js`):** tự động đặt lại trạng thái `openKaiwa`/`openDokkaiN3` khi chuyển tab và hỗ trợ đầy đủ `?learn_folder=` cùng `?dokkai=`.
4. **Dọn sạch 100% ký tự thoát OCR (`\~`, `\+`, `\-`, `\[`, `y^{\prime}`) trong kho N2** (`kanjiN2LessonsData.js`, `vocabN2LessonsData.js`, `grammarN2LessonsData.js`) và loại bỏ các import thừa trên toàn bộ 125 tệp.
