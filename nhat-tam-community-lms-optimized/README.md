# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.71`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Tổng hợp sửa lỗi & hoàn thiện toàn bộ yêu cầu trong `Ver.sw01.71`
1. **Fix lỗi sập màn hình `介護福祉士` & `社会福祉士` (`KaigoPracticeView.jsx`, `ShakaiPracticeView.jsx`):**
   - Khai báo đầy đủ `const [showRuby, setShowRuby] = useRubyEnabled(true);` (sửa lỗi `ReferenceError: showRuby is not defined` của `Ver.sw01.70`).
   - Áp dụng `<RubyText>` cho tiêu đề, hộp thoại xác nhận và mục **Ôn kiến thức cốt lõi / Kiến thức trọng tâm**.
2. **Fix lỗi trống tab “Điểm ngữ pháp trọng tâm” & bỏ random hoàn toàn ở JLPT (`welfareData.js`, `JlptPracticeView.jsx`, `jlptExamBank.js`):**
   - Đồng bộ đúng khóa `titleJa`, `titleVi`, `summaryJa`, `summaryVi`, `examTip` và lọc chặt theo cấp độ `N5–N1`.
   - Gỡ bỏ `createRandomizedExamSet` và icon `Shuffle` trong `JlptPracticeView.jsx`.
   - Xóa 460 chú thích tiếng Việt trong đề `問題2 表記`, phân biệt 2 cặp từ đồng âm N2 (`減少/現象`, `要請/養成`), sắp xếp đề theo `問題1 → 問題9` và xoay cố định (không random) để đáp án phân bố đều `75/75/75/75` trên 4 lựa chọn `1–4`.
   - Ẩn Ruby cho đáp án `問題2 表記` trong `ExamRunner.jsx`.
3. **Hoàn tất nhãn giao diện & đa ngôn ngữ (`WelfareTab.jsx`, `LessonsTab.jsx`, `GuestLearnEntryGate.jsx`, `UserGuideModal.jsx`, `i18n.js`, `uiTranslator.js`):**
   - Hiển thị chuẩn **`13 lĩnh vực 介護`** (`0/13 lĩnh vực đã làm`) và **`20 lĩnh vực 社会 theo 新カリキュラム 19 môn`** (`0/20 lĩnh vực đã làm`).
   - Cập nhật đồng bộ 4 ngôn ngữ (`vi`, `jp`, `en`, `zh`) và dọn sạch 2 khóa trùng trong `uiTranslator.js`.
4. **Đồng bộ Ruby & nút `✍️ Sửa` nổi bật trên toàn hệ thống (`WelfareLeaderboardView.jsx`, `LearnWithNhatTamSection.jsx`, `DokkaiN3Section.jsx`, `KaiwaLessonsSection.jsx`):**
   - Bổ sung `<RubyToggleControl>` & `<RubyText>` cho Quiz xếp hạng, Đọc hiểu N3, Kaiwa và Từ vựng/Ngữ pháp (tắt và ẩn hẳn ở mục **Hán tự** trong *Học cùng Nhất Tâm*).
   - Đồng bộ nút **`✍️ Sửa`** dạng pill gradient hổ phách–cam viền nổi bật ở cả 4 khu vực.
