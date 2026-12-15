# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.50`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.50`
1. **Tự xoá bình luận trên Cộng đồng & Xác nhận khi xoá bình luận / bài đăng (`FeedTab.jsx`, `App.jsx`, `postsService.js`, `SettingsModal.jsx`, `PostDeleteConfirmGuard.jsx`, `constants.js`, `i18n.js`):**
   - Tất cả user có thể tự xoá bình luận của chính mình; các vai trò từ **Phó Admin trở lên** (`Phó Admin`, `Admin`, `Phó Super Admin`, `Super Admin`) có quyền xoá mọi bình luận và bài đăng trên trang Cộng đồng.
   - Luôn hiển thị hộp thoại xác nhận rõ ràng (kèm xem trước nội dung) trước khi xoá bình luận hoặc xoá bài đăng.
2. **Chỉnh sửa nội dung bài học trong mục “Học cùng Nhất Tâm” (`LearnWithNhatTamSection.jsx`, `learnLessonOverridesService.js`, `firestore.rules`):**
   - Cho phép chỉnh sửa tiêu đề, mô tả, từng mục từ vựng / Hán tự / ngữ pháp (thêm, sửa, xoá mục) đồng bộ thời gian thực qua Firestore + `localStorage`.
   - Hiển thị hộp thoại xác nhận lại ở cả 2 bước: **trước khi vào chỉnh sửa** và **trước khi nhấn hoàn thành chỉnh sửa**.
3. **Tinh chỉnh điều hướng & văn bản giao diện (`LearnWithNhatTamSection.jsx`, `OnboardingProfileModal.jsx`, `uiTranslator.js`):**
   - Bỏ hộp thoại xác nhận khi nhấn quay lại mục **“Từ vựng”** trong *Học cùng Nhất Tâm*.
   - Đổi nút **“Hoàn tất & Vào ứng dụng”** thành **“Hoàn thành”**.
   - Đổi lời chào thành **“Chào mừng bạn tham gia Cộng đồng Nhất Tâm!”** và xoá dòng chữ **“(Bắt buộc chọn)”**.
