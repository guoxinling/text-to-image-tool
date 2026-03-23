# GitHub 部署指南

## 📋 前置要求

- GitHub 账号
- 已安装 Git

## 🚀 部署步骤

### 1. 在 GitHub 创建仓库

1. 访问 https://github.com/new
2. 仓库名称填写：`text-to-image-tool`
3. 选择 "Public"（公开）
4. 不要勾选 "Add a README file"
5. 点击 "Create repository"

### 2. 关联本地仓库

在项目目录下执行：

```bash
# 添加远程仓库地址（替换 yourusername 为你的GitHub用户名）
git remote add origin https://github.com/yourusername/text-to-image-tool.git

# 推送代码到GitHub
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

1. 打开你的仓库页面：https://github.com/yourusername/text-to-image-tool
2. 点击 "Settings"（设置）
3. 左侧菜单找到 "Pages"
4. "Source" 选择 "Deploy from a branch"
5. "Branch" 选择 "main"，路径选择 "/ (root)"
6. 点击 "Save"

### 4. 访问你的站点

等待 1-2 分钟后，访问：
**https://yourusername.github.io/text-to-image-tool/**

## 🔄 后续更新

当你修改代码后，执行以下命令更新：

```bash
# 查看修改的文件
git status

# 添加所有修改
git add .

# 提交修改
git commit -m "更新说明：修复了xxx"

# 推送到GitHub
git push origin main
```

GitHub Pages 会自动重新部署（约1-2分钟生效）。

## 🎨 自定义域名（可选）

如果你想用自己的域名：

1. 在仓库根目录创建 `CNAME` 文件
2. 文件内容填写你的域名，如：`notetool.yourdomain.com`
3. 在你的域名 DNS 设置中添加 CNAME 记录指向 `yourusername.github.io`
4. 提交并推送这个文件

## 📱 分享你的工具

部署成功后，你可以分享这个链接给朋友使用：

```
https://yourusername.github.io/text-to-image-tool/
```

## ❓ 常见问题

### Q: 页面显示空白？
A: 检查浏览器控制台是否有错误。可能是路径问题，确保所有资源使用相对路径。

### Q: 字体加载失败？
A: 确保网络可以访问 Google Fonts。如果在中国大陆，可以考虑替换为中文字体 CDN。

### Q: 导出图片模糊？
A: Canvas 已经设置为 2x 高清渲染，如果仍然模糊，检查浏览器缩放设置。

### Q: 如何修改默认内容？
A: 编辑 `js/config.js` 中的 `DEFAULT_CONFIG` 对象。

---

祝你部署顺利！有任何问题随时询问。
