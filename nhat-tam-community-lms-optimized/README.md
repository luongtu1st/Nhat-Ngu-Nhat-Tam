# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.59`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Nâng cấp nổi bật phiên bản `Ver.sw01.59`
1. **Chuẩn hóa 99% dữ liệu gốc Đọc hiểu N3A & N3C (`dokkaiN3Data.js`):**
   - **N3A (55 bài):** Bỏ ngắt dòng tự động giữa câu, ghép liền mạch đúng bố cục `N3用読解55.pdf`, sửa sạch lỗi OCR và giữ đầy đủ toàn bộ câu hỏi gốc.
   - **N3C (15 bài):** Đồng bộ chính xác 99% theo 9 bài `短文.pptx` và 6 bài `n3の読解中文（修正済み）.pptx` (đã hiệu đính lỗi chính tả).
2. **Nâng cấp Trung tâm luyện đề JLPT (`jlptExamBank.js`, `JlptPracticeView.jsx`, `ExamRunner.jsx`):**
   - Mở rộng lên **30 bộ đề / cấp độ** (`Đề số 01` → `Đề số 30`, tổng **150 bộ đề**), **0% trùng lặp** câu hỏi giữa 30 bộ đề trong cùng cấp độ, bổ sung cách đọc Hiragana và xóa dòng mô tả dư thừa.
   - Nâng cấp giao diện **“Thi bấm giờ”** sinh động (đồng hồ `HH:MM:SS`, thanh thời gian đổi màu cảnh báo, bảng chọn nhanh câu hỏi, phóng to/thu nhỏ chữ `A-` / `A+`).
3. **30 bộ đề 介護福祉士 đủ 115 câu / đề (`kaigoExamBank.js`, `KaigoPracticeView.jsx`):**
   - Đủ 13 môn thi Quốc gia (115 câu/đề, 220 phút thực tế), giải thích song ngữ Nhật–Việt, kèm Hiragana cho Kanji khó (từ N3 trở lên), nút phóng to/thu nhỏ văn bản, không dòng mô tả dư thừa và **tắt hoàn toàn chế độ random**.
4. **30 bộ đề 社会福祉士 đủ 129 câu chuẩn cấu trúc 2026 (`shakaiExamBank.js`, `ShakaiPracticeView.jsx`):**
   - Đủ 18 môn theo cấu trúc mới 2026 (**84 câu 共通科目 + 45 câu 専門科目 = 129 câu/đề**, 240 phút thực tế), giải thích song ngữ Nhật–Việt, kèm Hiragana cho Kanji khó (từ N2 trở lên), phóng to/thu nhỏ văn bản, không mô tả dư thừa và **tắt hoàn toàn chế độ random**.
