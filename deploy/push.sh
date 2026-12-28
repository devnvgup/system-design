#!/usr/bin/env bash
# Commit mọi thay đổi và đẩy lên GitHub. Dùng:  deploy/push.sh "nội dung thay đổi"
set -euo pipefail
cd "$(dirname "$0")/.."
# Desktop cũng là một git repo: chỉ chạy khi thư mục này có repo riêng.
[ -d .git ] || { echo "Thư mục này chưa có git repo riêng."; exit 1; }
# Lỗi cú pháp thì dừng, không đẩy trang hỏng lên.
if command -v node >/dev/null; then for f in *.js; do node --check "$f"; done; fi
git add -A
if git diff --cached --quiet; then echo "Không có thay đổi mới."
else git diff --cached --stat; git commit -q -m "${1:-Cập nhật $(date '+%Y-%m-%d %H:%M')}"; fi
git push -u origin HEAD
