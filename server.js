/**
 * 零依赖静态服务器(优化加载):
 * - Brotli/Gzip 压缩文本类资源(JS/CSS/HTML/SVG),内存缓存压缩结果
 * - Cache-Control:带内容指纹的 assets 一年不可变;其余资源 7 天
 * - 正确 MIME、Keep-Alive(Node http 默认)、无目录列表
 * 用法: node server.js [端口]  (默认 4173)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = __dirname;
const PORT = Number(process.argv[2] || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
};

/** 压缩缓存:路径 → {br:Buffer, gz:Buffer} */
const compCache = new Map();

function compressible(type) {
  return /text\/|application\/javascript|application\/json|image\/svg/.test(type);
}

function bestEncoding(req, canBr, canGz) {
  const ae = req.headers['accept-encoding'] || '';
  if (canBr && /br/.test(ae)) return 'br';
  if (canGz && /gzip/.test(ae)) return 'gzip';
  return null;
}

function getCompressed(file, buf) {
  let entry = compCache.get(file);
  if (!entry) {
    entry = {
      br: zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }),
      gz: zlib.gzipSync(buf, { level: 6 }),
    };
    compCache.set(file, entry);
  }
  return entry;
}

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  } catch {
    res.writeHead(400); return res.end('bad request');
  }
  if (urlPath.endsWith('/')) urlPath += 'index.html';

  const file = path.normalize(path.join(ROOT, urlPath));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end('forbidden'); }

  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('not found'); }

    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    // 指纹资源一年不可变;HTML 入口永不直接缓存(必须重新校验,304 廉价);
    // 其余资源 7 天。避免设备上残留损坏 HTML 导致黑屏。
    const cacheControl = ext === '.html'
      ? 'no-cache'
      : urlPath.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=604800';
    const etag = `"${buf.length.toString(16)}-${Math.floor(fs.statSync(file).mtimeMs).toString(16)}"`;
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, { ETag: etag, 'Cache-Control': cacheControl });
      return res.end();
    }
    const headers = {
      'Content-Type': type,
      'Cache-Control': cacheControl,
      ETag: etag,
    };

    if (compressible(type)) {
      const enc = bestEncoding(req, true, true);
      if (enc) {
        const { br, gz } = getCompressed(file, buf);
        const payload = enc === 'br' ? br : gz;
        headers['Content-Encoding'] = enc;
        headers['Vary'] = 'Accept-Encoding';
        headers['Content-Length'] = payload.length;
        res.writeHead(200, headers);
        return res.end(payload);
      }
    }

    headers['Content-Length'] = buf.length;
    res.writeHead(200, headers);
    res.end(buf);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`guangxu static server (gzip/br) → http://127.0.0.1:${PORT}`);
});
