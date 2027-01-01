#!/bin/sh
# 打包上传到 Chrome 应用商店的 zip，只包含扩展运行需要的文件。
set -e
cd "$(dirname "$0")"
version=$(sed -n 's/.*"version": "\(.*\)".*/\1/p' manifest.json)
mkdir -p dist
rm -f "dist/safeMouse-$version.zip"
zip -qrX "dist/safeMouse-$version.zip" manifest.json background.js shared.js content.js \
  options.html options.css options.js icons _locales -x '*.DS_Store'
echo "dist/safeMouse-$version.zip"
