# SwiftLink - Ứng dụng Rút gọn URL

SwiftLink là một ứng dụng rút gọn URL hiện đại, nhanh chóng và tin cậy được xây dựng bằng Next.js, Prisma và SQLite.

## Tính năng chính

- **Rút gọn tức thì**: Dán bất kỳ URL dài nào và nhận ngay một liên kết ngắn gọn.
- **Chuyển hướng mượt mà**: Tự động chuyển hướng người dùng từ liên kết ngắn sang trang đích ban đầu.
- **Theo dõi lượt nhấp**: Theo dõi số lần mỗi liên kết đã được truy cập.
- **Danh sách gần đây**: Dễ dàng xem và sao chép các URL đã rút gọn gần đây nhất.
- **Giao diện hiện đại**: Thiết kế tối giản, phản hồi nhanh (Responsive) với Tailwind CSS và Framer Motion.

## Công nghệ sử dụng (Stack)

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS, Framer Motion.
- **Backend**: Next.js API Routes.
- **Database**: SQLite với Prisma ORM.
- **Validation**: Zod (đảm bảo định dạng URL chính xác).
- **Icons**: Lucide React.
- **Testing**: Vitest & React Testing Library.

## Hướng dẫn cài đặt và sử dụng

### Yêu cầu hệ thống

- Node.js 18 trở lên
- npm hoặc yarn

### Các bước cài đặt

1. **Clone repository**:
   ```bash
   git clone <repository-url>
   cd swiftlink
   ```

2. **Cài đặt thư viện**:
   ```bash
   npm install
   ```

3. **Thiết lập cơ sở dữ liệu**:
   ```bash
   # Tạo file .env và cấu hình (nếu cần)
   # Chạy lệnh sau để khởi tạo database SQLite
   npx prisma db push
   ```

4. **Chạy ứng dụng ở chế độ phát triển**:
   ```bash
   npm run dev
   ```

5. **Truy cập**: Mở trình duyệt và vào [http://localhost:3000](http://localhost:3000).

## Kiểm thử (Testing)

Để chạy các unit test cho ứng dụng:
```bash
npm test
```

## Triển khai (Deployment)

Ứng dụng có thể dễ dàng triển khai trên các nền tảng như **Vercel** (khuyên dùng) hoặc **Netlify**.

1. Đẩy mã nguồn lên GitHub/GitLab/Bitbucket.
2. Kết nối dự án với Vercel.
3. Vercel sẽ tự động phát hiện Next.js và triển khai.
4. **Lưu ý**: Đối với SQLite trên Vercel (môi trường serverless), dữ liệu sẽ bị xóa sau mỗi lần triển khai mới. Đối với môi trường production thực tế, hãy cân nhắc sử dụng **PostgreSQL** (thông qua Supabase hoặc Neon) bằng cách thay đổi `provider` trong `prisma/schema.prisma` và cập nhật `DATABASE_URL`.

## Cấu trúc dự án

- `/app`: Chứa các trang (pages), API routes và logic chuyển hướng.
- `/components`: Các thành phần giao diện UI có thể tái sử dụng.
- `/lib`: Khởi tạo Prisma client và các tiện ích khác.
- `/prisma`: Định nghĩa Schema và tệp cơ sở dữ liệu SQLite.
- `/__tests__`: Chứa các bản kiểm thử Unit/Feature.

## Giấy phép

MIT
