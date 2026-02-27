"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Coffee, Sun, Moon, Apple } from "lucide-react"

const meals = [
  {
    type: "早餐",
    icon: Coffee,
    time: "07:30",
    calories: 420,
    items: ["全麦面包 2片", "煎蛋 1个", "牛奶 250ml"],
    recorded: true,
  },
  {
    type: "午餐",
    icon: Sun,
    time: "12:15",
    calories: 680,
    items: ["米饭 150g", "清蒸鱼 100g", "炒青菜"],
    recorded: true,
  },
  {
    type: "晚餐",
    icon: Moon,
    time: "18:30",
    calories: 350,
    items: ["鸡胸肉沙拉", "杂粮粥"],
    recorded: true,
  },
  {
    type: "加餐",
    icon: Apple,
    time: "",
    calories: 0,
    items: [],
    recorded: false,
  },
]

export function TodayMeals() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">今日饮食记录</CardTitle>
        <Button variant="ghost" size="sm" className="text-primary gap-1">
          <Plus className="h-4 w-4" />
          添加记录
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {meals.map((meal) => (
            <div
              key={meal.type}
              className={`p-4 rounded-xl border transition-colors ${
                meal.recorded
                  ? "bg-card border-border hover:border-primary/30"
                  : "bg-muted/50 border-dashed border-border hover:border-primary/30 cursor-pointer"
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className={`p-2 rounded-lg ${
                    meal.recorded ? "bg-primary/10" : "bg-muted"
                  }`}
                >
                  <meal.icon
                    className={`h-4 w-4 ${
                      meal.recorded ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                </div>
                <div>
                  <p className="font-medium text-sm">{meal.type}</p>
                  {meal.time && (
                    <p className="text-xs text-muted-foreground">{meal.time}</p>
                  )}
                </div>
              </div>

              {meal.recorded ? (
                <>
                  <ul className="space-y-1 mb-3">
                    {meal.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-muted-foreground truncate"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="text-sm font-medium text-primary">
                    {meal.calories} kcal
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-4 text-center">
                  <Plus className="h-6 w-6 text-muted-foreground mb-1" />
                  <p className="text-xs text-muted-foreground">点击添加</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
