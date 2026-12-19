# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.70`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Tối ưu giao diện & nâng cấp toàn hệ thống phiên bản `Ver.sw01.70`
1. **Trung tâm Luyện đề (`WelfareTab.jsx`, `KaigoPracticeView.jsx`, `ShakaiPracticeView.jsx`):**
   - Rút gọn mô tả thành **“13 lĩnh vực 介護”** và **“20 lĩnh vực 社会 theo 新カリキュラム 19 môn”**.
   - Xóa `⭕️/❌` dư thừa sau số câu (`12 câu`, `24 câu`, `30 câu`...) ở 介護福祉士 và 社会福祉士.
2. **Luyện đề JLPT 20 câu/đề, không random, 100% tiếng Nhật & Điểm ngữ pháp riêng từng cấp độ (`jlptExamBank.js`, `JlptPracticeView.jsx`, `welfareData.js`):**
   - Nâng lên **20 câu / đề** (15 bộ đề / cấp độ, theo đúng thứ tự, bỏ hoàn toàn random).
   - Loại bỏ toàn bộ câu hỏi chọn đáp án tiếng Việt, thay bằng câu hỏi 100% tiếng Nhật sát đề thi thực tế.
   - Mục **Điểm ngữ pháp trọng tâm** hiển thị riêng đúng cấp độ đang chọn (`N5`, `N4`, `N3`, `N2`, `N1`).
3. **Giáo án bài giảng Kaiwa (`LessonsTab.jsx`, `KaiwaLessonsSection.jsx`, `kaiwaLessonsData.js`):**
   - Rút gọn chuẩn các tiêu đề: **“Giáo án bài giảng Kaiwa”**, **“Giáo án Kaiwa theo chủ đề”**, **“Trọn bộ 6 tuần: N3A • N3B • N3C”**, **“Đoạn hội thoại mẫu”**.
   - Chuẩn hóa toàn bộ nội dung **ロールプレイ** sang tiếng Nhật chuẩn ngữ pháp/chính tả, hỗ trợ ふりがな & Dịch tiếng Việt.
4. **Đồng bộ ふりがな (Ruby) toàn hệ thống (ngoại trừ mục Hán tự trong Học cùng Nhất Tâm), làm nổi bật nút `✍️ Sửa` & đồng bộ đa ngôn ngữ (`RubyText.jsx`, `uiTranslator.js`).**
