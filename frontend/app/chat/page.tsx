"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Bot,
  Send,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RotateCcw,
  Lightbulb,
  Apple,
  Flame,
  Heart,
} from "lucide-react"

const suggestedTopics = [
  { icon: Flame, label: "减脂饮食怎么吃？", color: "text-chart-4" },
  { icon: Apple, label: "哪些水果含糖量低？", color: "text-primary" },
  { icon: Heart, label: "高血压饮食注意事项", color: "text-destructive" },
  { icon: Lightbulb, label: "如何提高蛋白质摄入？", color: "text-accent" },
]

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    content:
      "你好！我是你的 AI 饮食顾问。我可以帮你解答任何关于食物、营养和健康饮食的问题。\n\n你可以问我：\n- 某种食物的营养价值\n- 针对特定目标的饮食建议\n- 食物搭配和烹饪建议\n- 营养学知识科普\n\n有什么我可以帮你的吗？",
  },
  {
    id: 2,
    role: "user",
    content: "我想减脂，晚餐应该怎么吃比较好？",
  },
  {
    id: 3,
    role: "assistant",
    content:
      "减脂期的晚餐有几个关键原则：\n\n**1. 控制碳水摄入**\n晚餐可以减少精制碳水（白米、面条），改用粗粮或直接以蔬菜替代。\n\n**2. 保证蛋白质**\n鸡胸肉、鱼虾、豆腐都是很好的选择，建议摄入约 20-30g 蛋白质。\n\n**3. 多吃蔬菜**\n蔬菜热量低、膳食纤维丰富，帮助增加饱腹感。推荐西兰花、菠菜、番茄。\n\n**4. 控制烹饪油量**\n尽量选择蒸、煮、烤的方式，少油少盐。\n\n**推荐晚餐组合：**\n- 鸡胸肉 100g + 蒸西兰花 + 半碗杂粮饭（约 420 kcal）\n- 清蒸鱼 150g + 凉拌黄瓜 + 小米粥（约 380 kcal）\n\n根据你的数据，建议晚餐热量控制在 350-450 kcal。还有什么想了解的吗？",
  },
]

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = {
      id: messages.length + 1,
      role: "user" as const,
      content: input,
    }
    setMessages([...messages, userMsg])
    setInput("")

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          role: "assistant",
          content:
            "这是一个很好的问题！让我根据你的健康档案和饮食目标来给你详细分析一下...\n\n根据你目前的减脂目标和身体数据，我的建议是保持每日蛋白质摄入在体重的 1.5-2 倍（即 100-136g），同时将碳水控制在总热量的 40% 以下。具体的食谱我可以帮你规划，需要吗？",
        },
      ])
    }, 1000)
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto flex flex-col" style={{ height: "calc(100vh - 140px)" }}>
        {/* 标题区 */}
        <div className="mb-4 flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-primary/10">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">AI 饮食问答</h1>
            <p className="text-sm text-muted-foreground">随时咨询关于食物与营养的任何问题</p>
          </div>
        </div>

        {/* 对话区域 */}
        <div className="flex-1 overflow-y-auto space-y-6 mb-4 pr-2">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[80%] ${message.role === "user" ? "order-1" : ""}`}>
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground">AI 助手</span>
                  </div>
                )}
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted text-foreground rounded-bl-md"
                  }`}
                >
                  {message.content.split("\n").map((line, lineIdx) => (
                    <span key={lineIdx}>
                      {line.startsWith("**") && line.endsWith("**") ? (
                        <strong>{line.replace(/\*\*/g, "")}</strong>
                      ) : (
                        line
                      )}
                      {lineIdx < message.content.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
                {message.role === "assistant" && (
                  <div className="flex items-center gap-1 mt-2 ml-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <ThumbsUp className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <ThumbsDown className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <RotateCcw className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 推荐话题 */}
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestedTopics.map((topic, idx) => (
            <button
              key={idx}
              onClick={() => setInput(topic.label)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              <topic.icon className={`h-3.5 w-3.5 ${topic.color}`} />
              {topic.label}
            </button>
          ))}
        </div>

        {/* 输入框 */}
        <Card>
          <CardContent className="p-3">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="输入你的问题，例如：鸡蛋一天吃几个合适？"
                className="flex-1 border-0 bg-transparent focus-visible:ring-0 shadow-none"
              />
              <Button size="icon" onClick={handleSend} disabled={!input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-center mt-2">
          AI 回答仅供参考，如有健康问题请咨询专业医生
        </p>
      </div>
    </AppShell>
  )
}
