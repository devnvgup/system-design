# Học system design / System design course

Mở `index.html` bằng trình duyệt là học được, không cần cài gì. / Open `index.html` in a browser; nothing to install.

- `lessons.js`, `lessons2.js`: bài nền tảng, từ điển
- `cases.js`: Facebook, WhatsApp, YouTube, Uber, Amazon, Google…
- `lessons3.js`: đi sâu Redis, Kafka, RabbitMQ, saga, Kubernetes, và hệ thống ghép tất cả
- `lessons4.js`: isolation, sửa lệch bản sao, CQRS, cell, bảo mật
- `curriculum.js`: **thứ tự học** (`PATH`) và đề tự code sau mỗi bài (`LABS`)
- `sims.js`: mô phỏng tương tác
- `engine.js`, `app.js`, `style.css`: khung trang, sơ đồ, ngôn ngữ, sáng/tối

Mọi chuỗi có dạng `[tiếng Việt, English]`. Thêm bài bằng `lesson(...)` rồi thêm id vào `PATH`, thêm sơ đồ bằng `FLOWS.ten = {...}`.

## Đưa lên VPS / Deploy

VPS Ubuntu 24.04, đã gắn SSH key cho root. Chạy trong thư mục `deploy/`:

1. Một lần: `ssh root@IP 'bash -s' -- ten-mien.com < setup.sh` (bỏ tên miền nếu chưa có)
2. Mỗi lần sửa bài: `./deploy.sh IP`

Đẩy lên GitHub sau khi sửa: `deploy/push.sh "nội dung thay đổi"`
