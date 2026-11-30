# Nhật Ngữ Nhất Tâm — Community & LMS (`nhat-tam-community-lms`)

Gói dự án React + Vite + Tailwind CSS + PWA + Vercel Serverless Function sẵn sàng triển khai miễn phí lên **Vercel**.

## Cấu trúc thư mục
- `src/App.jsx`: Toàn bộ giao diện và logic ứng dụng NhatTamCommunityLMS (Cộng đồng, Lớp Teams, Gia sư AI 24/7, Kho từ vựng, Kho giáo án chống sao chép có Watermark, Quản trị phân quyền).
- `api/ai-tutor.js`: Vercel Serverless Function bảo vệ `GEMINI_API_KEY` khi gọi Gemini API.
- `public/manifest.webmanifest` & `public/sw.js`: Cấu hình PWA giúp học viên cài trực tiếp ra màn hình chính điện thoại.
- `vercel.json`: Cấu hình định tuyến SPA và header cho Service Worker.

## Cách đưa lên Vercel trong 3 phút
1. Giải nén file zip này và đẩy toàn bộ thư mục lên kho lưu trữ **GitHub** của bạn (ví dụ: `luongtu1st/Nhat-Ngu-Nhat-Tam`).
2. Truy cập [vercel.com](https://vercel.com), đăng nhập bằng GitHub và chọn **Add New... → Project**.
3. Chọn repository vừa tải lên (Vercel tự động nhận diện **Framework Preset: Vite**).
4. (Tùy chọn) Mở mục **Environment Variables**, thêm biến `GEMINI_API_KEY` với API Key từ Google AI Studio để kích hoạt Gia sư AI thật.
5. Nhấn **Deploy** và chia sẻ tên miền `.vercel.app` cho học viên mở trên điện thoại.
