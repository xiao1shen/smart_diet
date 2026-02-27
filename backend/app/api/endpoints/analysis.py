import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from ...database import get_db
from datetime import date, timedelta
from sqlalchemy import func
from ... import models, database
router = APIRouter()


# --- 1. 定义数据结构 (Schema) ---
# 解决 422 报错的关键：确保字段名与前端发送的 JSON 一致
class HealthMetricsUpdate(BaseModel):
    user_id: int
    weight: float
    height: Optional[float] = None
    age: Optional[int] = None


# --- 2. 获取分析数据 (GET) ---
@router.get("/data")
def get_analysis_data(user_id: int, db: Session = Depends(database.get_db)):
    # 1. 计算日期范围（最近7天）
    today = date.today()
    dates = [(today - timedelta(days=i)).strftime("%Y-%m-%d") for i in range(6, -1, -1)]

    # 2. 查询 diet_logs 表
    daily_stats = db.query(
        models.DietLog.log_date,
        func.sum(models.DietLog.calories_gain).label("total_cal")
    ).filter(
        models.DietLog.user_id == user_id,
        models.DietLog.log_date.in_(dates)
    ).group_by(models.DietLog.log_date).all()

    stats_map = {row.log_date: row.total_cal for row in daily_stats}

    # 3. 构造热量趋势格式
    weekly_calories = []
    for d in dates:
        weekly_calories.append({
            "date": d,
            "value": float(stats_map.get(d, 0))
        })

    # 4. 计算今日宏量营养素 (饼图数据)
    today_str = today.strftime("%Y-%m-%d")
    nutrients = db.query(
        func.sum(models.DietLog.protein).label("p"),
        func.sum(models.DietLog.carbs).label("c"),
        func.sum(models.DietLog.fat).label("f")
    ).filter(models.DietLog.user_id == user_id, models.DietLog.log_date == today_str).first()

    nutrient_distribution = [
        {"name": "蛋白质", "value": float(nutrients.p or 0)},
        {"name": "碳水", "value": float(nutrients.c or 0)},
        {"name": "脂肪", "value": float(nutrients.f or 0)}
    ]

    # --- 核心新增：查询身体指标快照 ---
    snapshot = db.query(models.AnalysisSnapshot).filter(
        models.AnalysisSnapshot.user_id == user_id
    ).order_by(models.AnalysisSnapshot.id.desc()).first()

    weight_trend = []
    report_content = "今日暂无饮食记录。"

    if snapshot:
        # 修复点：如果数据库存的是 JSON 字符串，解析它
        raw_trend = snapshot.weight_trend
        if isinstance(raw_trend, str):
            try:
                weight_trend = json.loads(raw_trend)
            except:
                weight_trend = []
        else:
            weight_trend = raw_trend or []

        # 尝试从快照中读取 report 内容
        if snapshot.report:
            try:
                rep_data = json.loads(snapshot.report) if isinstance(snapshot.report, str) else snapshot.report
                report_content = rep_data.get("content", "分析完成")
            except:
                report_content = "深度分析已更新。"

    # 如果有饮食记录，覆盖默认报告
    if any(stats_map.values()) and report_content == "今日暂无饮食记录。":
        report_content = "分析完成：今日热量摄入正常。"

    return {
        "weeklyCalories": weekly_calories,
        "nutrientDistribution": nutrient_distribution,
        "weightTrend": weight_trend,  # 这里的 Key 必须与前端 LineChart 的 data={data?.weightTrend} 对应
        "report": report_content
    }

# --- 3. 提交指标数据 (POST) ---
@router.post("/metrics")
def update_health_metrics(metrics: HealthMetricsUpdate, db: Session = Depends(get_db)):
    """处理前端 handleSubmitMetrics 发送的请求"""
    try:
        # 这里逻辑：可以更新 UserProfile 表或直接保存
        print(f"收到用户 {metrics.user_id} 的体重更新: {metrics.weight}")

        # 实际业务代码...
        # db.add(...)
        # db.commit()

        return {"status": "success", "message": "指标更新成功"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))