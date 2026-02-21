import { unstable_noStore as noStore } from "next/cache";
import NewsClient from "@/components/NewsClient";

export const dynamic = "force-dynamic";

export default function Home() {
  noStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI 心理健康新闻 Dashboard
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                追踪人工智能在心理健康领域的最新动态与研究成果
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <NewsClient />

      {/* Footer */}
      <footer className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>AI 心理健康新闻 Dashboard - 数据来源仅供参考，具体信息请查看原文链接</p>
        </div>
      </footer>
    </div>
  );
}
