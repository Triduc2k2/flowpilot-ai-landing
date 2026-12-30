# Demo 3: Landing Page "AI Automation Agency" + Form kết nối n8n (Next.js)

Trang Landing Page giao diện tối (dark mode) hiện đại, xây dựng bằng **Next.js (App Router) + TypeScript + Tailwind CSS**. Form liên hệ gọi API Route `/api/lead`:
- **Nếu đã cấu hình `N8N_WEBHOOK_URL`:** Chuyển tiếp thẳng dữ liệu sang **Webhook của Demo 1** để chạy OpenAI, Google Sheets, Gmail & Telegram.
- **Nếu chưa cấu hình `N8N_WEBHOOK_URL`:** Tự động chạy **Demo Mode** trả về bản xem trước AI chấm điểm (`Hot / Warm / Cold`), tóm tắt nhu cầu và email phản hồi mẫu để bạn quay video demo ngay lập tức.

---

## 1. Chạy thử trên máy (Local)

```powershell
cd c:\Users\phamt\Documents\Upwork\demo-3-agency-landing
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

---

## 2. Kết nối Live với Demo 1 (n8n)

1. Copy file `.env.example` thành `.env.local`.
2. Dán **Production Webhook URL** của workflow Demo 1 vào:
   ```env
   N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/lead-intake
   ```
3. Khởi động lại `npm run dev` (hoặc thêm biến môi trường này trên Vercel).

---

## 3. Deploy miễn phí lên Vercel

1. Đẩy thư mục `demo-3-agency-landing` lên một repo **GitHub** (nhớ không commit `.env.local`).
2. Vào [vercel.com](https://vercel.com) → **Add New → Project** → chọn repo GitHub vừa tạo.
3. *(Tùy chọn)* Thêm biến môi trường `N8N_WEBHOOK_URL` trong mục **Environment Variables**.
4. Bấm **Deploy** → lấy link live `https://ten-du-an.vercel.app` để dán trực tiếp vào **Portfolio Upwork**!
