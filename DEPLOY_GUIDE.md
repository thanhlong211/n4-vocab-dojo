# 🚀 Hướng dẫn Public Web Miễn Phí & Gắn Thống Kê Người Dùng (GA4)

## Bước 1: Tạo mã Google Analytics 4 (để đo người dùng viết CV)
1. Truy cập `https://analytics.google.com` và đăng nhập tài khoản Google.
2. Bấm **Admin (Quản trị)** → **Create Property (Tạo tài sản)** → đặt tên `N4 Vocab Dojo`.
3. Chọn nền tảng **Web** → nhập link web của bạn (hoặc tạm nhập `https://n4-vocab-dojo.vercel.app`, lát đổi lại được).
4. Copy **Measurement ID** có dạng `G-XXXXXXXXXX`.
5. Mở tệp `analytics.js`, dán mã vào dòng 3:
   ```js
   const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
   ```
6. Lưu file! Web sẽ tự động gửi các chỉ số quan trọng lên GA4:
   - **Users / Active Users / Avg Engagement Time / Retention** (mặc định của GA4)
   - `flashcard_mastered` (tổng số thẻ người dùng học thuộc)
   - `stage_completed` (tổng số chặng đã hoàn thành)
   - `quiz_completed` (số lượt thi trắc nghiệm + điểm & độ chính xác)
   - `match_completed` (số ván ghép thẻ hoàn thành)
   - `tab_switch` & `jlpt_guide_opened` (mức độ sử dụng từng tính năng)

---

## Bước 2: Public web miễn phí (chọn 1 trong 2 cách)

### Cách A — Nhanh nhất trong 30 giây (Netlify Drop)
1. Vào `https://app.netlify.com/drop` và đăng nhập miễn phí.
2. Kéo thả toàn bộ thư mục `E:\h_project\n4-vocab-game` vào trình duyệt.
3. Nhận ngay link công khai (bấm **Site configuration → Change site name** để đổi thành tên đẹp như `n4-vocab-dojo.netlify.app`).

### Cách B — Chuyên nghiệp nhất cho CV (GitHub + Vercel)
1. Tạo 1 repository công khai trên GitHub tên `n4-vocab-dojo`.
2. Mở PowerShell tại thư mục `E:\h_project\n4-vocab-game` và chạy:
   ```powershell
   git init
   git add .
   git commit -m "Initial release: N4 Vocab Dojo"
   git branch -M main
   git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/n4-vocab-dojo.git
   git push -u origin main
   ```
3. Vào `https://vercel.com` → đăng nhập bằng GitHub → **Add New Project** → chọn repo `n4-vocab-dojo` → bấm **Deploy**.
4. Sau ~20 giây bạn có link dạng `https://n4-vocab-dojo.vercel.app` (mỗi lần bạn `git push` code mới web tự cập nhật!).

---

## Bước 3: Kiểm tra số liệu & Viết vào CV
- Sau khi public, mở link web và bấm thử vài thẻ Flashcard / Quiz → vào **GA4 → Reports → Realtime** sẽ thấy ngay **1 active user** cùng các sự kiện `tab_switch`, `flashcard_mastered`, `quiz_completed` nhảy lên trực tiếp!
- Chia sẻ link lên các cộng đồng học tiếng Nhật N4/JLPT (Facebook, Discord, Reddit) để thu thập số liệu người dùng thật.
