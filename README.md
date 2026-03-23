# 个人网站 - 小白开发者指南

欢迎使用这个个人网站模板！这份指南将帮助你轻松自定义和扩展网站内容，即使你是刚开始学习网页开发的新手。

## 🚀 快速开始

### 1. 查看网站

首先，让我们看看网站的样子：
1. 打开文件资源管理器，找到 `NewWebDesignTest` 文件夹
2. 在地址栏输入 `cmd` 并按回车，打开命令提示符
3. 在命令提示符中输入以下命令并按回车：
   ```
   python -m http.server 8000
   ```
4. 打开浏览器，访问 `http://localhost:8000` 即可看到网站
5. 要停止服务器，回到命令提示符窗口，按 `Ctrl + C`

### 2. 文件结构说明

```
NewWebDesignTest/
├── index.html        # 首页
├── about.html        # 关于我页面
├── projects.html     # 项目库页面
├── project-detail.html # 项目详情页
├── contact.html      # 联系表单页面
├── css/
│   └── style.css     # 网站样式文件
├── js/
│   └── main.js       # 交互功能脚本
├── assets/           # 存放图片和视频的文件夹
└── README.md         # 本指南文件
```

## ✏️ 自定义网站内容

### 修改个人信息

1. **修改首页标题和简介**：
   - 用记事本或编辑器打开 `index.html`
   - 找到 `<title>` 标签修改网站标题
   - 找到 `<h1>` 和 `<p class="tagline">` 标签修改首页的大标题和副标题

2. **更新"关于我"页面**：
   - 打开 `about.html`
   - 修改 `<h3>` 标签里的名字
   - 更新 `<p class="profile-description">` 里的个人简介
   - 修改联系方式：找到 `<div class="contact-details">` 区域，更新邮箱、电话和地址

3. **修改技能展示**：
   - 在 `about.html` 中找到 `<div class="skills-grid">` 区域
   - 每个 `<div class="skill-card">` 代表一个技能
   - 修改 `<h4>` 标签里的技能名称
   - 修改 `<i class="fab fa-xxx"></i>` 中的图标（可在 [Font Awesome](https://fontawesome.com/icons) 查找图标代码）
   - 调整进度条：修改 `style="width: 90%"` 中的百分比数字

### 添加个人照片

1. 将你的照片复制到 `assets` 文件夹
2. 打开 `about.html`
3. 找到 `<div class="profile-image">` 区域
4. 将 `<div class="placeholder-image">` 替换为：
   ```html
   <img src="assets/你的照片文件名.jpg" alt="个人照片" style="width: 250px; height: 250px; border-radius: 50%; object-fit: cover;">
   ```
5. 确保文件名与你复制到 `assets` 文件夹的照片名称一致

### 修改项目展示

1. **修改项目列表**：
   - 打开 `projects.html`
   - 每个 `<div class="project-card">` 代表一个项目
   - 修改 `<h3 class="project-title">` 中的项目名称
   - 更新 `<p class="project-description">` 中的项目描述
   - 修改项目链接：`<a href="project-detail.html">` 可以改为你的项目网址

2. **添加项目图片**：
   - 将项目图片复制到 `assets` 文件夹
   - 找到 `<div class="placeholder-image">` 并替换为：
   ```html
   <img src="assets/项目图片文件名.jpg" alt="项目名称" style="width: 100%; height: 100%; object-fit: cover;">
   ```

### 修改联系表单

1. 打开 `contact.html`
2. 找到 `<div class="contact-details">` 区域
3. 更新邮箱、电话和地址信息
4. 表单目前是模拟提交，如需实际发送邮件，需要后端支持（超出本指南范围）

## 🎨 更改网站样式

### 修改颜色方案

1. 打开 `css/style.css` 文件
2. 找到开头的 `:root` 部分：
   ```css
   :root {
       --primary-color: #3aca4d; /* 主色调 */
       --secondary-color: #5fc084; /* 辅助色 */
       --dark-bg: #121212; /* 深色背景 */
       --darker-bg: #0A0A0A; /* 更深色背景 */
       --text-light: #E0E0E0; /* 浅色文本 */
       --text-muted: #9E9E9E; /* 次要文本 */
   }
   ```
3. 修改这些颜色值即可改变整个网站的配色
   - 可以在 [HTML颜色代码](https://htmlcolorcodes.com/) 查找喜欢的颜色代码
   - 只需替换 `#` 后面的6位字符

### 修改字体大小

1. 在 `style.css` 中找到对应的元素样式
2. 修改 `font-size` 的值
   - 例如：`h1 { font-size: 2.5rem; }` 可以改为 `3rem` 使标题更大
   - `rem` 是相对单位，1rem = 16px，修改时建议以0.1为步长调整

## 📁 添加新内容

### 创建新页面

1. 复制 `index.html` 并改名为你想要的页面名称（例如 `blog.html`）
2. 修改 `<title>` 标签内容
3. 替换 `<section>` 区域的内容为新页面内容
4. 在所有页面的导航菜单中添加链接：
   - 打开每个HTML文件
   - 找到 `<div class="menu">` 区域
   - 添加 `<a href="新页面名称.html">页面标题</a>`

### 添加新CSS样式

1. 打开 `css/style.css`
2. 在文件末尾添加新的CSS规则
3. 例如，添加一个新的类：
   ```css
   .new-class {
       color: var(--primary-color);
       font-weight: bold;
       margin-top: 20px;
   }
   ```
4. 在HTML中使用这个类：`<div class="new-class">内容</div>`

## ❓ 常见问题

### Q: 如何将网站放到互联网上让别人看到？
A: 你需要购买域名和服务器空间，或使用免费平台如GitHub Pages、Netlify等。具体方法可以搜索"如何发布静态网站"。

### Q: 修改后看不到变化怎么办？
A: 尝试按 `Ctrl + F5` 刷新浏览器，或关闭浏览器重新打开。

### Q: 图片不显示怎么办？
A: 检查图片文件名和HTML中的引用是否一致，包括大小写和文件扩展名（.jpg, .png等）。

### Q: 可以添加动画效果吗？
A: 可以！查看 `style.css` 中的 `.fade-in` 类和 `@keyframes` 动画，你可以模仿这些代码创建新的动画效果。

## 📚 学习资源

如果你想进一步学习网页开发，可以查看这些资源：
- [W3Schools HTML教程](https://www.w3schools.com/html/)
- [W3Schools CSS教程](https://www.w3schools.com/css/)
- [MDN Web文档](https://developer.mozilla.org/zh-CN/docs/Web)

祝你使用愉快，打造属于你自己的精彩个人网站！