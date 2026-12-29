# 按显存选择起步模型

[中文导航](README.md) · [Windows 起步](windows.md)

在任务管理器 → 性能 → 独立 GPU 查看专用 GPU 内存。以下是试用建议。上下文长度、分辨率、帧数和同时打开的程序都会影响实际占用。

| 用途 | 6 GB 显存 | 12 GB 显存 |
| --- | --- | --- |
| 聊天、短文摘要 | [Qwen3 4B](https://ollama.com/library/qwen3:4b) 量化版，短上下文 | [Qwen3 8B](https://ollama.com/library/qwen3:8b) 量化版 |
| 绘画 | SD 1.5，512 像素，单张 | SDXL，1024 像素，单张 |
| 视频 | FramePack 达标称下限，速度待测 | [Wan2.2 5B 工作流](https://docs.comfy.org/tutorials/video/wan/wan2_2)，先试短片 |

模型文件大小和运行显存不同。Wan2.2 官方示例的 8 GB 参考值依赖 ComfyUI 原生卸载，不能直接套用到其他运行方式。

只分享模型来源、版本和工作流。权重、输入素材、输出文件留在本机。
