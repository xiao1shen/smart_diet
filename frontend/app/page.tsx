"use client"

import { AppShell } from "@/components/app-shell"
import { NutritionOverview } from "@/components/nutrition-overview"
import { TodayMeals } from "@/components/today-meals"
import { AIAssistant } from "@/components/ai-assistant"
import { RecipeRecommendations } from "@/components/recipe-recommendations"
import { HealthMetrics } from "@/components/health-metrics"
import { WeeklyReport } from "@/components/weekly-report"

export default function Dashboard() {
  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-foreground text-balance">
          早上好，小明
        </h1>
        <p className="text-muted-foreground mt-1">
          今天是开始健康生活的好日子
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2 lg:col-span-2">
          <NutritionOverview />
        </div>
        <div className="md:col-span-2 lg:col-span-1 lg:row-span-2">
          <AIAssistant />
        </div>
        <div className="md:col-span-2 lg:col-span-2">
          <TodayMeals />
        </div>
        <div className="md:col-span-2 lg:col-span-2">
          <RecipeRecommendations />
        </div>
        <div className="md:col-span-1 lg:col-span-1">
          <HealthMetrics />
        </div>
        <div className="md:col-span-2 lg:col-span-3">
          <WeeklyReport />
        </div>
      </div>
    </AppShell>
  )
}
