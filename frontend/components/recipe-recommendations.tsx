"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Flame, ChevronRight, Sparkles } from "lucide-react"

const recipes = [
  {
    name: "地中海风味鸡胸沙拉",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    calories: 380,
    time: 20,
    tags: ["高蛋白", "低碳水"],
    reason: "符合你的减脂目标",
  },
  {
    name: "番茄鸡蛋荞麦面",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    calories: 450,
    time: 15,
    tags: ["快手菜", "均衡营养"],
    reason: "冰箱里有番茄和鸡蛋",
  },
  {
    name: "清蒸鲈鱼配时蔬",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    calories: 320,
    time: 25,
    tags: ["低脂", "高蛋白"],
    reason: "增加优质蛋白摄入",
  },
]

export function RecipeRecommendations() {
  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            智能食谱推荐
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-0.5">
            根据你的目标和食材为你精选
          </p>
        </div>
        <Button variant="ghost" size="sm" className="text-primary">
          查看更多
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe, idx) => (
            <div
              key={idx}
              className="group cursor-pointer rounded-xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={recipe.image || "/placeholder.svg"}
                  alt={recipe.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <h3 className="font-medium text-white text-sm truncate">
                    {recipe.name}
                  </h3>
                </div>
              </div>
              <div className="p-3">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                  <span className="flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5" />
                    {recipe.calories} kcal
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {recipe.time} 分钟
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {recipe.tags.map((tag, tagIdx) => (
                    <Badge
                      key={tagIdx}
                      variant="secondary"
                      className="text-xs px-2 py-0"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-primary flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {recipe.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
