"use client"

import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Trophy,
  Star,
  Zap,
  Flame,
  Apple,
  Droplets,
  Crown,
  Lock,
  CheckCircle2,
  Gift,
  TrendingUp,
} from "lucide-react"

const stats = {
  totalPoints: 2450,
  level: 8,
  levelProgress: 65,
  achievementsUnlocked: 12,
  totalAchievements: 28,
  currentStreak: 15,
}

const achievements = [
  {
    category: "饮食习惯",
    items: [
      {
        name: "早餐达人",
        description: "连续7天坚持吃早餐",
        icon: "sunrise",
        unlocked: true,
        date: "2026-01-15",
        points: 100,
        rarity: "普通",
      },
      {
        name: "七日蛋白达人",
        description: "连续7天蛋白质摄入达标",
        icon: "protein",
        unlocked: true,
        date: "2026-01-28",
        points: 150,
        rarity: "稀有",
      },
      {
        name: "蔬果爱好者",
        description: "连续7天每天吃5份蔬果",
        icon: "veggie",
        unlocked: false,
        progress: 3,
        total: 7,
        points: 150,
        rarity: "稀有",
      },
      {
        name: "均衡大师",
        description: "连续30天营养评分达到80+",
        icon: "balance",
        unlocked: false,
        progress: 18,
        total: 30,
        points: 500,
        rarity: "史诗",
      },
    ],
  },
  {
    category: "记录坚持",
    items: [
      {
        name: "记录新手",
        description: "完成第一天饮食记录",
        icon: "record",
        unlocked: true,
        date: "2025-12-01",
        points: 50,
        rarity: "普通",
      },
      {
        name: "一周记录者",
        description: "连续7天完成饮食记录",
        icon: "week",
        unlocked: true,
        date: "2025-12-08",
        points: 100,
        rarity: "普通",
      },
      {
        name: "月度坚持者",
        description: "连续30天完成饮食记录",
        icon: "month",
        unlocked: true,
        date: "2026-01-01",
        points: 300,
        rarity: "稀有",
      },
      {
        name: "百日达人",
        description: "连续100天完成饮食记录",
        icon: "hundred",
        unlocked: false,
        progress: 58,
        total: 100,
        points: 1000,
        rarity: "传说",
      },
    ],
  },
  {
    category: "健康挑战",
    items: [
      {
        name: "控糖勇士",
        description: "完成7日控糖饮食挑战",
        icon: "sugar",
        unlocked: true,
        date: "2026-01-20",
        points: 200,
        rarity: "稀有",
      },
      {
        name: "饮水冠军",
        description: "连续14天每天喝够2L水",
        icon: "water",
        unlocked: true,
        date: "2026-02-01",
        points: 200,
        rarity: "稀有",
      },
      {
        name: "地中海挑战",
        description: "完成21日地中海饮食计划",
        icon: "mediterranean",
        unlocked: false,
        progress: 8,
        total: 21,
        points: 500,
        rarity: "史诗",
      },
      {
        name: "全能健康王",
        description: "解锁所有成就",
        icon: "king",
        unlocked: false,
        progress: 12,
        total: 28,
        points: 2000,
        rarity: "传说",
      },
    ],
  },
]

const activeChallenges = [
  {
    name: "七日蔬果打卡",
    description: "每天至少摄入5份蔬果",
    daysLeft: 4,
    progress: 3,
    total: 7,
    reward: 150,
  },
  {
    name: "低钠饮食周",
    description: "每日钠摄入控制在2000mg以内",
    daysLeft: 5,
    progress: 2,
    total: 7,
    reward: 200,
  },
]

function getRarityColor(rarity: string) {
  switch (rarity) {
    case "普通":
      return "text-muted-foreground border-border"
    case "稀有":
      return "text-chart-2 border-chart-2/30"
    case "史诗":
      return "text-chart-5 border-chart-5/30"
    case "传说":
      return "text-accent border-accent/30"
    default:
      return "text-muted-foreground border-border"
  }
}

function getAchievementIcon(unlocked: boolean) {
  return unlocked ? (
    <Trophy className="h-6 w-6 text-accent" />
  ) : (
    <Lock className="h-6 w-6 text-muted-foreground" />
  )
}

