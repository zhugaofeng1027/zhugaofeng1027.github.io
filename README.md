# Academic Homepage

一个无需安装依赖、无需构建的静态学术主页。按照 dongguanting.github.io 的
配色、字体、字号、双栏比例、导航溢出菜单、列表排版和栏目顺序搭建，
个人资料、照片与论文条目由 `content.js` 配置。

## 本地预览

直接用浏览器打开 `index.html`，不需要启动服务器。

## 填写信息

编辑 `content.js`。中文注释标明了每项的用途，所有文字按纯文本显示。

| 配置项 | 内容 |
| --- | --- |
| `profile` | 姓名、中文名、身份与单位、照片、邮箱和社交链接 |
| `about` | 个人简介，每个数组元素是一段文字 |
| `interests` | 研究方向 |
| `goal` | 长期研究目标 |
| `note` | 可选的合作、求职等信息；为空时不显示 |
| `news` | 最新动态，建议按时间倒序；超出 280px 高度后区域内滚动 |
| `publications` | 按 `type` 分别显示在论文、预印本、技术报告栏目 |
| `experience` | 科研 / 工作 / 实习经历 |
| `education` | 教育经历 |
| `awards` | 荣誉和奖学金 |
| `talks` | 邀请报告 |
| `services` | 审稿等学术服务 |

不需要的列表条目可以直接删除；部分栏目设为 `[]` 后会同时隐藏栏目和对应导航。
未填写的社交链接和简历链接不显示。

### 照片和简历

把文件放在 `assets/` 目录，然后在 `profile` 中填写相对路径：

```js
avatar: "assets/photo.jpg",
cv: "assets/cv.pdf",
```

### 添加论文

复制一个 `publications` 数组中的对象，填写相应字段。`type` 可选
`"publication"`、`"preprint"`、`"report"`。可以用 `contribution` 和 `status`
分别记录作者顺位和录用状态。未填写的 Paper、Code、Project
链接自动隐藏；填写 `abstract` 或 `bibtex` 后会出现对应的展开入口。
已发表论文按年份分组。与参考站一致，论文以纯文字列表显示，没有缩略图卡片。

多行文字可以用 JavaScript 模板字符串，例如：

```js
bibtex: `@article{example,
  title={Paper title},
  author={Author name},
  year={2026}
}`,
```

## 发布到 GitHub Pages

推荐使用个人主页仓库，这样主页地址就是：

https://zhugaofeng1027.github.io/

1. 在你的 GitHub 下创建名为 `zhugaofeng1027.github.io` 的公开仓库。
2. 将当前目录内容上传到仓库根目录，确保根目录直接包含 `index.html`。
   注意同时上传 `assets/`、`content.js`、`app.js`、`styles.css` 和 `.nojekyll`。
3. 进入仓库 **Settings → Pages**。
4. 在 **Build and deployment → Source** 选择 **Deploy from a branch**。
5. 分支选择 `main`，目录选择 `/ (root)`，点击 **Save**。
6. 等待 Pages 部署完成后，打开上方主页地址。

也可以使用普通仓库，例如 `Homepage`。发布后的地址会是
`https://zhugaofeng1027.github.io/Homepage/`，本站使用相对资源路径，两种形式都支持。

本项目使用公开仓库 `zhugaofeng1027/zhugaofeng1027.github.io`，
由 GitHub Pages 从 `main` 分支的根目录自动发布。
后续修改 `content.js` 等文件并提交、推送到 `main` 后，网页会自动更新。

## 文件结构

```text
Homepage/
├── index.html                 页面框架
├── content.js                 个人信息和所有内容
├── app.js                     渲染、溢出导航和展开交互
├── styles.css                 桌面、手机和打印样式
├── assets/
│   ├── photo.jpg              主页头像
│   ├── avatar-placeholder.png 默认头像占位图
│   └── vendor/                本地 Lucide 图标库及许可证
└── .nojekyll                  GitHub Pages 静态发布标记
```

本站不调用 GitHub API，也不依赖外部字体或 CDN；本地预览与部署后使用同一套文件。
图标来自 Lucide，许可证见 `assets/vendor/LICENSE`。
