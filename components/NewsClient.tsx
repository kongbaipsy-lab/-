"use client";

import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

// 默认示例数据
const defaultNewsData = [
  {
    id: 1,
    title: "WHO 发布 AI 在心理健康领域的应用指南",
    summary: "世界卫生组织发布首份关于人工智能在心理健康服务中应用的伦理指南，强调了隐私保护、算法公平性和人工监督的重要性。",
    url: "https://example.com/who-ai-mental-health",
    source: "WHO 官网",
    publishedAt: "2024-01-15",
    insights: "从业者应关注 AI 辅助诊断的合规性要求，建立完善的人工审核机制，确保服务质量与伦理标准。",
  },
  {
    id: 2,
    title: "研究显示 AI 聊天机器人可有效缓解轻度焦虑症状",
    summary: "《自然·心理健康》发表的一项大规模临床试验表明，基于认知行为疗法（CBT）的 AI 聊天机器人在 8 周干预中显著降低了轻度至中度焦虑患者的 GAD-7 评分。",
    url: "https://example.com/ai-chatbot-anxiety",
    source: "Nature Mental Health",
    publishedAt: "2024-01-12",
    insights: "AI 聊天机器人可作为传统心理治疗的补充工具，尤其适合等待治疗期间的过渡性干预，但需明确其适用范围与局限性。",
  },
  {
    id: 3,
    title: "OpenAI 推出心理健康专业版 GPT",
    summary: "OpenAI 发布专为心理健康从业者设计的 GPT 模型，经过专业文献训练，具备更好的临床判断能力和危机识别功能。",
    url: "https://example.com/openai-mental-gpt",
    source: "OpenAI Blog",
    publishedAt: "2024-01-10",
    insights: "专业 AI 工具可以辅助治疗师进行案例记录、治疗方案制定，但不应替代临床判断，建议建立完善的使用协议。",
  },
  {
    id: 4,
    title: "欧盟拟立法规范 AI 心理健康应用",
    summary: "欧盟委员会提议新的 AI 法规，将心理健康诊断和治疗类 AI 应用列为\\\"高风险\\\"类别，要求严格的临床试验和透明度标准。",
    url: "https://example.com/eu-ai-regulation",
    source: "欧盟委员会",
    publishedAt: "2024-01-08",
    insights: "从业者需提前布局合规准备，关注监管动态，选择符合国际标准的 AI 工具和服务。",
  },
  {
    id: 5,
    title: "Meta 推出 AI 驱动的抑郁症筛查工具",
    summary: "Meta 发布基于自然语言处理的抑郁症倾向筛查工具，可分析社交媒体帖文中的语言模式，提前预警可能的抑郁风险。",
    url: "https://example.com/meta-depression-screening",
    source: "TechCrunch",
    publishedAt: "2024-01-05",
    insights: "此类工具有助于早期发现和干预，但需谨慎处理隐私问题，避免标签化，筛查结果应由专业人士确认。",
  },
  {
    id: 6,
    title: "斯坦福研究：AI 在精神分裂症早期诊断中准确率达 89%",
    summary: "斯坦福大学医学院开发的多模态 AI 模型通过分析语音、面部表情和语言模式，能够在症状明显前识别出高风险人群。",
    url: "https://example.com/stanford-schizophrenia-ai",
    source: "Stanford Medicine",
    publishedAt: "2024-01-03",
    insights: "早期诊断工具可显著改善预后，但需警惕假阳性带来的过度诊断风险，建议作为辅助手段而非独立诊断依据。",
  },
];

interface NewsData {
  id: number;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  insights: string;
}

interface NewsApiResponse {
  lastUpdate: string;
  count: number;
  news: NewsData[];
}

export default function NewsClient() {
  const [newsData, setNewsData] = useState<NewsData[]>(defaultNewsData);
  const [lastUpdate, setLastUpdate] = useState<string>("");
  const [count, setCount] = useState<number>(defaultNewsData.length);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [usingDefault, setUsingDefault] = useState<boolean>(false);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/news", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: NewsApiResponse = await response.json();

      if (data.news && data.news.length > 0) {
        setNewsData(data.news);
        setLastUpdate(data.lastUpdate);
        setCount(data.count);
        setUsingDefault(false);
      } else {
        setNewsData(defaultNewsData);
        setLastUpdate(new Date().toISOString());
        setCount(defaultNewsData.length);
        setUsingDefault(true);
      }
    } catch (err) {
      console.error("Failed to fetch news:", err);
      setError(err instanceof Error ? err.message : "加载数据失败");
      // 使用默认数据作为后备
      setNewsData(defaultNewsData);
      setLastUpdate(new Date().toISOString());
      setCount(defaultNewsData.length);
      setUsingDefault(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const formattedLastUpdate = lastUpdate
    ? new Date(lastUpdate).toLocaleString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 更新时间和刷新按钮 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-800/50 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>最后更新: {formattedLastUpdate || "加载中..."}</span>
        </div>

        <button
          onClick={fetchNews}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
        >
          <svg
            className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          {loading ? "加载中..." : "刷新数据"}
        </button>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="mb-8 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-r">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-semibold text-red-800 dark:text-red-300">数据加载失败</p>
              <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* 默认数据提示 */}
      {usingDefault && !loading && (
        <div className="mb-8 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-semibold text-amber-800 dark:text-amber-300">使用示例数据</p>
              <p className="text-sm text-amber-700 dark:text-amber-400">
                未能从 data/news.json 加载数据，正在显示内置示例数据。请运行 <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">python fetch_news.py</code> 生成数据文件。
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 加载状态 */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">正在加载新闻数据...</p>
        </div>
      )}

      {/* Stats Bar */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">新闻总数</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">本周新增</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.min(count, 6)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">研究领域</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">5+</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Grid */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((news) => (
            <NewsCard
              key={news.id}
              title={news.title}
              summary={news.summary}
              url={news.url}
              source={news.source}
              publishedAt={news.publishedAt}
              insights={news.insights}
            />
          ))}
        </div>
      )}

      {/* 空状态 */}
      {!loading && newsData.length === 0 && (
        <div className="text-center py-20">
          <svg className="w-20 h-20 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400 text-lg">暂无新闻数据</p>
        </div>
      )}
    </main>
  );
}
