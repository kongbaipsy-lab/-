import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { existsSync } from "fs";
import { join } from "path";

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

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const dataPath = join(process.cwd(), "data", "news.json");

    // 检查文件是否存在
    if (!existsSync(dataPath)) {
      // 返回默认数据
      return NextResponse.json({
        lastUpdate: new Date().toISOString(),
        count: defaultNewsData.length,
        news: defaultNewsData,
      });
    }

    // 读取文件
    const fileContent = await readFile(dataPath, "utf-8");
    const data = JSON.parse(fileContent);

    // 验证数据结构
    if (!data.news || !Array.isArray(data.news)) {
      throw new Error("Invalid data format: missing or invalid 'news' array");
    }

    return NextResponse.json({
      lastUpdate: data.lastUpdate || new Date().toISOString(),
      count: data.count || data.news.length,
      news: data.news,
    });
  } catch (error) {
    console.error("Error reading news data:", error);

    // 发生错误时返回默认数据
    return NextResponse.json(
      {
        lastUpdate: new Date().toISOString(),
        count: defaultNewsData.length,
        news: defaultNewsData,
      },
      { status: 200 } // 即使出错也返回 200，使用默认数据
    );
  }
}
