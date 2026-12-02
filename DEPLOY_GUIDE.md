# EF5560《FinTech and AI in Finance》备考学习网站部署指南

本项目为 **100% 纯静态前端网站**（零后端、零数据库、零外部 CDN 强依赖），所有资源路径均为相对路径，离线打开或部署至 **GitHub Pages** / **私有服务器（Nginx / Caddy / Apache / 宝塔面板）** 均可秒开。

---

## 一、双版本部署包说明

- **`EF5560_Deploy_Lite.zip`（轻量版，约 600 KB）**：包含全部网站代码、课程大纲、`Practice Exam A / B` 官方模拟卷及 2 页 A4 手写抄写参考模板 PDF，极速上传 GitHub Pages，适合秒级发布。
- **`EF5560_Deploy_Full.zip`（完整版，约 95 MB）**：在轻量版基础上额外打包全部 12 讲原版课程 PDF 课件与 Lec11/12 双语题解 PDF（单文件最大 `Lec11` 为 15.9 MB，符合 GitHub 单文件 < 100 MB 限制）。

---

## 二、部署到 GitHub Pages（免费、约 2 分钟）

1. 在 GitHub 新建一个公开仓库（例如 `ef5560-study`）。
2. 将解压后的全部文件（务必保留根目录的 `.nojekyll` 与 `resources/` 目录）推送到 `main` 分支根目录：
   ```bash
   git init
   git add .
   git commit -m "Deploy EF5560 Study OS"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
   > **提示**：如推送 `EF5560_Deploy_Full.zip`（约 95 MB），因包含 12 份原版 PDF，建议在网络稳定时推送，或先用 `Lite` 版上线，再将 `resources/slides/` 分批提交。
3. 打开仓库的 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main` / `/ (root)` → 点击 **Save**
4. 等待 1–2 分钟即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。

---

## 三、部署到私有服务器（Nginx / 宝塔面板）

1. 将压缩包解压到服务器静态目录，例如 `/var/www/ef5560/`。
2. Nginx 极简配置示例：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/ef5560;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }

       # 静态 PDF 与脚本缓存优化
       location ~* \.(pdf|css|js)$ {
           expires 7d;
           add_header Cache-Control "public";
       }
   }
   ```
3. 重载 Nginx（`nginx -s reload`），推荐配置 HTTPS 证书以获得最佳剪贴板一键复制体验。
