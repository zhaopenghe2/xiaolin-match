# 小琳の开心消消乐

写给小琳的专属三消小游戏，可直接放到 **GitHub Pages**（纯 HTML / CSS / JS）。

## 本地试玩

用浏览器打开 `index.html` 即可。

或在本目录启动本地服务：

```bash
npx --yes serve .
```

## 免费发布到 GitHub Pages

1. 在 GitHub 新建一个仓库（例如 `happy-match`）
2. 把本文件夹内容推上去：

```bash
git init
git add .
git commit -m "Add happy match-3 game"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

3. 打开仓库 **Settings → Pages**
4. Source 选 **Deploy from a branch**
5. Branch 选 `main`，文件夹选 `/ (root)`，保存
6. 一两分钟后访问：

`https://<你的用户名>.github.io/<仓库名>/`

## 玩法

- 手机：按住方块向相邻方向滑动即可交换
- 电脑：点击选中，再点相邻方块；也可拖动交换
- 横/竖连成 3 个及以上即可消除
- 在步数用完前达到目标分数即可过关
- 开始游戏后会播放可爱 K-Pop 风 BGM，可点「音乐」开关

## 音乐致谢

BGM：*Pastel Street Step*（Otomusu，可免费商用）
