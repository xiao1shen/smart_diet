"use client"

import { useState, useEffect, useCallback } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Plus, Search, Coffee, Sun, Moon, Apple,
  ChevronLeft, ChevronRight, X, Trash2, Loader2
} from "lucide-react"

// --- 基础食物库 ---
const COMMON_FOODS = [
  { id: 'f1', name: "鸡蛋", calories: 70, unit: "1个", protein: 6, carbs: 1, fat: 5 },
  { id: 'f2', name: "燕麦", calories: 150, unit: "40g", protein: 5, carbs: 27, fat: 3 },
  { id: 'f3', name: "鸡胸肉", calories: 165, unit: "100g", protein: 31, carbs: 0, fat: 4 },
  { id: 'f4', name: "全麦面包", calories: 80, unit: "1片", protein: 4, carbs: 15, fat: 1 },
  { id: 'f5', name: "牛奶", calories: 120, unit: "250ml", protein: 8, carbs: 12, fat: 8 },
  { id: 'f6', name: "香蕉", calories: 90, unit: "1根", protein: 1, carbs: 23, fat: 0 },
  { id: 'f7', name: "黑咖啡", calories: 2, unit: "1杯", protein: 0, carbs: 0, fat: 0 },
];

const mealTypes = [
  { key: "breakfast", label: "早餐", icon: Coffee },
  { key: "lunch", label: "午餐", icon: Sun },
  { key: "dinner", label: "晚餐", icon: Moon },
  { key: "snack", label: "加餐", icon: Apple },
]

