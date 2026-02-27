"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Flame, Wheat, Drumstick, Droplets } from "lucide-react"

const nutritionData = [
  {
    name: "热量",
    current: 1450,
    target: 2000,
    unit: "kcal",
    icon: Flame,
    color: "bg-chart-4",
    progressColor: "bg-chart-4",
  },
  {
    name: "碳水化合物",
    current: 180,
    target: 250,
    unit: "g",
    icon: Wheat,
    color: "bg-chart-3",
    progressColor: "bg-chart-3",
  },
  {
    name: "蛋白质",
    current: 65,
    target: 80,
    unit: "g",
    icon: Drumstick,
    color: "bg-chart-1",
    progressColor: "bg-chart-1",
  },
  {
    name: "脂肪",
    current: 45,
    target: 65,
    unit: "g",
    icon: Droplets,
    color: "bg-chart-5",
    progressColor: "bg-chart-5",
  },
]

export function NutritionOverview() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">今日营养摄入</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 sm:grid-cols-2">
          {nutritionData.map((item) => {
            const percentage = Math.round((item.current / item.target) * 100)
            return (
              <div key={item.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`p-2 rounded-lg ${item.color}/15`}
                    >
                      <item.icon className={`h-4 w-4 text-${item.color.replace('bg-', '')}`} style={{ color: `var(--${item.color.replace('bg-', '')})` }} />
                    </div>
                    <span className="font-medium text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {percentage}%
                  </span>
                </div>
                <div className="space-y-1.5">
                  <Progress
                    value={percentage}
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>
                      {item.current} {item.unit}
                    </span>
                    <span>
                      目标 {item.target} {item.unit}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* 营养建议 */}
        <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
          <p className="text-sm text-foreground">
            <span className="font-medium text-primary">AI 建议：</span>
            今日蛋白质摄入良好，建议晚餐增加一份蔬菜沙拉补充膳食纤维。
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
