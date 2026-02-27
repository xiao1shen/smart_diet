"use client"

import { useState, useEffect, useCallback } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sparkles, RefreshCw, CalendarDays, ChevronRight, Package, AlertTriangle, Loader2
} from "lucide-react"

export default function PlanningPage() {
  const [weeklyPlan, setWeeklyPlan] = useState<any[]>([])
  const [inventory, setInventory] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)

  // 获取数据函数
  const fetchData = useCallback(async () => {
    try {
      const [planRes, invRes] = await Promise.all([
        fetch("http://localhost:8000/api/planning/weekly/1"),
        fetch("http://localhost:8000/api/planning/inventory/1")
      ]);
      setWeeklyPlan(await planRes.json());
      setInventory(await invRes.json());
    } catch (e) {
      console.error("加载失败", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // 调用 AI 生成接口
  const handleRefreshPlan = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("http://localhost:8000/api/planning/generate/1", {
        method: "POST",
      });
      if (res.ok) {
        await fetchData(); // 生成后刷新列表
      }
    } catch (error) {
      alert("生成失败，请检查后端连接");
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex h-[60vh] flex-col items-center justify-center gap-4 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p>正在同步您的规划方案...</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">智能规划</h1>
          <p className="text-muted-foreground mt-1">基于 AI 与您的实时库存定制</p>
        </div>
      </div>

      <Tabs defaultValue="weekly" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="weekly" className="px-8">周计划</TabsTrigger>
          <TabsTrigger value="pantry" className="px-8">食材管理</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CalendarDays className="h-5 w-5 text-primary" /> 本周膳食方案
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRefreshPlan}
                  disabled={isGenerating}
                  className="rounded-full border-primary/20 text-primary hover:bg-primary/5"
                >
                  {isGenerating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <RefreshCw className="h-4 w-4 mr-2" />}
                  重新生成计划
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {weeklyPlan.map((item) => {
                const totalCal = item.meals.breakfast.cal + item.meals.lunch.cal + item.meals.dinner.cal;
                return (
                  <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-all group">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex flex-col items-center justify-center shrink-0">
                      <span className="text-xs text-primary/70">Feb</span>
                      <span className="text-lg font-bold text-primary leading-none">{item.day_of_week.replace('周','')}</span>
                    </div>
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <MealSlot type="早" name={item.meals.breakfast.name} />
                      <MealSlot type="午" name={item.meals.lunch.name} />
                      <MealSlot type="晚" name={item.meals.dinner.name} />
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-bold text-primary">{totalCal} kcal</p>
                      <p className="text-[10px] text-muted-foreground">预估热量</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pantry" className="space-y-6">
          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader><CardTitle className="text-lg">库存状态</CardTitle></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {inventory.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 rounded-xl border bg-background/50">
                  <div className="flex items-center gap-3">
                    {item.status === 'urgent' ? <AlertTriangle className="text-destructive h-5 w-5" /> : <Package className="text-muted-foreground h-5 w-5" />}
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.expiration_date} 到期</p>
                    </div>
                  </div>
                  <Badge variant={item.status === 'urgent' ? 'destructive' : 'secondary'} className="rounded-md">
                    {item.status === 'urgent' ? '紧急' : '正常'}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

function MealSlot({ type, name }: { type: string, name: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] w-5 h-5 flex items-center justify-center rounded bg-muted text-muted-foreground shrink-0">{type}</span>
      <span className="text-sm font-medium truncate">{name}</span>
    </div>
  );
}


