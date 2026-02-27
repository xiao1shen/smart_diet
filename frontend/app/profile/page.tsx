"use client"

import { useState, useEffect, useCallback } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  User, Edit3, Scale, Ruler, Heart,
  ShieldCheck, Target, Activity, Plus, X,
  TrendingDown, AlertTriangle, Save, Loader2, RefreshCcw
} from "lucide-react"

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 弹窗状态
  const [showEditModal, setShowEditModal] = useState(false);
  const [editAllergies, setEditAllergies] = useState<any[]>([]);
  const [newAllergyName, setNewAllergyName] = useState("");

  // 获取数据
  // 修改 fetchData 函数
const fetchData = useCallback(async () => {
  setIsLoading(true);
  try {
    const userId = 1;
    const [pRes, hRes] = await Promise.all([
      fetch(`http://localhost:8000/api/profile/${userId}`),
      fetch(`http://localhost:8000/api/analysis/data?user_id=${userId}`)
    ]);

    if (!pRes.ok || !hRes.ok) throw new Error("服务器响应错误");

    const pData = await pRes.json();
    const hData = await hRes.json();

    setProfile(pData);
    setHistory(hData.weight_trend || []);
  } catch (err) {
    console.error("Fetch error:", err);
    // 这里可以设置一个错误状态，显示“无法连接后端”
  } finally {
    setIsLoading(false);
  }
}, []);

  // 处理档案更新
  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    const formData = new FormData(e.currentTarget);

    const payload = {
      name: formData.get("name"),
      age: parseInt(formData.get("age") as string) || 0,
      gender: formData.get("gender"),
      height: parseFloat(formData.get("height") as string) || 0,
      weight: parseFloat(formData.get("weight") as string) || 0,
      target_weight: parseFloat(formData.get("target_weight") as string) || 0,
      goal: formData.get("goal"),
      allergies: editAllergies,
      dietary_preferences: profile?.dietary_preferences || []
    };

  try {
      const res = await fetch(`http://localhost:8000/api/profile/1`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setShowEditModal(false);
        await fetchData();
      } else {
        alert("服务器保存失败");
      }
    } catch (error) {
      alert("网络错误，更新失败");
    } finally {
      setIsSaving(false);
    }
  };

  // 核心防御性判断：如果正在加载或没有 profile 数据
  if (isLoading || !profile) {
    return (
      <AppShell>
        <div className="flex h-[60vh] flex-col items-center justify-center text-muted-foreground">
          {isLoading ? (
            <>
              <Loader2 className="mb-4 h-10 w-10 animate-spin text-primary" />
              <p className="animate-pulse">同步健康档案中...</p>
            </>
          ) : (
            <>
              <AlertTriangle className="mb-4 h-10 w-10 text-destructive" />
              <p className="text-lg font-medium text-foreground">数据连接失败</p>
              <p className="text-sm mb-6">{error}</p>
              <Button onClick={() => fetchData()} variant="outline" className="gap-2">
                <RefreshCcw className="h-4 w-4" /> 重新尝试连接
              </Button>
            </>
          )}
        </div>
      </AppShell>
    );
  }

  // 此时 profile 确定不为 null
  const heightInMeters = (profile.height || 170) / 100;
  const bmi = (profile.weight / (heightInMeters * heightInMeters)).toFixed(1);
  const bmiStatus = parseFloat(bmi) < 18.5 ? "偏瘦" : parseFloat(bmi) < 24 ? "正常" : "偏重";

  return (
    <AppShell>
        {/* 此处保持你原本的 Return 内容即可，代码逻辑已在上方修复 */}
        {/* ... 原本的 JSX 内容 ... */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
            <h1 className="text-3xl font-bold tracking-tight">健康档案</h1>
            <p className="text-muted-foreground mt-1">管理个性化体征数据与 AI 饮食偏好</p>
            </div>
            <Button onClick={() => setShowEditModal(true)} variant="outline" className="gap-2 rounded-full border-primary/20 text-primary hover:bg-primary/5">
            <Edit3 className="h-4 w-4" /> 编辑档案
            </Button>
        </div>

        <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="bg-muted/50 p-1 rounded-xl">
                <TabsTrigger value="basic" className="px-6 rounded-lg">基本信息</TabsTrigger>
                <TabsTrigger value="health" className="px-6 rounded-lg">健康评估</TabsTrigger>
                <TabsTrigger value="records" className="px-6 rounded-lg">体征历史</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-1 border-none shadow-sm bg-card/50">
                        <CardContent className="p-6 text-center">
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 ring-8 ring-primary/5">
                                <User className="h-10 w-10 text-primary" />
                            </div>
                            <h2 className="text-xl font-bold">{profile.name}</h2>
                            <p className="text-sm text-muted-foreground">{profile.age}岁 · {profile.gender} · {profile.goal}</p>

                            <div className="mt-8 space-y-4">
                                <MetricRow icon={Ruler} label="身高" value={`${profile.height} cm`} />
                                <MetricRow icon={Scale} label="体重" value={`${profile.weight} kg`} />
                                <MetricRow icon={Activity} label="当前 BMI" value={`${bmi} (${bmiStatus})`} />
                                <MetricRow icon={TrendingDown} label="目标体重" value={`${profile.target_weight} kg`} />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="lg:col-span-2 space-y-6">
                        <Card className="border-none shadow-sm bg-card/50">
                            <CardHeader className="pb-3"><CardTitle className="text-base flex items-center gap-2 text-orange-600"><AlertTriangle className="h-4 w-4" /> 过敏原禁忌</CardTitle></CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {profile.allergies?.length > 0 ? profile.allergies.map((a: any, idx: number) => (
                                    <Badge key={idx} variant="outline" className="border-orange-100 bg-orange-50 text-orange-700 px-3 py-1">
                                    {a.name} · {a.severity}
                                    </Badge>
                                )) : <p className="text-muted-foreground text-sm italic">未设置过敏原</p>}
                            </CardContent>
                        </Card>

                        <Card className="border-none shadow-sm bg-card/50">
                            <CardHeader><CardTitle className="text-base flex items-center gap-2 text-primary"><Heart className="h-4 w-4" /> 饮食偏好</CardTitle></CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {profile.dietary_preferences?.map((p: string) => (
                                    <Badge key={p} variant="secondary" className="px-4 py-1.5 bg-primary/5 text-primary border-none rounded-lg">{p}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </TabsContent>

            <TabsContent value="health">
                <Card className="border-primary/20 bg-primary/5">
                    <CardContent className="p-6">
                    <h3 className="font-bold flex items-center gap-2 mb-2 text-primary"><ShieldCheck className="h-5 w-5" /> AI 健康评估</h3>
                    <p className="text-sm leading-relaxed text-foreground/80">
                        根据你的 BMI ({bmi}) 指标，目前处于 <span className="font-bold">{bmiStatus}</span> 状态。
                        {bmiStatus === "偏重" ? " 建议适当增加有氧运动并控制碳水化合物摄入。" : " 请继续保持现有的营养平衡。"}
                        由于你对 <span className="text-orange-600 font-medium">{profile.allergies?.[0]?.name || "特定成分"}</span> 过敏，AI 在推荐食谱时已自动过滤相关食材。
                    </p>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="records">
                <Card className="border-none shadow-sm overflow-hidden bg-card/50">
                    <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/30 border-b">
                        <tr>
                            <th className="p-4 text-left">日期</th>
                            <th className="p-4 text-left">体重 (kg)</th>
                            <th className="p-4 text-left">状态</th>
                        </tr>
                        </thead>
                        <tbody>
                        {history.length > 0 ? history.map((h, i) => (
                            <tr key={i} className="border-b last:border-0 hover:bg-primary/5 transition-colors">
                            <td className="p-4 text-muted-foreground">{h.date}</td>
                            <td className="p-4 font-bold">{h.weight}</td>
                            <td className="p-4"><Badge variant="outline" className="text-[10px]">自动同步</Badge></td>
                            </tr>
                        )) : <tr><td colSpan={3} className="p-8 text-center text-muted-foreground">暂无历史体征数据</td></tr>}
                        </tbody>
                    </table>
                    </div>
                </Card>
            </TabsContent>
        </Tabs>

        {/* 编辑弹窗保持你原来的逻辑，建议包裹在 showEditModal 判断内 */}
        {showEditModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <Card className="w-full max-w-lg shadow-2xl animate-in zoom-in-95 border-none">
                    <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/20">
                    <CardTitle>完善个人档案</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setShowEditModal(false)}><X className="h-4 w-4" /></Button>
                    </CardHeader>
                    <form onSubmit={handleUpdateProfile}>
                        <CardContent className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>姓名</Label>
                                    <Input name="name" defaultValue={profile.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>性别</Label>
                                    <Select name="gender" defaultValue={profile.gender}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="男">男</SelectItem>
                                        <SelectItem value="女">女</SelectItem>
                                    </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>年龄</Label>
                                    <Input name="age" type="number" defaultValue={profile.age} />
                                </div>
                                <div className="space-y-2">
                                    <Label>健康目标</Label>
                                    <Input name="goal" defaultValue={profile.goal} />
                                </div>
                            </div>
                            <div className="p-4 bg-muted/30 rounded-xl grid grid-cols-3 gap-4">
                                <div className="space-y-1">
                                    <Label className="text-[10px] uppercase">身高(cm)</Label>
                                    <Input name="height" type="number" step="0.1" defaultValue={profile.height} className="h-8" />
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-[10px] uppercase">体重(kg)</Label>
                                    <Input name="weight" type="number" step="0.1" defaultValue={profile.weight} className="h-8" />
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-[10px] uppercase">目标(kg)</Label>
                                    <Input name="target_weight" type="number" step="0.1" defaultValue={profile.target_weight} className="h-8" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Label>过敏原管理</Label>
                                <div className="flex flex-wrap gap-2">
                                    {editAllergies.map((a, idx) => (
                                    <Badge key={idx} variant="secondary" className="pl-2 pr-1 py-1">
                                        {a.name}
                                        <X className="h-3 w-3 ml-2 cursor-pointer text-muted-foreground hover:text-destructive"
                                        onClick={() => setEditAllergies(editAllergies.filter((_, i) => i !== idx))} />
                                    </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Input placeholder="新增过敏原..." value={newAllergyName}
                                        onChange={(e) => setNewAllergyName(e.target.value)} className="h-9" />
                                    <Button type="button" size="sm" onClick={() => {
                                    if(newAllergyName) {
                                        setEditAllergies([...editAllergies, { name: newAllergyName, severity: "中度" }]);
                                        setNewAllergyName("");
                                    }
                                    }}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        </CardContent>

                        <div className="p-6 pt-0 flex gap-3">
                            <Button type="button" variant="ghost" className="flex-1" onClick={() => setShowEditModal(false)}>取消</Button>
                            <Button type="submit" disabled={isSaving} className="flex-1 gap-2">
                            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            同步至云端
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        )}
    </AppShell>
  );
}

function MetricRow({ icon: Icon, label, value }: any) {
  return (
    <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/30">
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-primary" />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <span className="font-bold">{value}</span>
    </div>
  );
}