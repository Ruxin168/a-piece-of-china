# A Piece of China · 篆刻入门

在 VS Code 中打开项目文件夹。
双击 index.html 可直接在浏览器打开。编辑后保存，再刷新页面。

如果想在本地服务器上预览，在 VS Code 中选择 Terminal → New Terminal，运行：

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

这需要电脑已有 Python 3。浏览器访问 http://127.0.0.1:8000/ 。
按 Ctrl+C 停止服务器。

- index.html：页面结构和中文内容
- style.css：配色、字体和响应式布局
- images/：各栏目示意图\n- guide.js：栏目切换、印蜕演示与术语表\n- CNAME：GitHub Pages 自定义域名 apieceofchina.com

初次练习可以在 index.html 中找到「篆刻入门」的 h1 标题，改字、保存、刷新。
本地修改不会自动更新线上网站。提交并推送到 GitHub 的 main 分支后，GitHub Pages 会重新部署。


## 语言

右上角可选中文、英语或法语。首次打开默认中文。浏览器允许本地存储时，会记住主动选择的语言。
分享时可以使用 ?lang=zh、?lang=en 或 ?lang=fr，例如 https://apieceofchina.com/?lang=fr#sculpture 。

中文正文在 index.html 中，英文和法文在 translations.js 中，使用相同的 data-i18n 键定位。切换语言不会关闭展开的步骤。
