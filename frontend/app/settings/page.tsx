"use client"

import { useState, useEffect, useCallback } from "react"
import { AppShell } from "@/components/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Bell,
  Shield,
  Palette,
  LogOut,
  User,
  Mail,
  Smartphone,
  Clock,
  CheckCircle2,
  Loader2,
  AlertTriangle,
  RefreshCcw,
} from "lucide-react"

export default function SettingsPage() {
  // --- 状态管理 ---
  const [settings, setSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 弹窗与表单状态
  const [changePasswordOpen, setChangePasswordOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [passwordData, setPasswordData] = useState({ old: "", new: "", confirm: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 1. 获取后端设置数据 (路径已根据 main.py 修正为单数 setting)
  const fetchSettings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const userId = 1; // 实际应从 Auth 获取
      const res = await fetch(`http://localhost:8000/api/setting/${userId}`);
      if (!res.ok) throw new Error("无法连接到服务器，请检查后端运行状态");
      const data = await res.json();
      setSettings(data);
    } catch (err: any) {
      setError(err.message || "后端连接失败");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // 2. 统一同步函数：用于 Switch 和 Select 的实时更新
  const updateSetting = async (field: string, value: any) => {
    const previousSettings = { ...settings };
    // 乐观更新：先改前端显示
    setSettings((prev: any) => ({ ...prev, [field]: value }));

    try {
      const res = await fetch(`http://localhost:8000/api/setting/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });

      if (!res.ok) throw new Error("同步失败");

      // 显示成功反馈
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (err) {
      // 失败则回滚
      setSettings(previousSettings);
      alert("设置保存失败，请检查网络连接");
    }
  };

  // 3. 处理修改密码
  const handleChangePassword = async () => {
    if (!passwordData.old || !passwordData.new) return alert("请填写完整");
    if (passwordData.new !== passwordData.confirm) return alert("两次输入的密码不一致");

    setIsSubmitting(true);
    try {
      const res = await fetch(`http://localhost:8000/api/setting/1/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          old_password: passwordData.old,
          new_password: passwordData.new
        }),
      });
      if (res.ok) {
        alert("密码修改成功！");
        setChangePasswordOpen(false);
        setPasswordData({ old: "", new: "", confirm: "" });
      } else {
        const err = await res.json();
        alert(err.detail || "修改失败");
      }
    } catch (err) {
      alert("操作失败");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 4. 处理退出登录
// 定义退出函数
const handleLogout = () => {
  console.log("正在退出...");
  localStorage.removeItem("user_token"); // 清除缓存的令牌
  sessionStorage.clear(); // 清除会话
  window.location.href = "/login"; // 强制跳转到登录页
};

  // --- 加载/错误状态渲染 ---
  if (isLoading || !settings) {
    return (
      <AppShell>
        <div className="flex h-[60vh] flex-col items-center justify-center text-muted-foreground">
          {isLoading ? (
            <>
              <Loader2 className="mb-4 h-10 w-10 animate-spin text-primary" />
              <p>正在同步个人偏好...</p>
            </>
          ) : (
            <>
              <AlertTriangle className="mb-4 h-10 w-10 text-destructive" />
              <p className="mb-4 text-lg">{error}</p>
              <Button onClick={() => fetchSettings()} variant="outline">
                <RefreshCcw className="mr-2 h-4 w-4" /> 点击重试
              </Button>
            </>
          )}
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {/* 头部标题区 */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">设置</h1>
          <p className="text-muted-foreground mt-1">管理你的账户信息与应用偏好</p>
        </div>
        {saveSuccess && (
          <Badge variant="outline" className="animate-in fade-in slide-in-from-top-2 border-primary/20 bg-primary/5 text-primary">
            <CheckCircle2 className="mr-1 h-3 w-3" /> 已自动同步
          </Badge>
        )}
      </div>

      <div className="max-w-3xl space-y-6">
        {/* 账户信息 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4 text-primary" /> 账户信息
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>昵称</Label>
                <Input defaultValue="小明" disabled className="bg-muted/50 cursor-not-allowed" />
              </div>
              <div className="space-y-2">
                <Label>注册邮箱</Label>
                <Input defaultValue="xiaoming@example.com" disabled className="bg-muted/50 cursor-not-allowed" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 通知提醒 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" /> 通知提醒
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {[
              { id: "meal_reminder", icon: Clock, label: "饮食记录提醒", desc: "在早中晚餐时间提醒你记录饮食" },
              { id: "water_reminder", icon: Clock, label: "喝水提醒", desc: "每隔2小时提醒你喝水" },
              { id: "weekly_report", icon: Mail, label: "周报推送", desc: "每周日生成并推送饮食周报" },
              { id: "ai_insight", icon: Smartphone, label: "AI 洞察推送", desc: "定期推送个性化饮食建议" },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
                <Switch
                  checked={settings[item.id] ?? false}
                  onCheckedChange={(checked) => updateSetting(item.id, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 应用偏好 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" /> 应用偏好
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>语言</Label>
                <Select value={settings.language} onValueChange={(v) => updateSetting("language", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="zh">简体中文</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>热量单位</Label>
                <Select value={settings.calorie_unit} onValueChange={(v) => updateSetting("calorie_unit", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kcal">千卡 (kcal)</SelectItem>
                    <SelectItem value="kj">千焦 (kJ)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 隐私与安全 */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" /> 隐私与安全
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">两步验证</p>
                <p className="text-xs text-muted-foreground">增强账户登录安全性</p>
              </div>
              <Switch
                checked={settings.two_factor_auth ?? false}
                onCheckedChange={(c) => updateSetting("two_factor_auth", c)}
              />
            </div>
            <Button variant="outline" size="sm" onClick={() => setChangePasswordOpen(true)} className="bg-transparent">
              修改账户密码
            </Button>
          </CardContent>
        </Card>

        {/* 危险操作区 */}
        <Button
          variant="outline"
          className="w-full gap-2 text-destructive hover:text-destructive hover:bg-destructive/5 bg-transparent border-destructive/20"
          onClick={() => setLogoutOpen(true)}
        >
          <LogOut className="h-4 w-4" /> 退出当前账户登录
        </Button>
      </div>

      {/* 修改密码对话框 */}
      <Dialog open={changePasswordOpen} onOpenChange={setChangePasswordOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>修改密码</DialogTitle>
            <DialogDescription>修改成功后，下次登录请使用新密码</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>原密码</Label>
              <Input
                type="password"
                value={passwordData.old}
                onChange={(e) => setPasswordData({...passwordData, old: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>新密码</Label>
              <Input
                type="password"
                value={passwordData.new}
                onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>确认新密码</Label>
              <Input
                type="password"
                value={passwordData.confirm}
                onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setChangePasswordOpen(false)}>取消</Button>
            <Button onClick={handleChangePassword} disabled={isSubmitting}>
              {isSubmitting ? "正在保存..." : "确认修改"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* 退出登录确认对话框 */}
      <Dialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <DialogContent className="sm:max-w-xs">
          <DialogHeader>
            <DialogTitle>确定退出？</DialogTitle>
            <DialogDescription>退出后需要重新登录</DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 mt-4">
            <Button variant="outline" className="flex-1" onClick={() => setLogoutOpen(false)}>
              取消
            </Button>
            {/* 确保这里调用了 handleLogout */}
            <Button variant="destructive" className="flex-1" onClick={handleLogout}>
              确定退出
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}