"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Award,
} from "lucide-react"

export function WeeklyReport() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              本周饮食报告
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-0.5">
              1月22日 - 1月28日
            </p>
          </div>
          <Button variant="outline" size="sm">
            查看完整报告
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-3">
          {/* 总体评分 */}
          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-primary/5 border border-primary/10">
            <div className="relative mb-2">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  className="text-muted"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={`${85 * 2.26} 226`}
                  className="text-primary"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">85</span>
              </div>
            </div>
            <p className="font-medium text-foreground">健康评分</p>
            <div className="flex items-center gap-1 text-xs text-primary mt-1">
              <TrendingUp className="h-3 w-3" />
              较上周 +5 分
            </div>
          </div>

          {/* 亮点 */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              本周亮点
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <Badge variant="secondary" className="shrink-0 mt-0.5">
                  达成
                </Badge>
                <span className="text-muted-foreground">
                  连续7天蛋白质摄入达标
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Badge variant="secondary" className="shrink-0 mt-0.5">
                  达成
                </Badge>
                <span className="text-muted-foreground">
                  平均热量控制在目标范围内
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Badge variant="secondary" className="shrink-0 mt-0.5">
                  进步
                </Badge>
                <span className="text-muted-foreground">
                  饮水量提升20%
                </span>
              </li>
            </ul>
          </div>

          {/* 改进建议 */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-1">
              <AlertCircle className="h-4 w-4 text-accent" />
              改进建议
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm">
                <Badge variant="outline" className="shrink-0 mt-0.5 text-accent border-accent/30">
                  注意
                </Badge>
                <span className="text-muted-foreground">
                  周末蔬菜摄入量偏低
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Badge variant="outline" className="shrink-0 mt-0.5 text-accent border-accent/30">
                  建议
                </Badge>
                <span className="text-muted-foreground">
                  减少加工食品的频率
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Badge variant="outline" className="shrink-0 mt-0.5 text-accent border-accent/30">
                  提醒
                </Badge>
                <span className="text-muted-foreground">
                  晚餐时间可以再提前一些
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 成就提示 */}
        <div className="mt-6 p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
          <div className="p-2 rounded-full bg-accent/20">
            <Award className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">
              恭喜获得新成就！
            </p>
            <p className="text-xs text-muted-foreground">
              「七日蛋白达人」- 连续7天蛋白质摄入达标
            </p>
          </div>
          <Button variant="outline" size="sm">
            查看成就
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
