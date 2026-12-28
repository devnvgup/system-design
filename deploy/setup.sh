#!/usr/bin/env bash
# Chạy MỘT LẦN trên VPS Ubuntu mới, bằng root (chạy lại cũng không sao).
# Từ máy của bạn:  ssh root@IP 'bash -s' -- [tên-miền] < setup.sh
set -euo pipefail

main() {
  local site="${1:-:80}"   # không có tên miền thì phục vụ HTTP qua IP
  [ "$(id -u)" = 0 ] || { echo "Cần chạy bằng root."; exit 1; }
  # Chưa có SSH key mà tắt mật khẩu thì bạn tự khoá mình ở ngoài.
  [ -s /root/.ssh/authorized_keys ] || { echo "root chưa có SSH key. Thêm key rồi chạy lại."; exit 1; }

  echo "== 1. Cài gói"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -q
  apt-get install -yq caddy rsync ufw unattended-upgrades

  echo "== 2. Tạo user deploy: chỉ để chép file, không có sudo"
  id deploy >/dev/null 2>&1 || useradd --create-home --shell /bin/bash deploy
  install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
  install -m 600 -o deploy -g deploy /root/.ssh/authorized_keys /home/deploy/.ssh/authorized_keys
  install -d -m 755 -o deploy -g deploy /var/www/system-design

  echo "== 3. SSH: chỉ nhận key, tắt mật khẩu"
  install -d /etc/ssh/sshd_config.d
  # Tên bắt đầu bằng 00 vì sshd lấy giá trị đọc được đầu tiên.
  printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\nPermitRootLogin prohibit-password\n' > /etc/ssh/sshd_config.d/00-key-only.conf
  sshd -t
  systemctl reload ssh

  echo "== 4. Firewall: chỉ mở 22, 80, 443"
  ufw allow 22/tcp
  ufw allow 80/tcp
  ufw allow 443
  ufw --force enable

  echo "== 5. Web server"
  cat > /etc/caddy/Caddyfile <<CADDY
$site {
	root * /var/www/system-design
	encode gzip
	header Cache-Control no-cache
	header X-Content-Type-Options nosniff
	file_server
}
CADDY
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
  systemctl enable caddy
  systemctl restart caddy
  echo "Xong. Giờ chạy deploy.sh trên máy của bạn."
}
main "$@"