export default function RecordsPage() {
  const [dateOffset, setDateOffset] = useState(0)
  // 1. 初始状态必须包含完整的 totals 对象
  const [dailyData, setDailyData] = useState<any>({
    totals: { calories: 0, protein: 0, carbs: 0, fat: 0 },
    meals: []
  })
  const [showAddModal, setShowAddModal] = useState(false)
  const [currentMealType, setCurrentMealType] = useState("早餐")
  const [searchQuery, setSearchQuery] = useState("")
  const [foodList, setFoodList] = useState<any[]>(COMMON_FOODS)
  const [isLoading, setIsLoading] = useState(false)

  // 安全格式化数字的函数
  const safeFixed = (val: any) => {
    const num = parseFloat(val);
    return isNaN(num) ? "0" : num.toFixed(0);
  }

  const getSelectedDate = useCallback(() => {
    const d = new Date()
    d.setDate(d.getDate() + dateOffset)
    return d
  }, [dateOffset])

  const getISODate = useCallback(() => {
    const d = getSelectedDate()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }, [getSelectedDate])

  const getWeekDays = () => {
    const days = []
    const weekLabels = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]
    for (let i = -3; i <= 3; i++) {
      const d = new Date()
      d.setDate(d.getDate() + dateOffset + i)
      days.push({ label: weekLabels[d.getDay()], dateNum: d.getDate(), offset: dateOffset + i, isToday: new Date().toDateString() === d.toDateString() })
    }
    return days
  }

  const fetchDailyRecords = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`http://localhost:8000/api/records/day?user_id=1&log_date=${getISODate()}`)
      if (!res.ok) throw new Error("API返回错误")
      const data = await res.json()
      // 强制校验数据结构
      setDailyData({
        totals: data?.totals || { calories: 0, protein: 0, carbs: 0, fat: 0 },
        meals: Array.isArray(data?.meals) ? data.meals : []
      })
    } catch (err) {
      console.error("Fetch Error:", err)
    } finally {
      setIsLoading(false)
    }
  }, [getISODate])

  const handleAddMeal = async (food: any) => {
    console.log("Adding food:", food.name);

    // 强制数据类型转换
    const payload = {
      user_id: 1,
      meal_type: currentMealType,
      meal_time: new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' }),
      log_date: getISODate(),
      items: [{
        food_name: String(food.name || "未知"),
        amount: String(food.unit || "1份"),
        calories: Number(food.calories || 0),
        protein: Number(food.protein || 0),
        carbs: Number(food.carbs || 0),
        fat: Number(food.fat || 0)
      }]
    };

    try {
      const res = await fetch("http://localhost:8000/api/records/meal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setShowAddModal(false);
        setSearchQuery("");
        await fetchDailyRecords();
      } else {
        alert("添加失败，请检查后端响应");
      }
    } catch (err) {
      alert("网络错误：无法连接到后端服务器");
    }
  }

  const handleDeleteItem = async (itemId: any) => {
    if (!confirm("确定删除吗?")) return
    try {
      const res = await fetch(`http://localhost:8000/api/records/item/${itemId}`, { method: "DELETE" })
      if (res.ok) await fetchDailyRecords()
    } catch (err) { console.error(err) }
  }

  useEffect(() => { fetchDailyRecords() }, [fetchDailyRecords])

  useEffect(() => {
    const filtered = COMMON_FOODS.filter(f => f.name.includes(searchQuery))
    setFoodList(filtered)
  }, [searchQuery])

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{getSelectedDate().getMonth() + 1}月饮食记录</h1>
        <p className="text-muted-foreground text-sm">{getISODate()}</p>
      </div>

      {/* 日期导航 */}
      <Card className="mb-6 shadow-sm border-none bg-card/50">
        <CardContent className="py-4 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => setDateOffset(p => p - 1)}><ChevronLeft className="h-5 w-5" /></Button>
          <div className="flex gap-2 flex-1 justify-around overflow-hidden">
            {getWeekDays().map((day, idx) => (
              <button key={idx} onClick={() => setDateOffset(day.offset)} className={`flex flex-col items-center min-w-[45px] py-2 rounded-xl transition-all ${day.offset === dateOffset ? "bg-primary text-primary-foreground scale-105" : "text-muted-foreground hover:bg-muted"}`}>
                <span className="text-[10px] mb-1">{day.isToday ? "今" : day.label}</span>
                <span className="text-sm font-bold">{day.dateNum}</span>
              </button>
            ))}
          </div>
          <Button variant="ghost" size="icon" onClick={() => setDateOffset(p => p + 1)}><ChevronRight className="h-5 w-5" /></Button>
        </CardContent>
      </Card>

      {/* 统计看板 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {['calories', 'protein', 'carbs', 'fat'].map(key => {
          const labels:any = {calories:'热量', protein:'蛋白质', carbs:'碳水', fat:'脂肪'};
          const val = dailyData?.totals?.[key] ?? 0;
          return (
            <Card key={key} className="border-none bg-secondary/30">
              <CardContent className="p-3 text-center">
                <p className="text-[10px] text-muted-foreground">{labels[key]}</p>
                <p className="text-lg font-bold">{safeFixed(val)}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 餐次列表 */}
      <div className="relative space-y-4">
        {isLoading && <div className="absolute inset-0 bg-background/20 backdrop-blur-[1px] z-10 flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}
        {mealTypes.map((type) => {
          const matchedMeals = dailyData?.meals?.filter((m: any) => m.meal_type === type.label) || [];
          const allItems = matchedMeals.flatMap((m: any) => m.items || []);
          const totalCal = allItems.reduce((s:number, i:any) => s + (Number(i?.calories || 0)), 0);

          return (
            <Card key={type.key} className="overflow-hidden">
              <CardHeader className="py-3 flex flex-row items-center justify-between bg-muted/20">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">{type.label}</span>
                  <span className="text-[10px] text-muted-foreground">{safeFixed(totalCal)} kcal</span>
                </div>
                <Button variant="ghost" size="sm" className="h-8 text-primary font-medium" onClick={() => { setCurrentMealType(type.label); setShowAddModal(true); }}>
                  <Plus className="h-4 w-4 mr-1" />添加
                </Button>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-4 min-h-[50px]">
                {allItems.length > 0 ? (
                  <div className="space-y-4">
                    {allItems.map((item: any, idx: number) => (
                      <div key={item.id || idx} className="flex justify-between items-center group">
                        <div className="flex items-center gap-3">
                          <div className="w-1 h-8 bg-primary/20 rounded-full" />
                          <div>
                            <p className="text-sm font-medium">{item.food_name}</p>
                            <p className="text-[10px] text-muted-foreground">{item.amount} · {item.calories} kcal</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleDeleteItem(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-[10px] text-center text-muted-foreground py-2 italic font-light">还没有记录呢</p>}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 搜索弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-md shadow-2xl border-none">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-3">
              <CardTitle className="text-base font-bold">添加{currentMealType}</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => { setShowAddModal(false); setSearchQuery(""); }}><X className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent className="pt-4 px-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input autoFocus placeholder="快速搜索食物..." className="pl-9 h-10" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
              </div>
              <div className="max-h-[350px] overflow-y-auto space-y-2 pr-1">
                {foodList.map(food => (
                  <div key={food.id} className="flex justify-between items-center p-3 border rounded-xl hover:bg-primary/5 transition-all">
                    <div>
                      <p className="text-sm font-bold">{food.name}</p>
                      <p className="text-[10px] text-muted-foreground">{food.calories} kcal / {food.unit}</p>
                    </div>
                    <Button size="sm" onClick={() => handleAddMeal(food)}>添加</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AppShell>
  )
}