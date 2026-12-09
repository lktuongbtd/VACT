# Luyện thi ĐGNL HCM (V-ACT)

Webapp luyện thi Đánh giá năng lực ĐHQG-HCM theo cấu trúc 120 câu – 150 phút.
Thiết kế: **Lương Khánh Tường** – Trường THPT Bình Thạnh Đông, An Giang · ĐT/Zalo: 0916780807

## Cấu trúc đề (đúng sơ đồ)
| Phần | Nội dung | Câu |
|---|---|---|
| 1. Sử dụng ngôn ngữ | Tiếng Việt | 1 – 30 |
| | Tiếng Anh | 31 – 60 |
| 2. Toán học | 33 dạng tự sinh số | 61 – 90 |
| 3. Tư duy khoa học | Logic, phân tích số liệu | 91 – 102 |
| | Suy luận khoa học (6 thí nghiệm tự sinh) | 103 – 120 |

## Chức năng
- Trang chủ hình động, lý thuyết trọng tâm 6 chuyên mục.
- 20 đề cố định + đề tương đương (thay số) + rút đề ngẫu nhiên + luyện theo từng phần.
- Phòng thi: hẹn giờ, bảng 120 câu, đánh dấu, phím tắt, tự lưu bài, chấm điểm quy đổi /1200, xem lời giải.
- Giáo viên (tài khoản do admin cấp): thêm câu cố định hoặc **câu mẫu thay số** (biến ngẫu nhiên + biểu thức đáp án),
  tạo đề tương đương, rút đề từ ngân hàng, lưu đề, tải bản in kèm đáp án.

## Đưa lên GitHub Pages
1. Tạo repository mới (ví dụ `luyen-thi-dgnl`), tải lên toàn bộ thư mục này (giữ nguyên `index.html` và thư mục `js/`).
2. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, thư mục `/ (root)` → Save.
3. Sau 1–2 phút trang chạy tại `https://<tên-github>.github.io/luyen-thi-dgnl/`.

## Tài khoản & dữ liệu dùng chung
- Lần đầu: đăng nhập `admin` / `admin123`, **đổi mật khẩu ngay**, rồi cấp tài khoản giáo viên.
- Trang GitHub Pages là trang tĩnh: dữ liệu mới tạo nằm trong trình duyệt của máy đó.
  Để mọi máy cùng thấy: Giáo viên → *Đồng bộ lên web* → tải `shared-data.js` → thay file `js/shared-data.js` trên GitHub → Commit.
- Mật khẩu lưu dạng băm SHA-256; đây là mức bảo vệ cơ bản của trang tĩnh, không thay cho máy chủ có xác thực.

## Ghi chú nội dung
Câu hỏi và bài đọc do tác giả tự biên soạn theo phong cách đề ĐGNL và các đề quốc tế (SAT/ACT Science, Cambridge),
không sao chép nguyên văn sách hay đề có bản quyền. Đây là đề luyện tập, không phải đề thi chính thức.
