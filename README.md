# A Piece of China

A static guide to Chinese seal carving in English, French and Simplified Chinese.

## 本地预览与发布

解压后直接在浏览器打开 index.html。网站使用相对路径，无需安装依赖或编译。首次访问默认英文，之后优先使用读者手动选择的语言。可用 ?lang=en、?lang=fr、?lang=zh 指定语言，例如 index.html?lang=zh#technique。

使用 GitHub Pages 从 main 根目录发布时，在仓库根目录放置 index.html、style.css、guide.js、translations.js、icon.svg、brush.ttf、OFL.txt、CNAME、.nojekyll、images 和 motion。请保留文件名大小写和子目录结构。CNAME 为 apieceofchina.com。只上传解压后的站点，不要把 ZIP 或外层目录放在主页位置。

更新已有仓库时，先运行 git status。若仍有 rebase 或未解决的冲突，请先处理。工作区干净时，在 main 分支执行 git pull --ff-only origin main。然后将解压出的文件复制到仓库根目录，覆盖同名文件并合并图片目录，保留 .git 和其他无关文件。确认 git status 后再提交。

```bash
git add index.html style.css guide.js translations.js icon.svg brush.ttf OFL.txt CNAME .nojekyll images motion README.md
git diff --cached --stat
git commit -m "Update the trilingual seal carving guide"
git push origin main
```

如需保留旧版 README.md，可以跳过复制并从 git add 中移除它。

## 修改内容

- index.html 保留英文正文与四章结构。页面内定位支持 #overview、#impression、#technique、#cuts、#stones、#sculpture、#show。
- translations.js 是运行时文案表。按 data-text 或 data-alt 的键名查找并修改 en、fr、zh。变更英文时请同步修改 index.html 的静态文字。
- style.css 控制颜色、布局、字号与手机适配。guide.js 控制语言、章节、朱白文对比、术语表、图片查看和动图。
- images/history 与 images/stones 为实物照片及历史印蜕。images/steps 为六幅 AI 步骤示意图。motion 下为三语刀法原理 GIF 及停止时显示的静帧。images/sculpture 为巴黎中国文化中心展览图片。
- 页脚的 Image credits 列出了图片来源、作者和授权信息。请保留署名和许可链接。石雕展览照片按项目方取得的许可用于本网站，其他用途需另行确认授权。字体许可见 OFL.txt。
