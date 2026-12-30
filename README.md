# A Piece of China · 篆刻入门

在 VS Code 中选择 File → Open Folder，打开解压后的 a-piece-of-china-local 文件夹。
双击 index.html 可直接在浏览器打开。编辑后保存，再刷新页面。

如果想在本地服务器上预览，在 VS Code 中选择 Terminal → New Terminal，运行：

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

这需要电脑已有 Python 3。浏览器访问 http://127.0.0.1:8000/ 。
按 Ctrl+C 停止服务器。

- index.html：页面结构和中文内容
- style.css：配色、字体和响应式布局
- atelier.webp：首屏的篆刻示意图

初次练习可以在 index.html 中找到「篆刻入门」的 h1 标题，改字、保存、刷新。
本地修改不会自动更新线上网站。需要管理版本时，可以将这个文件夹作为一个新的 GitHub 仓库。
