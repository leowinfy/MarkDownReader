# MarkDownReader

> 简洁专业的静态Markdown阅读器

![版本](https://img.shields.io/badge/版本-v1.0.4-blue)
![开发者](https://img.shields.io/badge/开发者-leowinfy-green)
![许可证](https://img.shields.io/badge/许可证-MIT-orange)

## 简介

MarkDownReader 是一个纯前端的静态Markdown阅读器，使用 Vditor 作为渲染引擎，支持多层级目录浏览、响应式设计，完美适配移动端和PC端。

### 特点

- **无需后端** - 纯静态网页，可直接部署到任何静态文件服务器
- **首页目录列表** - 首页直接显示所有文档的目录结构，文件名自动换行完整显示
- **目录弹窗** - 阅读时可通过顶部按钮打开目录弹窗，移动端覆盖95%屏幕
- **夜间模式** - 支持日间/夜间模式切换，表格完美适配深色主题
- **Vditor渲染** - 纯预览模式，只显示渲染内容，无编辑框
- **卡片式阅读** - 内容在白色卡片中居中显示，带圆角和阴影
- **响应式设计** - 完美适配移动端和PC端
- **一键部署** - 自动生成索引，上传即可使用

## 项目结构

```
MarkDownReader/
├── index.html              # 主页面
├── css/
│   └── style.css          # 样式文件
├── js/
│   └── app.js             # 主应用逻辑
├── tools/
│   ├── generate-index.js  # 索引生成程序
│   └── package.json       # Node.js依赖配置
├── data/
│   └── index.json         # 自动生成的文件索引
├── docs/                  # Markdown文件存储目录
└── README.md              # 项目说明文档
```

## 快速开始

### 1. 准备文档

将您的Markdown文件放入 `docs/` 目录中，支持子目录结构：

```
docs/
├── README.md
├── 指南.md
└── 示例/
    └── 示例文档.md
```

### 2. 生成索引

进入 `tools/` 目录，运行索引生成程序：

```bash
cd tools
node generate-index.js
```

生成成功后会显示：

```
MarkDownReader 索引生成程序 v1.0.0
开发者：leowinfy

扫描目录: D:\LeosCode\ClaudeCode\MarkDownReader\docs

成功生成索引文件: D:\LeosCode\ClaudeCode\MarkDownReader\data\index.json
文件总数: X
目录总数: Y

完成！现在可以打开 index.html 查看阅读器。
```

### 3. 启动服务

使用任何静态文件服务器打开 `index.html`，例如：

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js http-server
npx http-server

# 使用 PHP
php -S localhost:8000
```

然后在浏览器中访问 `http://localhost:8000`

## 功能说明

### 首页目录浏览

- 首页直接显示所有文档的完整目录列表
- 支持多层级目录结构
- 点击目录名展开/折叠子目录
- 显示文件名和文档标题
- 文件名自动换行，完整显示所有内容
- 当前阅读的文件会高亮显示

### 阅读页面

- **卡片式设计** - 内容在白色卡片中居中显示，带圆角和阴影
- **纯预览模式** - 只显示渲染后的内容，无编辑框
- **夜间模式** - 点击顶部"夜间"按钮切换日间/夜间主题
- **目录按钮** - 阅读时点击"目录"按钮打开侧边弹窗
- **首页按钮** - 快速返回首页目录列表
- **Vditor工具栏** - 支持导出、全屏、主题切换等功能

### 夜间模式

- 深色主题，保护视力
- 表格完美适配深色背景（包括表头、表格内容、边框）
- 代码块自动切换深色主题
- 主题设置自动保存到本地存储
- 刷新页面后保持主题选择

### 移动端支持

- 响应式布局自动适配屏幕尺寸
- 目录弹窗覆盖95%屏幕宽度，近乎全屏显示
- 文件名自动换行，充分利用屏幕空间
- 触摸友好的交互设计

## 界面预览

### 日间模式
- 浅色背景，专业简洁
- 白色卡片内容区域
- 蓝色强调色

### 夜间模式
- 深蓝灰色背景
- 深色卡片内容区域
- 浅蓝色文字，护眼舒适

## 部署

### 部署到Web服务器

将整个项目文件夹上传到任何支持静态文件的Web服务器：

- Nginx
- Apache
- GitHub Pages
- Vercel
- Netlify
- 或任何云存储的静态网站托管

### 本地使用

直接用浏览器打开 `index.html` 也可以正常使用（可能受到浏览器本地文件访问限制）。

## 技术栈

- **前端框架**: 纯 JavaScript (ES6+)
- **Markdown渲染**: [Vditor 3.9.9](https://b3log.org/vditor/) preview模式
- **样式**: CSS3 (Grid布局、Flexbox、CSS变量)
- **工具**: Node.js

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

需要支持 ES6+ 和 CSS Grid 的现代浏览器。

## 开发者

**leowinfy**

## 版本历史

### v1.0.4 (2026-01-18)

- ✅ 文件名自动换行显示，完整展示所有内容
- ✅ 移动端目录弹窗加宽至95%屏幕宽度
- ✅ 进一步优化夜间模式表格样式

### v1.0.3 (2026-01-18)

- ✅ 修复夜间模式表格背景色问题
- ✅ 目录弹窗加宽至450px
- ✅ 阅读内容添加卡片式边框
- ✅ 添加夜间模式切换功能
- ✅ 首页显示完整目录列表
- ✅ 移除侧边栏，改用目录弹窗

### v1.0.0 (2026-01-17)

- 初始版本发布
- 支持目录浏览
- Vditor渲染集成
- 响应式设计
- 移动端适配

## 许可证

[MIT License](LICENSE)

## 更新索引

当您添加、删除或修改 `docs/` 目录中的文件后，需要重新运行索引生成程序：

```bash
cd tools
node generate-index.js
```

然后将更新后的 `data/index.json` 与其他文件一起上传到服务器。

## 注意事项

1. 确保每次更新文档后都重新生成索引文件
2. Markdown文件的第一个 `#` 标题会被用作文档标题
3. 支持的文件扩展名：`.md` 和 `.MD`
4. 隐藏文件（以 `.` 开头）会被自动忽略

## 常见问题

**Q: 为什么打开页面后没有显示文档？**

A: 请确保已经运行了 `node generate-index.js` 生成索引文件。

**Q: 为什么双击打开 index.html 无法加载文档？**

A: 浏览器的本地文件安全策略可能阻止了fetch请求。请使用HTTP服务器运行，如 `python -m http.server 8000`。

**Q: 如何修改主题颜色？**

A: 编辑 `css/style.css` 文件中的 `:root` CSS变量。

**Q: 夜间模式的表格还是白色背景怎么办？**

A: 请使用 `Ctrl+Shift+R`（Windows）或 `Cmd+Shift+R`（Mac）强制刷新浏览器缓存，确保加载了最新的CSS文件。

**Q: 支持哪些Markdown语法？**

A: Vditor支持几乎所有CommonMark和GFM（GitHub Flavored Markdown）语法，包括表格、任务列表、数学公式等。详见 [Vditor文档](https://b3log.org/vditor/)。
