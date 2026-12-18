# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.63`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật & rà soát toàn hệ thống phiên bản `Ver.sw01.63`
1. **Rà soát và sửa triệt để 100% lỗi dữ liệu, chính tả, đánh số & đáp án dễ nhầm (`dokkaiN3Data.js`):**
   - Khôi phục đầy đủ 4 phương án chuẩn gốc cho 96 câu hỏi bị gộp/thiếu phương án ở N3A (Bài 21–55), sửa lỗi mất câu hỏi ở N3B Bài 3-1 và bổ sung văn bản tóm tắt đầy đủ cho N3B Bài 4-18, 4-19.
   - Khôi phục đầy đủ số thứ tự quy tắc (`1. 2. 3. 4. 5.`) ở các bài nội quy/thông báo (như `ひばりハウス規則`, `南公園ご利用のお願い`, `片側通行のお願い`, `忘年会のお知らせ`, `さくら祭りボランティアの募集`).
2. **Thêm nút “ふりがな: Bật / Tắt” (thẻ `<ruby>`) & mở rộng ふりがな N4 ~ N1 trên toàn hệ thống (`RubyText.jsx`, `DokkaiN3Section.jsx`, `LearnWithNhatTamSection.jsx`, `ExamRunner.jsx`, `JlptPracticeView.jsx`):**
   - Nâng cấp từ điển lên **1.400+ từ Kanji N4 ~ N1** (bao gồm `管理人`, `許可`, `洗濯機`, `使用`, `家族`, `置き場`, toàn bộ thuật ngữ chuyên ngành 介護 & 社会).
   - Tự động che ふりがな cho từ khóa trong `【...】` ở câu hỏi đọc Kanji JLPT (`問題1 漢字読み`) để không làm lộ đáp án.
3. **Đồng bộ Dịch & Giải thích tiếng Việt kèm nút “Dịch VI: Bật / Tắt”** trên toàn bộ **Học cùng Nhất Tâm**, **Giáo án** và **Trung tâm luyện đề**.
