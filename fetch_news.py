#!/usr/bin/env python3
"""
AI 心理健康新闻抓取脚本

功能：
1. 使用 NewsAPI 或模拟数据获取 'AI Mental Health' 相关新闻
2. 调用 Groq API（免费的 Llama 3）进行中文摘要和从业者启示生成
3. 将结果保存为 data/news.json

环境变量：
- NEWS_API_KEY: NewsAPI 密钥（可选）
- GROQ_API_KEY: Groq API 密钥（免费获取）
"""

import os
import json
import sys
from datetime import datetime
from pathlib import Path
from typing import List, Dict, Any
import re

import requests
from dotenv import load_dotenv

# 加载 .env 文件
load_dotenv()

# ==================== 配置 ====================

# 创建数据目录
DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)
OUTPUT_FILE = DATA_DIR / "news.json"

# API 密钥
NEWS_API_KEY = os.getenv("NEWS_API_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# 新闻查询参数
SEARCH_QUERY = "AI mental health OR artificial intelligence psychology"
SEARCH_LANGUAGE = "en"
PAGE_SIZE = 10  # 获取新闻数量

# ==================== NewsAPI 客户端 ====================

class NewsAPIClient:
    """使用 NewsAPI 获取新闻"""

    BASE_URL = "https://newsapi.org/v2"

    def __init__(self, api_key: str):
        self.api_key = api_key
        self.session = requests.Session()

    def fetch_everything(self, query: str, page_size: int = 10) -> List[Dict[str, Any]]:
        """获取所有相关新闻"""
        url = f"{self.BASE_URL}/everything"
        params = {
            "q": query,
            "language": SEARCH_LANGUAGE,
            "sortBy": "publishedAt",
            "pageSize": page_size,
            "apiKey": self.api_key,
        }

        try:
            response = self.session.get(url, params=params, timeout=30)
            response.raise_for_status()
            data = response.json()

            if data.get("status") != "ok":
                print(f"NewsAPI 错误: {data.get('message', '未知错误')}")
                return []

            articles = []
            for article in data.get("articles", []):
                # 过滤掉没有内容的文章
                if not article.get("description") and not article.get("content"):
                    continue

                articles.append({
                    "title": article.get("title", "")[:200],
                    "url": article.get("url", ""),
                    "source": article.get("source", {}).get("name", "Unknown"),
                    "publishedAt": article.get("publishedAt", ""),
                    "description": article.get("description", ""),
                    "content": article.get("content", ""),
                })

            return articles

        except requests.exceptions.RequestException as e:
            print(f"请求 NewsAPI 失败: {e}")
            return []


# ==================== 模拟新闻源（无 API 密钥时使用） ====================

def get_mock_news() -> List[Dict[str, Any]]:
    """返回模拟新闻数据（用于测试或无 API 密钥时）"""
    return [
        {
            "title": "AI in Mental Health: New Chatbot Shows Promise in Treating Anxiety",
            "url": "https://example.com/ai-chatbot-anxiety",
            "source": "Science Daily",
            "publishedAt": datetime.now().strftime("%Y-%m-%d"),
            "description": "A new study demonstrates that AI-powered chatbots based on cognitive behavioral therapy can significantly reduce anxiety symptoms in young adults.",
            "content": "Researchers at Stanford University conducted a randomized controlled trial with 500 participants using an AI chatbot delivering CBT-based interventions. Results showed a 40% reduction in GAD-7 scores after 8 weeks.",
        },
        {
            "title": "WHO Releases Guidelines on AI Use in Mental Healthcare",
            "url": "https://example.com/who-ai-guidelines",
            "source": "WHO",
            "publishedAt": datetime.now().strftime("%Y-%m-%d"),
            "description": "World Health Organization publishes first-ever ethical guidelines for artificial intelligence applications in mental health services.",
            "content": "The guidelines emphasize patient privacy, algorithmic transparency, and the importance of human oversight. WHO recommends that AI tools should supplement, not replace, human mental health professionals.",
        },
        {
            "title": "Machine Learning Model Predicts Depression Risk from Social Media Posts",
            "url": "https://example.com/ml-depression-prediction",
            "source": "Nature Digital Medicine",
            "publishedAt": datetime.now().strftime("%Y-%m-%d"),
            "description": "Researchers develop an ML algorithm that can identify early signs of depression with 85% accuracy by analyzing language patterns in social media posts.",
            "content": "The model analyzed over 2 million posts from 10,000 users. Key markers included increased use of first-person pronouns, absolutist words, and negative emotion language. Researchers emphasize ethical concerns around privacy.",
        },
        {
            "title": "FDA Approves First AI-Powered Mental Health Diagnostic Tool",
            "url": "https://example.com/fda-ai-approval",
            "source": "FDA Press Release",
            "publishedAt": datetime.now().strftime("%Y-%m-%d"),
            "description": "The U.S. Food and Drug Administration grants market authorization to an AI software that helps clinicians diagnose mental health conditions.",
            "content": "The breakthrough AI system analyzes speech patterns, facial expressions, and linguistic markers to assist in diagnosing depression, anxiety, and PTSD. The FDA cleared it as a Class II medical device with required clinician supervision.",
        },
        {
            "title": "Study Finds AI Therapy Apps as Effective as Human Therapists for Mild Depression",
            "url": "https://example.com/ai-vs-human-therapy",
            "source": "JAMA Psychiatry",
            "publishedAt": datetime.now().strftime("%Y-%m-%d"),
            "description": "A comprehensive meta-analysis comparing AI-delivered cognitive behavioral therapy with traditional human therapy shows comparable outcomes for mild to moderate depression.",
            "content": "The study analyzed 45 randomized trials with over 12,000 participants. AI-CBT showed non-inferior outcomes to human therapy for mild depression, with significantly lower cost and wait times. Researchers note limitations for severe cases.",
        },
    ]


# ==================== Groq API 集成（免费）====================

class GroqSummarizer:
    """使用 Groq API（免费的 Llama 3）生成中文摘要和从业者启示"""

    BASE_URL = "https://api.groq.com/openai/v1"

    def __init__(self, api_key: str):
        self.api_key = api_key
        self.session = requests.Session()
        # 使用最新的 Llama 3 模型
        self.model = "llama-3.3-70b-versatile"

    def process_article(self, article: Dict[str, Any]) -> Dict[str, Any]:
        """处理单篇文章，生成中文摘要和启示"""

        # 构建提示词
        prompt = f"""请分析以下关于 AI 心理健康的新闻文章，并提供：

1. **中文摘要**（100-150字）：简明扼要地概括文章核心内容
2. **从业者启示**（80-120字）：从心理健康从业者的角度，分析这对行业的意义、影响或建议

**文章标题**：{article['title']}
**来源**：{article['source']}
**发布时间**：{article['publishedAt']}
**描述**：{article.get('description', '无')}
**内容**：{article.get('content', '无')}

请严格以 JSON 格式返回，不要包含其他文字：
{{
  "summary": "中文摘要",
  "insights": "从业者启示"
}}"""

        try:
            response = self.session.post(
                f"{self.BASE_URL}/chat/completions",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": self.model,
                    "messages": [
                        {"role": "system", "content": "你是一个专业的心理健康领域分析师，擅长总结新闻并提炼从业启示。请始终以 JSON 格式返回结果。"},
                        {"role": "user", "content": prompt}
                    ],
                    "temperature": 0.7,
                    "max_tokens": 1000,
                    "response_format": {"type": "json_object"}
                },
                timeout=60,
            )
            response.raise_for_status()
            result = response.json()

            # 提取响应内容
            content = result["choices"][0]["message"]["content"]

            # 解析 JSON
            parsed = json.loads(content)
            summary = parsed.get("summary", "")
            insights = parsed.get("insights", "")

            return {
                **article,
                "summary": summary,
                "insights": insights,
            }

        except json.JSONDecodeError as e:
            print(f"JSON 解析失败: {e}")
            return {
                **article,
                "summary": article.get("description", "摘要生成失败"),
                "insights": "启示生成失败，请人工审核",
            }
        except Exception as e:
            print(f"Groq API 调用失败: {e}")
            return {
                **article,
                "summary": article.get("description", "摘要生成失败"),
                "insights": "启示生成失败，请人工审核",
            }

    def process_batch(self, articles: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """批量处理文章"""
        results = []
        total = len(articles)

        for i, article in enumerate(articles, 1):
            print(f"[{i}/{total}] 处理: {article['title'][:50]}...")
            result = self.process_article(article)
            results.append(result)

        return results


# ==================== 主函数 ====================

def main():
    print("=" * 60)
    print("AI 心理健康新闻抓取工具 (使用 Groq 免费 API)")
    print("=" * 60)

    # 1. 获取新闻
    print("\n[1/3] 获取新闻...")

    if NEWS_API_KEY:
        print(f"使用 NewsAPI 搜索: {SEARCH_QUERY}")
        news_client = NewsAPIClient(NEWS_API_KEY)
        articles = news_client.fetch_everything(SEARCH_QUERY, PAGE_SIZE)
    else:
        print("未设置 NEWS_API_KEY，使用模拟数据")
        articles = get_mock_news()

    if not articles:
        print("未获取到任何新闻！")
        sys.exit(1)

    print(f"获取到 {len(articles)} 条新闻")

    # 2. 使用 Groq 生成摘要和启示
    print("\n[2/3] 使用 Groq 生成摘要和启示...")

    if not GROQ_API_KEY:
        print("警告: 未设置 GROQ_API_KEY")
        print("将直接保存原始新闻数据（无中文摘要和启示）")
        print("\n获取免费 Groq API Key: https://console.groq.com/")

        # 格式化为前端需要的格式
        processed_articles = []
        for article in articles:
            processed_articles.append({
                "id": len(processed_articles) + 1,
                "title": article["title"],
                "summary": article.get("description", ""),
                "url": article["url"],
                "source": article["source"],
                "publishedAt": article["publishedAt"][:10] if article["publishedAt"] else "",
                "insights": "请设置 GROQ_API_KEY 以自动生成从业者启示",
            })
    else:
        summarizer = GroqSummarizer(GROQ_API_KEY)
        processed = summarizer.process_batch(articles)

        # 格式化为前端需要的格式
        processed_articles = []
        for i, article in enumerate(processed, 1):
            processed_articles.append({
                "id": i,
                "title": article["title"],
                "summary": article["summary"],
                "url": article["url"],
                "source": article["source"],
                "publishedAt": article["publishedAt"][:10] if article["publishedAt"] else "",
                "insights": article["insights"],
            })

    # 3. 保存结果
    print("\n[3/3] 保存结果...")

    output_data = {
        "lastUpdate": datetime.now().isoformat(),
        "count": len(processed_articles),
        "news": processed_articles,
    }

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)

    print(f"已保存到: {OUTPUT_FILE}")
    print(f"共处理 {len(processed_articles)} 条新闻")


if __name__ == "__main__":
    main()
