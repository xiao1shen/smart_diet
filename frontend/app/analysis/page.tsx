"use client"

import { useState, useEffect, useCallback } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, Tooltip
} from "recharts"
import {
  Plus, X, Activity, BarChart3, Loader2
} from "lucide-react"

const COLORS = ["#60a5fa", "#4ade80", "#fbbf24"];

export default function AnalysisPage() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // 身体指标状态
  const [weight, setWeight] = useState("");
  const [bp, setBp] = useState("");

  const fetchAnalysisData = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:8000/api/analysis/data?user_id=1");
      if (!response.ok) throw new Error("获取分析数据失败");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalysisData();
  }, [fetchAnalysisData]);

  const handleSubmitMetrics = async () => {
    if (!weight) {
      alert("请输入体重数据");
      return;
    }

    const weightVal = parseFloat(weight);
    const bpVal = bp ? parseInt(bp) : 120;

    try {
      const today = new Date().toISOString().split('T')[0];
      const url = `http://localhost:8000/api/records/analysis/body-metrics?user_id=1&log_date=${today}&weight=${weightVal}&systolic_bp=${bpVal}`;

      const res = await fetch(url, { method: 'PATCH' });

      if (res.ok) {
        setShowModal(false);
        setWeight("");
        setBp("");
        setTimeout(() => fetchAnalysisData(), 300);
      } else {
        const errData = await res.json();
        alert(`提交失败: ${errData.detail || "格式错误"}`);
      }
    } catch (error) {
      console.error("Submit Error:", error);
      alert("连接服务器失败");
    }
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex h-[60vh] flex-col items-center justify-center text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
          <p className="text-muted-foreground">正在同步深度分析数据...</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {/* 头部标题区域 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">深度分析</h1>
          <p className="text-muted-foreground mt-1">数据实时汇总自你的饮食与身体记录</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="rounded-full px-6 shadow-lg gap-2">
          <Plus className="h-4 w-4" /> 更新身体指标
        </Button>
      </div>

      <Tabs defaultValue="nutrition" className="space-y-8">
        <TabsList className="bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="nutrition" className="rounded-lg px-8">营养分析</TabsTrigger>
          <TabsTrigger value="body" className="rounded-lg px-8">身体指标</TabsTrigger>
        </TabsList>

        {/* 营养分析标签页 */}
        <TabsContent value="nutrition" className="space-y-6">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">

            {/* 左侧：热量趋势 */}
            <Card className="border-none shadow-sm bg-card/50 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" /> 近7日热量趋势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data?.weeklyCalories || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                      <XAxis
                        dataKey="date"
                        fontSize={12}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) => value.split('-').slice(1).join('/')}
                      />
                      <YAxis fontSize={12} axisLine={false} tickLine={false} />
                      <Tooltip
                         cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                         contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="value" fill="#4ade80" radius={[4, 4, 0, 0]} barSize={32} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* 右侧：宏量营养素 */}
            <Card className="border-none shadow-sm bg-card/50 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base">今日宏量营养素 (g)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8 h-[300px]">
                  {/* 饼图部分 */}
                  <div className="h-full w-full max-w-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data?.nutrientDistribution || []}
                          innerRadius={65}
                          outerRadius={85}
                          paddingAngle={8}
                          dataKey="value"
                          stroke="none"
                        >
                          {(data?.nutrientDistribution || []).map((_: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* 列表数据部分 */}
                  <div className="flex flex-col gap-5 shrink-0">
                    {(data?.nutrientDistribution || []).map((item: any, idx: number) => (
                      <div key={item.name} className="flex items-center gap-4">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{item.name}</p>
                          <p className="text-2xl font-bold leading-none mt-1">
                            {item.value}
                            <span className="text-xs font-normal ml-1 text-muted-foreground">g</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </TabsContent>

        {/* 身体指标标签页 */}
        <TabsContent value="body" className="space-y-6">
          <Card className="border-none shadow-sm bg-card/50">
            <CardHeader><CardTitle className="text-base">身体指标记录趋势</CardTitle></CardHeader>
            <CardContent>
              {data?.weightTrend?.length > 0 ? (
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.weightTrend} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                      <XAxis dataKey="date" fontSize={12} axisLine={false} />
                      <YAxis domain={['dataMin - 1', 'dataMax + 1']} fontSize={12} axisLine={false} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="weight"
                        stroke="#60a5fa"
                        strokeWidth={4}
                        dot={{ r: 6, fill: "#60a5fa", strokeWidth: 2, stroke: "#fff" }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
                  <Activity className="h-12 w-12 mb-4 opacity-10" />
                  <p>暂无趋势数据，请通过上方按钮记录今日体重</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 弹窗部分 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-background p-6 rounded-2xl shadow-2xl w-full max-w-sm border border-border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">记录今日身体状态</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowModal(false)} className="rounded-full">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="weight">当前体重 (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="例如: 68.5"
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bp">收缩压 (mmHg)</Label>
                <Input
                  id="bp"
                  type="number"
                  value={bp}
                  onChange={(e) => setBp(e.target.value)}
                  placeholder="例如: 120"
                  className="rounded-xl"
                />
              </div>
              <Button onClick={handleSubmitMetrics} className="w-full rounded-xl py-6 text-lg font-medium shadow-lg transition-transform active:scale-[0.98]">
                保存并同步
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}