"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingDown, TrendingUp, Minus, Activity, Scale, Heart } from "lucide-react"

const metrics = [
  {
    name: "体重",
    value: "68.5",
    unit: "kg",
    change: -0.3,
    trend: "down",
    icon: Scale,
  },
  {
    name: "血压",
    value: "118/76",
    unit: "mmHg",
    change: 0,
    trend: "stable",
    icon: Heart,
  },
  {
    name: "血糖",
    value: "5.2",
    unit: "mmol/L",
    change: -0.1,
    trend: "down",
    icon: Activity,
  },
]

export function HealthMetrics() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">健康指标</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <metric.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{metric.name}</p>
                  <p className="font-semibold text-foreground">
                    {metric.value}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      {metric.unit}
                    </span>
                  </p>
                </div>
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  metric.trend === "down"
                    ? "text-primary"
                    : metric.trend === "up"
                    ? "text-destructive"
                    : "text-muted-foreground"
                }`}
              >
                {metric.trend === "down" && <TrendingDown className="h-3.5 w-3.5" />}
                {metric.trend === "up" && <TrendingUp className="h-3.5 w-3.5" />}
                {metric.trend === "stable" && <Minus className="h-3.5 w-3.5" />}
                {metric.change !== 0 && (
                  <span>
                    {metric.change > 0 ? "+" : ""}
                    {metric.change}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          上次更新: 今天 08:30
        </p>
      </CardContent>
    </Card>
  )
}
