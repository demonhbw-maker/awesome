# 检查项目更新

[中文导航](README.md)

安装 Node.js 20 或以上版本，在仓库根目录运行 `node guide/releases.mjs`。只读取本页导航中的 GitHub 公开项目，输出最近一次正式 Release 和日期，不会安装更新。没有正式发布时可点项目主页查看提交记录。

在 GitHub Actions 中选择「AI 工具更新周报」可手动运行。启用后每周一北京时间 09:00 计划运行，结果在该次运行的 Summary 中。GitHub 可能延迟调度。分叉仓库若未启用 Actions，可先使用本地方式。不会推送邮件或修改仓库内容。
