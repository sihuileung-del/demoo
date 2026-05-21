# My First GitHub Project

这是我的第一个 GitHub 入门项目。它是一个很小的网页，用来练习 Git 和 GitHub 的基本流程。

## 这个项目里有什么

- `index.html`：网页结构
- `styles.css`：页面样式
- `script.js`：按钮互动
- `.gitignore`：告诉 Git 哪些文件不用记录

## 快速打开

在电脑上双击 `index.html`，就能看到页面。

## GitHub 基本常识

Git 是版本管理工具，负责记录文件的变化。

GitHub 是代码托管平台，负责把你的 Git 项目放到网上，方便备份、分享和协作。

Repository，简称 repo，就是一个项目仓库。

Commit 是一次保存记录。每次 commit 都应该说明“这次改了什么”。

Branch 是分支。你可以在分支上尝试新功能，不影响主线。

Pull Request，简称 PR，是把一个分支的改动申请合并到另一个分支。

Issue 是任务、问题或想法的记录区。

README 是项目门面。别人打开仓库时，通常最先看到它。

## 最常用的 Git 流程

```bash
git status
git add .
git commit -m "Add first project files"
git push
```

它们分别表示：

- 查看当前文件状态
- 选择要保存的改动
- 生成一次版本记录
- 把本地记录上传到 GitHub

## 第一次上传到 GitHub 的步骤

1. 在 GitHub 网站点击 `New repository`
2. 仓库名可以填 `first-github-project`
3. 先不要勾选自动创建 README，因为本项目已经有 README
4. 创建后，复制 GitHub 给你的远程仓库地址
5. 在本项目目录里执行 GitHub 页面提示的命令

常见命令长这样：

```bash
git remote add origin https://github.com/你的用户名/first-github-project.git
git branch -M main
git push -u origin main
```

## 给未来自己的小建议

小步提交。每完成一个清晰的小变化，就 commit 一次。

Commit 信息写得像给朋友留便签：短，但要能看懂。

遇到问题时先看 `git status`，它通常会告诉你下一步该做什么。
