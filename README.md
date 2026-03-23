# 笔墨手书 - Markdown转手写图片工具

> 📝 将 Markdown 文本转换为精美的手写风格图片，专为小红书、朋友圈分享优化

![笔墨手书](https://img.shields.io/badge/笔墨手书-v1.0-ff6b9d)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ 特性

- 🎨 **多种手写字体**：优雅手写、活泼手写、连笔手写、霞鹜文楷等
- 📄 **丰富纸张背景**：经典白、奶油纸、牛皮纸、方格纸、横线本等
- 🎭 **精美配色主题**：素雅纸张、牛油果绿、焦糖拿铁、午夜蓝调、蜜桃乌龙
- 📱 **小红书尺寸**：自动生成 1242×1660px（3:4）标准尺寸
- 🔄 **智能分页**：内容过长自动分页，支持多页导出
- 💾 **本地存储**：自动保存草稿，刷新不丢失
- 🚀 **一键导出**：支持 PNG/JPG 格式下载

## 🚀 快速开始

### 在线使用

直接访问 GitHub Pages 部署地址即可使用：
[https://yourusername.github.io/text-to-image-tool](https://yourusername.github.io/text-to-image-tool)

### 本地运行

```bash
# 克隆仓库
git clone https://github.com/yourusername/text-to-image-tool.git

# 进入目录
cd text-to-image-tool

# 用浏览器打开 index.html
# 或者启动本地服务器
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 📝 使用指南

### 1. 输入内容
在左侧编辑区输入或粘贴 Markdown 格式的文本：

```markdown
# 一级标题
## 二级标题

这是一段普通的文字，支持**粗体**和*斜体*。

- 列表项一
- 列表项二
- 列表项三

> 这是一段引用文字，会显示为特殊的引用样式
```

### 2. 选择样式
在左侧面板选择：
- **字体风格**：5种手写字体可选
- **纸张背景**：8种纸张纹理
- **配色主题**：5套配色方案
- **字号/行距**：自由调节

### 3. 预览效果
右侧实时预览生成的效果，支持翻页查看。

### 4. 导出图片
点击「导出 PNG/JPG」按钮，即可下载高清图片。

## 🛠️ 技术栈

- **纯前端实现**：HTML5 + CSS3 + JavaScript (ES6+)
- **Markdown 解析**：Marked.js
- **Canvas 渲染**：原生 Canvas API
- **字体**：Google Fonts + 中文字体 CDN
- **无需后端**：完全静态部署

## 📁 项目结构

```
text-to-image-tool/
├── index.html          # 主页面
├── css/
│   ├── style.css      # 主样式
│   └── themes.css     # 主题配色
├── js/
│   ├── main.js        # 应用入口
│   ├── config.js      # 配置常量
│   ├── markdown-parser.js  # Markdown 解析
│   └── canvas-renderer.js  # Canvas 渲染引擎
├── assets/
│   ├── papers/        # 纸张纹理
│   └── icons/         # 图标资源
├── lib/
│   └── marked.min.js  # Markdown 解析库
└── README.md          # 说明文档
```

## 🎯 核心功能

### Markdown 支持
- ✅ 标题 (H1-H3)
- ✅ 段落
- ✅ 粗体、斜体
- ✅ 有序/无序列表
- ✅ 引用块
- ✅ 代码块
- ✅ 分割线

### 样式定制
- 5种手写字体
- 8种纸张背景
- 5套配色主题
- 可调节字号 (14-32px)
- 可调节行距 (1.2-2.5)

### 导出功能
- PNG 格式（无损）
- JPG 格式（压缩）
- 单页导出
- 多页合并导出

## 🌟 使用场景

- 📕 **小红书笔记**：将读书笔记、知识总结转为精美图片
- 📷 **朋友圈分享**：金句、感悟的手写风格展示
- 📚 **学习笔记**：将 Markdown 笔记视觉化
- 💼 **内容创作**：自媒体配图快速生成

## 🔮 未来计划

- [ ] 更多字体选择
- [ ] 自定义纸张上传
- [ ] 装饰元素（贴纸、胶带、印章）
- [ ] 模板库
- [ ] 批量导出
- [ ] 图片插入
- [ ] 手写签名

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可

MIT License © 2026 笔墨手书

## 🙏 致谢

- [Marked](https://marked.js.org/) - Markdown 解析器
- [Google Fonts](https://fonts.google.com/) - 英文字体
- [霞鹜文楷](https://github.com/lxgw/LxgwWenKai) - 中文字体

---

Made with ❤️ by 笔墨手书
