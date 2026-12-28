#!/usr/bin/env bash
# Chép trang web lên VPS. Dùng:  ./deploy.sh IP-hoặc-tên-miền
set -euo pipefail
host="${1:?Dùng: ./deploy.sh IP-hoặc-tên-miền}"
cd "$(dirname "$0")/.."
# Chỉ chép file của trang. File cũ trên server không còn dùng sẽ bị xoá.
rsync -avz --delete --exclude='/deploy' --exclude='.*' --exclude='README.md' ./ "${TARGET:-deploy@$host:/var/www/system-design/}"
echo "Đã deploy lên $host"
