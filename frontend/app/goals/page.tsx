"use client"

import { useState, useEffect, useCallback } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import * as Icons from "lucide-react" // 导入所有图标用于动态映射
import {
  Target,
  Plus,
  TrendingUp,
  CheckCircle2,
  Calendar,
  ArrowRight,
  RefreshCcw,
  AlertCircle
} from "lucide-react"

// 动态图标组件
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function GoalsPage() {
  const [data, setData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 获取数据
  const fetchGoals = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      // 注意：确保后端已运行，且 user_id 对应数据库中的数据
      const response = await fetch("http://localhost:8000/api/goals/?user_id=1")
      if (!response.ok) throw new Error("获取数据失败，请检查后端 API")
      const result = await response.json()
      setData(result)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchGoals()
  }, [fetchGoals])

  // 加载状态 UI
  if (isLoading) {
    return (
      <AppShell>
        <div className="space-y-6">
          <Skeleton className="h-12 w-48" />
          <div className="grid gap-6 lg:grid-cols-2">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </AppShell>
    )
  }

  // 错误状态 UI
  if (error) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <AlertCircle className="h-12 w-12 text-destructive mb-4" />
          <h2 className="text-xl font-semibold">出错了</h2>
          <p className="text-muted-foreground mt-2">{error}</p>
          <Button onClick={fetchGoals} variant="outline" className="mt-4">
            <RefreshCcw className="mr-2 h-4 w-4" /> 重试
          </Button>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">目标追踪</h1>
          <p className="text-muted-foreground mt-1">设定目标，记录每一步成长</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          新建目标
        </Button>
      </div>

      {/* 主目标卡片 (从后端 mainGoals 渲染) */}
      <div className="grid gap-6 lg:grid-cols-2 mb-6">
        {data?.mainGoals?.map((goal: any) => (
          <Card key={goal.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-primary/10">
                    <DynamicIcon name={goal.icon_name} className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{goal.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-0.5">{goal.description}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="shrink-0">
                  {goal.daysLeft !== null ? `剩余${goal.daysLeft}天` : goal.deadline}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    当前 <span className="font-semibold text-foreground">{goal.current}{goal.unit}</span>
                  </span>
                  <span className="text-muted-foreground">
                    目标 <span className="font-semibold text-primary">{goal.target}{goal.unit}</span>
                  </span>
                </div>
                <Progress value={goal.progress} className="h-3" />
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-muted-foreground">起点 {goal.start}{goal.unit}</span>
                  <span className="text-xs font-medium text-primary">{goal.progress}%</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground mb-2">里程碑</p>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {goal.milestones?.map((m: any, idx: number) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs shrink-0 ${
                        m.done ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {m.done && <CheckCircle2 className="h-3 w-3" />}
                      {m.label}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-6">
        {/* 每日目标 (从后端 dailyGoals 渲染) */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                今日目标
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                {data?.dailyGoals?.map((goal: any) => {
                  const pct = Math.round((goal.current / goal.target) * 100)
                  return (
                    <div key={goal.title} className="p-4 rounded-xl border border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <DynamicIcon name={goal.icon_name} className={`h-4 w-4 ${goal.color}`} />
                        <span className="text-sm font-medium">{goal.title}</span>
                      </div>
                      <div className="relative h-20 w-20 mx-auto mb-3">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3" className="text-muted" />
                          <circle
                            cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3"
                            strokeDasharray={`${pct > 100 ? 97.4 : pct * 0.974} 97.4`}
                            strokeLinecap="round"
                            className="text-primary"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-semibold">{pct}%</span>
                        </div>
                      </div>
                      <div className="text-center text-xs text-muted-foreground">
                        {goal.current} / {goal.target} {goal.unit}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 本周打卡 (从后端 weeklyStreak 渲染) */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              本周打卡
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {data?.weeklyStreak?.map((d: any, idx: number) => (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <span className="text-xs text-muted-foreground">{d.day}</span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      d.done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {d.done ? <CheckCircle2 className="h-4 w-4" /> : <span className="text-xs">{d.date_num}</span>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 历史记录 - 可保留静态或根据需要动态 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            进度回顾
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground italic">暂无更多历史回顾数据...</p>
        </CardContent>
      </Card>
    </AppShell>
  )
}