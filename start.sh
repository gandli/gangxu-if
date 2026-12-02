#!/bin/bash
# 风暴前夜：光绪 — 本地复刻启动脚本(gzip/brotli 压缩 + 缓存)
cd "$(dirname "$0")"
PORT="${1:-4173}"
if command -v node >/dev/null 2>&1; then
  echo "启动本地服务(node, 压缩): http://localhost:${PORT}"
  exec node server.js "$PORT"
else
  echo "启动本地服务(python, 无压缩): http://localhost:${PORT}"
  exec python3 -m http.server "$PORT" --bind 127.0.0.1
fi
