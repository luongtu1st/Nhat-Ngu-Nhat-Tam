# Nhật Ngữ Nhất Tâm — Community & LMS v2.0 (`nhat-tam-community-lms`)

Bản nâng cấp hoàn chỉnh (Modular React + Vite + Tailwind + PWA + Vercel Serverless + Supabase SQL Schema), sẵn sàng đẩy thẳng lên GitHub để Vercel tự động cập nhật.

## Các nâng cấp chính trong phiên bản v2.0
1. **Luyện thi 社会福祉士 (Chuyên viên Công tác Xã hội):**
   - Kiến thức trọng tâm (Biestek 7原則, 成年後見制度 vs 日常生活自立支援事業, 地域生活定着支援センター, SSW, 介護保険制度).
   - Ngân hàng đề thi hỗ trợ cả câu chọn **1 đáp án** và **2 đáp án (2つ選びなさい)**, câu tình huống (**事例問題**), chế độ thi thử bấm giờ, giải thích song ngữ JP/VI, kết nối trực tiếp Gia sư AI và tự thêm câu hỏi mới.
2. **Ôn tập 介護福祉士 (Nhân viên Chăm sóc Phúc lợi):**
   - Kiến thức cốt lõi (脱健着患, ボディメカニクス, 褥瘡予防, 4 loại 認知症, 喀痰吸引 & 経管栄養, 介護過程) kèm bộ câu hỏi trắc nghiệm ôn nhanh.
3. **Dịch thuật văn bản tại chỗ (`TranslatableText` + `api/translate.js`):**
   - Tích hợp nút **"Dịch sang ngôn ngữ khác"** (VI / JP / EN / ZH) trên bài đăng cộng đồng, đề thi Phúc lợi/Điều dưỡng, tin nhắn AI, ví dụ từ vựng và giáo án.
   - Khung **"Văn bản được dịch"** hiển thị ngay bên dưới văn bản gốc, có cache cục bộ tiết kiệm quota API.
4. **Tài khoản, Phân quyền 3 nhóm & Giới thiệu bản thân (Bio):**
   - **Người dùng bình thường (`normal_user`):** Học viên & Giáo viên. **Mọi tài khoản mới tạo đều mặc định thuộc nhóm này.**
   - **Admin phụ trách việc học (`academic_admin`):** Tạo lớp Teams, kết nối/thêm/xóa Học viên và Giáo viên trong từng lớp, xử lý báo cáo lỗi học liệu.
   - **Admin quản trị trang web (`super_admin`):** Toàn quyền hệ thống, thêm/xóa vai trò Admin (có khóa bảo vệ không cho xóa Super Admin duy nhất), xử lý vi phạm chính sách & quyền riêng tư.
   - Mỗi tài khoản có mục **Giới thiệu bản thân (Bio)** và ẩn email riêng tư với thành viên thường.
5. **Chính sách Sử dụng & Quyền riêng tư bắt buộc (`PolicyConsentModal`):**
   - Cổng xác nhận bắt buộc đối với mọi tài khoản chưa đồng ý phiên bản chính sách mới nhất (`v2026.2`).
6. **Hệ thống Báo cáo lỗi & Phản hồi vi phạm (`ReportModal`):**
   - Gắn nút báo cáo tại chỗ cho lỗi phông chữ, đánh máy/chính tả, lỗi file PDF, vi phạm chính sách và xâm phạm quyền riêng tư; theo dõi tiến độ xử lý và phản hồi từ Admin.

## Hướng dẫn nâng cấp ngay lên Vercel
1. Giải nén `nhat-tam-community-lms-v2.zip` và ghi đè vào thư mục kho GitHub `luongtu1st/Nhat-Ngu-Nhat-Tam` của bạn.
2. Commit & push lên nhánh `main` (Vercel sẽ tự động build và deploy bản v2 trong ~1 phút).
3. Vào **Vercel Dashboard → Settings → Environment Variables**, kiểm tra biến `GEMINI_API_KEY` để kích hoạt cả **Gia sư AI (`/api/ai-tutor`)** và **Dịch thuật văn bản (`/api/translate`)**.
4. *(Tùy chọn mở rộng đa thiết bị)* Tạo project miễn phí trên [supabase.com](https://supabase.com) và chạy toàn bộ file `supabase/schema.sql` trong SQL Editor để bật Database + Row Level Security cho phân quyền 3 cấp.
