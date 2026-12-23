# Hành Trình Thánh Thể (`tntt-platform`)

Nền tảng học **Giáo lý & Kinh Thánh kết hợp Video tương tác** dành cho **Thiếu Nhi Thánh Thể** và **Đa Giáo Xứ**.

## Kiến trúc Monorepo (Một nền tảng · Hai module)

```text
.
├── apps/
│   └── web/                  # Next.js 15 App Router + Tailwind CSS v4 + PWA
│       ├── app/hoc/          # Module A: Lộ trình Tự học kiểu Duolingo + Ôn tập 1-3-7 ngày
│       ├── app/lop/          # Module B: Lớp Giáo xứ, Thẻ PIN đoàn sinh & Chế độ Máy chiếu
│       └── app/quan-tri/     # CMS: Soạn bài, gắn Video AI/YouTube & Quy trình Cha/BGL duyệt
├── packages/
│   ├── db/                   # Drizzle ORM PostgreSQL Schema + Supabase Multi-tenant RLS SQL
│   ├── core/                 # Nghiệp vụ lõi: XP, Streak, Spaced Repetition, Kho học liệu mẫu
│   ├── video/                # VideoProvider trừu tượng (YouTube nocookie, Bunny, Cloudflare)
│   └── ui/                   # Component dùng chung (Huy hiệu ngành TNTT, Native <dialog>)
├── tools/
│   └── video-pipeline/       # Khung script tạo Storyboard cho video hoạt họa Giáo lý bằng AI
└── .github/workflows/
    ├── ci.yml                # Tự động kiểm tra TypeScript & Build
    └── db-backup.yml         # Tự động pg_dump sao lưu Supabase hằng ngày (chống mất dữ liệu gói 0đ)
```

## Chạy ngay ở máy cục bộ (Chi phí 0đ – Không cần cấu hình DB trước)

```powershell
pnpm install
pnpm dev
```

Mở `http://localhost:3000`:
- **Trang chủ (`/`)**: Tổng quan nền tảng & 5 ngành Thiếu Nhi Thánh Thể.
- **Lộ trình Tự học (`/hoc`)**: Học ngay 6 bài mẫu thuộc 2 lộ trình (*Kinh Nguyện & Thánh Thể* và *Kinh Thánh Sáng Thế*), nghe giọng đọc Tiếng Việt, nhận XP, mở huy hiệu và thử **Ôn tập 1-3-7 ngày (`/hoc/on-tap`)**.
- **Đăng nhập Đoàn sinh (`/dang-nhap`)**: Thử đăng nhập thẻ thiếu nhi không cần email với Mã `AN2-001` và PIN `1410`.
- **Lớp Giáo xứ (`/lop`)**: Chuyển đổi giữa nhiều Giáo xứ, giao bài học từ Lộ trình làm bài tập lớp, xuất CSV bảng điểm, xem thẻ PIN và bật **Chế độ Trình chiếu máy chiếu (`/lop/trinh-chieu/dau-thanh-gia-dau-chi-nguoi-kito-huu`)**.
- **CMS Soạn & Duyệt bài (`/quan-tri`)**: Tạo bài giảng mới kèm link YouTube, đánh dấu video AI và duyệt xuất bản trực tiếp.

## Kết nối Supabase Free & Triển khai Vercel khi lên Production

1. Tạo project miễn phí trên Supabase (chọn region **Singapore** để độ trễ thấp nhất về Việt Nam).
2. Sao chép `.env.example` thành `.env.local` và điền `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DATABASE_URL`.
3. Đẩy schema lên Postgres:
   ```powershell
   pnpm db:push
   ```
4. Mở SQL Editor trên Supabase và chạy file `packages/db/supabase/rls_policies.sql` để kích hoạt cô lập dữ liệu đa Giáo xứ (RLS).
5. Trên GitHub repository, thêm secret `SUPABASE_DB_URL` để workflow `.github/workflows/db-backup.yml` tự động sao lưu database mỗi đêm.
