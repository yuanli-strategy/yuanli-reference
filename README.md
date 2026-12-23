# 原力增长 · 企业大脑｜找到增长的第 37 手

这是面向企业家学员的公开体验版。通过六个案例，查看人群、渠道、内容和产品四个维度的经营线索，选择适合自己的验证方式，生成本周增长实验卡。

[从首页开始](https://yuanli-strategy.github.io/yuanli-reference/) · [直接看六个案例的拆解](https://yuanli-strategy.github.io/yuanli-reference/#story)

## 本地查看

下载 `docs/index.html`，用浏览器直接打开。图片、样式和脚本都在这一个文件中。实验卡在浏览器中生成，可复制或下载为文本。

## 维护与发布

- `stories.js` 保存六个案例、热力图说明和实验卡内容。
- `design.css` 和 `actions.js` 控制页面样式与交互。
- `art/` 存放七张 WebP 场景图。
- `build.cjs` 将页面和资源打包为独立网页。

在仓库根目录使用 Node.js 运行 `node build.cjs`，无需安装第三方依赖。预览页面后，将源文件和重新生成的 `docs/index.html` 一起提交到 `main`。GitHub Pages 的发布目录为 `/docs`。

本仓库公开可见，仅提交已获准公开的脱敏内容。
