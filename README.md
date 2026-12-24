# 60ke Apps

[应用目录](https://60ke.github.io/apps/) · [隐私说明](https://60ke.github.io/apps/privacy.html)

仅 site 目录发布到 GitHub Pages。编辑 site/app.js 的应用清单并添加原版图标，推送 main 后自动部署。统计使用独立的 Cloudflare Worker 和 D1，按北京时间汇总。数据库初始化脚本在 analytics/schema.sql。通过 Wrangler 的 PASSWORD secret 保护 /dashboard，用户名 60ke。商店 ID 确认后将 STORE_ID 设为 Worker 环境变量并更新扩展助手白名单。不要提交密码或令牌。
