# 双栏 EPUB 阅读器 · EPUB AI Reader

把两本 EPUB 拖进浏览器，左右各选一章，就能并排读两个译本，或对照同一主题的不同写法。单本阅读支持章节目录、搜索和字体调整。

[English](epub-ai-reader/README.md) · [阅读界面](epub-ai-reader/index.html) · [本地服务](epub-ai-reader/server.mjs)

## 试试对照阅读

1. 导入两本你有权使用、来源可信的 EPUB。也可以先导入一本，点击目录跳转到想读的章节。
2. 选择「书籍比较」，在左右两栏分别选择书和章节。两边的章节序号可以不同。
3. 打开「同步滚动」一起翻阅。两段文字长度差异较大时，关闭同步，分别调整到对应段落。

| 功能 | 当前实现 |
| --- | --- |
| 本地阅读与双栏比较 | 浏览器通过 JSZip 解析 EPUB，无需 API Key。页面从 CDN 加载 JSZip，首次打开需要联网。 |
| 总结本章 | 通过本地服务请求 DeepSeek，发送章节标题和最多 4,000 个正文字符。请求失败或缺少密钥时，页面可能显示预设示例。 |
| AI 对比分析 | 当前仅演示交互流程。弹窗使用所选章节的标题和固定文案，未分析两章正文。 |

## 本地运行

需要 Node.js 18 或更高版本，使用内置模块，无需安装 npm 依赖。

```bash
git clone https://github.com/17717449078-vp/epub-ai-reader.git
cd epub-ai-reader/epub-ai-reader
npm start
```

打开 [localhost:3000](http://localhost:3000)。如果已经下载并解压仓库，直接进入含 [package.json](epub-ai-reader/package.json) 的内层目录运行 `npm start`。按 Ctrl+C 停止服务。

## 启用章节总结

在启动服务前设置环境变量 `DEEPSEEK_API_KEY`，设置后重新运行 `npm start`。点击「总结本章」会通过本地的 `/api/chat` 将上述内容发送给 DeepSeek，请先确认可以分享这段文字。调用可能产生费用。

请勿把密钥写入网页或项目目录。服务没有访问鉴权，请仅在可信网络中本地使用，避免将端口暴露到公网。
