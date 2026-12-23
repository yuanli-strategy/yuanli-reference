# 原力增长 · 企业大脑｜找到你企业的第 37 手

[4.1 公开体验版](https://yuanli-strategy.github.io/yuanli-reference/) · [六大案例](https://yuanli-strategy.github.io/yuanli-reference/#cases) · [原力增长方法论](https://yuanli-strategy.github.io/yuanli-reference/#method) · [四维价值空间](https://yuanli-strategy.github.io/yuanli-reference/#reader) · [原力大脑](https://yuanli-strategy.github.io/yuanli-reference/#brain) · [增长实验卡](https://yuanli-strategy.github.io/yuanli-reference/#lab)

面向企业家的公开案例。四个企业共创案例已匿名，另两个来自原力自营业务。配图为 AI 场景示意。案例将经营记录、线索和待验证的机会分开说明。

## 阅读和分享

分享首页可以从头阅读，也可直达 [文化手作](https://yuanli-strategy.github.io/yuanli-reference/#care)、[高端服饰](https://yuanli-strategy.github.io/yuanli-reference/#season)、[人才招聘](https://yuanli-strategy.github.io/yuanli-reference/#talent)、[定制婚礼](https://yuanli-strategy.github.io/yuanli-reference/#story)、[家居香氛](https://yuanli-strategy.github.io/yuanli-reference/#scene) 和 [青少年教育](https://yuanli-strategy.github.io/yuanli-reference/#return)。

四维对照按行给出具体行动。展开后可查看研究用热力图，颜色表示证据进展。原力大脑板块使用预置示例，实验卡有六类问题、三个阶段。全站在浏览器本地运行，不连接企业账户或在线模型，无需填写或上传企业资料。下载 `docs/index.html` 后可离线打开。

## 维护与发布

- `stories.js` 保存六个案例、专业热力图和实验卡内容。
- `opportunities.js` 保存四维对照、行动示例、证据边界和决策记录示例，案例键和排列与 `stories.js` 对应。
- `design.css` 和 `actions.js` 控制视觉样式、导航与交互。
- `art/` 存放棋盘封面、六张场景图和原力大脑插图。
- 在仓库根目录用 Node.js 运行 `node build.cjs`，无需安装第三方依赖。构建会校验案例、维度、实验卡数量和页内链接。
- 预览桌面和窄屏页面，检查案例切换、热力图、实验卡复制及下载。将源文件和生成的 `docs/index.html` 一并提交至 `main`。GitHub Pages 从 `/docs` 目录发布。

仅提交已获准公开的脱敏内容。
