# AI 心理健康新闻 Dashboard

一个使用 Next.js + Tailwind CSS 构建的响应式单页 Dashboard，用于展示 AI 心理健康领域的新闻动态。

## 功能特性

- 响应式设计，支持桌面端和移动端
- 深色模式支持
- 新闻卡片展示，包含：
  - 标题和来源
  - 中文摘要
  - 原文链接
  - 从业者启示
- 实时数据更新
- Python 脚本自动抓取和生成内容

## 项目结构

```
ai-mental-health-dashboard/
├── app/
│   ├── globals.css       # 全局样式
│   ├── layout.tsx        # 根布局
│   └── page.tsx          # 主页面
├── components/
│   └── NewsCard.tsx      # 新闻卡片组件
├── data/
│   └── news.json         # 新闻数据（由脚本生成）
├── fetch_news.py         # 新闻抓取脚本
├── requirements.txt      # Python 依赖
├── .env.example          # 环境变量示例
└── package.json          # Node.js 依赖
```

## 快速开始

### 1. 安装依赖

```bash
# 安装前端依赖
npm install

# 安装 Python 依赖（可选，用于运行抓取脚本）
pip install -r requirements.txt
```

### 2. 配置环境变量（可选）

```bash
cp .env.example .env
```

编辑 `.env` 文件，添加你的 API 密钥：

```env
# NewsAPI 密钥（可选，不设置则使用模拟数据）
NEWS_API_KEY=your_news_api_key_here

# Groq API 密钥（免费，用于生成中文摘要和启示）
GROQ_API_KEY=your_groq_api_key_here
```

#### 获取免费 Groq API Key

1. 访问 https://console.groq.com/
2. 注册账号（免费，无需信用卡）
3. 创建 API Key
4. 复制到 `.env` 文件

Groq 提供免费的 Llama 3、Mixtral 等强大模型，速度极快！

### 3. 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看页面。

### 4. 抓取新闻数据（可选）

```bash
python fetch_news.py
```

这将：
1. 使用 NewsAPI 获取最新 AI 心理健康新闻（或使用模拟数据）
2. 调用 Groq API（免费的 Llama 3）生成中文摘要和从业者启示
3. 将结果保存到 `data/news.json`

## API 密钥获取

### Groq API（推荐，免费）
- 访问 [https://console.groq.com/](https://console.groq.com/)
- 注册免费账号（无需信用卡）
- 创建 API Key
- 使用 Llama 3、Mixtral 等强大模型

### NewsAPI（可选）
- 访问 [https://newsapi.org/](https://newsapi.org/)
- 注册免费账号（每天 100 次免费请求）
- 获取 API Key

## 构建

```bash
npm run build
```

## 部署

### 部署到 Vercel

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动检测 Next.js 并进行部署
4. 部署完成后，每当 `data/news.json` 更新时会自动重新部署

### GitHub Actions 自动抓取

项目包含 GitHub Actions 工作流，可以每天自动抓取新闻并更新部署。

#### 配置步骤

1. **在 GitHub 仓库中添加 Secrets**

   进入仓库的 Settings > Secrets and variables > Actions，添加以下 secrets：

   | Secret 名称 | 说明 | 必需 |
   |------------|------|------|
   | `NEWS_API_KEY` | NewsAPI 密钥 | 可选 |
   | `GROQ_API_KEY` | Groq API 密钥（免费）| 必需 |

2. **启用 GitHub Actions**

   - 将代码推送到 GitHub
   - 进入 Actions 标签页
   - 启用 "Fetch AI Mental Health News" 工作流

3. **工作流功能**

   - **定时运行**：每天北京时间 9:00 (UTC 1:00) 自动运行
   - **手动触发**：可在 Actions 页面手动运行工作流
   - **自动提交**：有新数据时会自动提交并推送到仓库
   - **触发部署**：Vercel 检测到 `data/news.json` 变化会自动重新部署

#### 工作流文件

工作流配置位于 `.github/workflows/fetch-news.yml`，你可以自定义：

```yaml
# 修改运行时间（cron 格式）
schedule:
  - cron: '0 1 * * *'  # 每天 UTC 1:00

# 修改获取的新闻数量
# 在 fetch_news.py 中修改 PAGE_SIZE 变量
```

#### 查看运行日志

1. 进入 GitHub 仓库的 Actions 页面
2. 点击 "Fetch AI Mental Health News" 工作流
3. 查看最近的运行记录和详细日志

## 技术栈

- **Next.js 15** - React 框架
- **Tailwind CSS** - 样式框架
- **TypeScript** - 类型安全
- **Python** - 数据抓取和处理
- **Groq API** - 免费 AI 内容生成（Llama 3）

## License

MIT