export default function AchievementsPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">成就系统</h1>
        <p className="text-muted-foreground mt-1">每一个好习惯都值得被记录和庆祝</p>
      </div>

      {/* 总览统计 */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-accent/10">
              <Star className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.totalPoints}</p>
              <p className="text-xs text-muted-foreground">总积分</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary/10">
              <Crown className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">Lv.{stats.level}</p>
              <p className="text-xs text-muted-foreground">当前等级</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-chart-2/10">
              <Trophy className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.achievementsUnlocked}/{stats.totalAchievements}</p>
              <p className="text-xs text-muted-foreground">已解锁成就</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-chart-4/10">
              <Flame className="h-6 w-6 text-chart-4" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stats.currentStreak}天</p>
              <p className="text-xs text-muted-foreground">连续打卡</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 等级进度 */}
      <Card className="mb-6">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">{stats.level}</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">等级进度</span>
                <span className="text-xs text-muted-foreground">距离 Lv.{stats.level + 1} 还需 350 积分</span>
              </div>
              <Progress value={stats.levelProgress} className="h-2.5" />
            </div>
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <span className="text-sm font-semibold text-muted-foreground">{stats.level + 1}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">全部成就</TabsTrigger>
              <TabsTrigger value="unlocked">已解锁</TabsTrigger>
              <TabsTrigger value="locked">未解锁</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {achievements.map((category) => (
                <div key={category.category}>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                    {category.category}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {category.items.map((item, idx) => (
                      <Card
                        key={idx}
                        className={`transition-colors ${
                          item.unlocked
                            ? "border-primary/20 bg-primary/[0.02]"
                            : "opacity-75"
                        }`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div
                              className={`p-2.5 rounded-xl shrink-0 ${
                                item.unlocked ? "bg-accent/10" : "bg-muted"
                              }`}
                            >
                              {getAchievementIcon(item.unlocked)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <p className="font-medium text-sm truncate">{item.name}</p>
                                <Badge
                                  variant="outline"
                                  className={`text-xs shrink-0 ${getRarityColor(item.rarity)}`}
                                >
                                  {item.rarity}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">{item.description}</p>
                              {item.unlocked ? (
                                <div className="flex items-center gap-2 mt-2">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                                  <span className="text-xs text-primary">{item.date} 解锁</span>
                                  <span className="text-xs text-muted-foreground ml-auto">+{item.points}分</span>
                                </div>
                              ) : (
                                <div className="mt-2">
                                  <div className="flex items-center justify-between text-xs mb-1">
                                    <span className="text-muted-foreground">
                                      {item.progress}/{item.total}
                                    </span>
                                    <span className="text-muted-foreground">+{item.points}分</span>
                                  </div>
                                  <Progress
                                    value={((item.progress || 0) / (item.total || 1)) * 100}
                                    className="h-1.5"
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="unlocked" className="space-y-3">
              {achievements.flatMap((c) => c.items).filter((i) => i.unlocked).map((item, idx) => (
                <Card key={idx} className="border-primary/20 bg-primary/[0.02]">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent/10 shrink-0">
                      <Trophy className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-primary">+{item.points}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="locked" className="space-y-3">
              {achievements.flatMap((c) => c.items).filter((i) => !i.unlocked).map((item, idx) => (
                <Card key={idx} className="opacity-75">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-muted shrink-0">
                        <Lock className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                        <div className="mt-2">
                          <Progress
                            value={((item.progress || 0) / (item.total || 1)) * 100}
                            className="h-1.5"
                          />
                          <p className="text-xs text-muted-foreground mt-1">
                            {item.progress}/{item.total} - 奖励 {item.points} 积分
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* 侧栏 - 进行中挑战 */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="h-4 w-4 text-accent" />
                进行中的挑战
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeChallenges.map((challenge, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">{challenge.name}</p>
                      <Badge variant="secondary" className="text-xs">
                        剩余{challenge.daysLeft}天
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{challenge.description}</p>
                    <Progress
                      value={(challenge.progress / challenge.total) * 100}
                      className="h-2 mb-2"
                    />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{challenge.progress}/{challenge.total} 天</span>
                      <span className="flex items-center gap-1">
                        <Gift className="h-3 w-3" />
                        +{challenge.reward}分
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                成就统计
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { label: "普通", unlocked: 5, total: 10, color: "bg-muted-foreground" },
                  { label: "稀有", unlocked: 5, total: 10, color: "bg-chart-2" },
                  { label: "史诗", unlocked: 2, total: 5, color: "bg-chart-5" },
                  { label: "传说", unlocked: 0, total: 3, color: "bg-accent" },
                ].map((tier) => (
                  <div key={tier.label} className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${tier.color}`} />
                    <span className="text-sm flex-1">{tier.label}</span>
                    <span className="text-sm text-muted-foreground">
                      {tier.unlocked}/{tier.total}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
