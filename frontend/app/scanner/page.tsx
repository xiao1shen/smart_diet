"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  ScanLine,
  Camera,
  AlertTriangle,
  CheckCircle2,
  Info,
  Search,
  ShieldAlert,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react"

const sampleResult = {
  productName: "某品牌酸奶",
  ingredients: [
    {
      name: "生牛乳",
      explanation: "新鲜牛奶，优质蛋白和钙的来源",
      level: "safe",
    },
    {
      name: "白砂糖",
      explanation: "添加糖，提供甜味但增加热量",
      level: "caution",
    },
    {
      name: "乳酸菌",
      explanation: "有益菌群，有助于肠道健康",
      level: "safe",
    },
    {
      name: "果胶",
      explanation: "天然增稠剂，来源于水果，安全无害",
      level: "safe",
    },
    {
      name: "羧甲基纤维素钠",
      explanation: "食品级增稠剂，国标允许使用，正常摄入安全",
      level: "info",
    },
    {
      name: "阿斯巴甜",
      explanation: "人工甜味剂，可减少糖摄入但存在争议",
      level: "caution",
    },
  ],
  nutrition: {
    energy: "380kJ",
    protein: "3.2g",
    fat: "3.5g",
    carbs: "12.8g",
    sodium: "55mg",
    sugar: "10.5g",
  },
  healthWarnings: [
    { type: "warning", message: "含糖量较高（10.5g/100ml），不建议减脂期频繁饮用" },
    { type: "info", message: "含有人工甜味剂阿斯巴甜，敏感体质者需注意" },
  ],
  personalNote: "根据你的减脂目标，建议选择无糖或低糖版本的酸奶，每日饮用量控制在200ml以内。",
  score: 72,
}

const recentScans = [
  { name: "全麦面包", score: 88, time: "昨天" },
  { name: "即食燕麦片", score: 75, time: "2天前" },
  { name: "低脂牛奶", score: 92, time: "3天前" },
  { name: "饼干", score: 45, time: "上周" },
]

export default function ScannerPage() {
  const [hasResult, setHasResult] = useState(true)
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null)

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">配料解读</h1>
        <p className="text-muted-foreground mt-1">扫描配料表，AI 帮你看懂每一种成分</p>
      </div>

      {/* 扫描入口 */}
      <Card className="mb-6 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <ScanLine className="h-5 w-5 text-primary" />
                扫描配料表
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                拍摄或上传包装食品的配料表，AI将用通俗语言解读每一种成分
              </p>
              <div className="flex gap-2">
                <Button className="gap-2">
                  <Camera className="h-4 w-4" />
                  拍照扫描
                </Button>
                <Button variant="outline">上传图片</Button>
              </div>
            </div>
            <div className="w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="或搜索食品名称..." className="pl-9 sm:w-64" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {hasResult && (
            <>
              {/* 产品总览 */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{sampleResult.productName}</CardTitle>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">健康评分</span>
                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        sampleResult.score >= 80
                          ? "bg-primary/10 text-primary"
                          : sampleResult.score >= 60
                          ? "bg-accent/10 text-accent-foreground"
                          : "bg-destructive/10 text-destructive"
                      }`}>
                        {sampleResult.score}/100
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* 营养成分表 */}
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
                    {Object.entries(sampleResult.nutrition).map(([key, value]) => {
                      const labels: Record<string, string> = {
                        energy: "能量",
                        protein: "蛋白质",
                        fat: "脂肪",
                        carbs: "碳水",
                        sodium: "钠",
                        sugar: "糖",
                      }
                      return (
                        <div key={key} className="text-center p-3 rounded-xl bg-muted/50">
                          <p className="text-xs text-muted-foreground mb-1">{labels[key]}</p>
                          <p className="text-sm font-semibold">{value}</p>
                        </div>
                      )
                    })}
                  </div>

                  {/* 配料解读 */}
                  <h4 className="font-medium text-foreground mb-3">配料详解</h4>
                  <div className="space-y-2">
                    {sampleResult.ingredients.map((ingredient, idx) => (
                      <div
                        key={idx}
                        className="border border-border rounded-xl overflow-hidden"
                      >
                        <button
                          className="w-full flex items-center justify-between p-3 hover:bg-muted/30 transition-colors text-left"
                          onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                        >
                          <div className="flex items-center gap-3">
                            {ingredient.level === "safe" && (
                              <ShieldCheck className="h-4 w-4 text-primary" />
                            )}
                            {ingredient.level === "caution" && (
                              <ShieldAlert className="h-4 w-4 text-accent" />
                            )}
                            {ingredient.level === "info" && (
                              <Info className="h-4 w-4 text-chart-2" />
                            )}
                            <span className="text-sm font-medium">{ingredient.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={`text-xs ${
                                ingredient.level === "safe"
                                  ? "text-primary border-primary/30"
                                  : ingredient.level === "caution"
                                  ? "text-accent border-accent/30"
                                  : "text-chart-2 border-chart-2/30"
                              }`}
                            >
                              {ingredient.level === "safe"
                                ? "安全"
                                : ingredient.level === "caution"
                                ? "注意"
                                : "了解"}
                            </Badge>
                            {expandedIdx === idx ? (
                              <ChevronUp className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        </button>
                        {expandedIdx === idx && (
                          <div className="px-3 pb-3 pt-0">
                            <p className="text-sm text-muted-foreground pl-7">
                              {ingredient.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* 风险提示 */}
                  {sampleResult.healthWarnings.length > 0 && (
                    <div className="mt-6 space-y-2">
                      <h4 className="font-medium text-foreground mb-2">健康提示</h4>
                      {sampleResult.healthWarnings.map((warning, idx) => (
                        <div
                          key={idx}
                          className={`flex items-start gap-3 p-3 rounded-xl ${
                            warning.type === "warning"
                              ? "bg-accent/10 border border-accent/20"
                              : "bg-chart-2/10 border border-chart-2/20"
                          }`}
                        >
                          {warning.type === "warning" ? (
                            <AlertTriangle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                          ) : (
                            <Info className="h-4 w-4 text-chart-2 shrink-0 mt-0.5" />
                          )}
                          <p className="text-sm text-foreground">{warning.message}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 个性化建议 */}
                  <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <p className="text-sm">
                      <span className="font-medium text-primary flex items-center gap-1 mb-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        个性化建议
                      </span>
                      <span className="text-foreground">{sampleResult.personalNote}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        {/* 侧栏 - 扫描历史 */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">最近扫描</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentScans.map((scan, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl border border-border hover:border-primary/20 cursor-pointer transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium">{scan.name}</p>
                      <p className="text-xs text-muted-foreground">{scan.time}</p>
                    </div>
                    <div className={`text-sm font-semibold ${
                      scan.score >= 80
                        ? "text-primary"
                        : scan.score >= 60
                        ? "text-accent-foreground"
                        : "text-destructive"
                    }`}>
                      {scan.score}分
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                扫描小贴士
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>- 确保配料表文字清晰可见</li>
                <li>- 尽量拍摄完整的配料表</li>
                <li>- 光线充足效果更佳</li>
                <li>- 避免反光和阴影遮挡</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
