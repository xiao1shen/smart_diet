import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.orm.attributes import flag_modified
from typing import List, Optional
from pydantic import BaseModel  # 必须导入此行以修复 NameError
from ... import database, models
from datetime import datetime

router = APIRouter()


# --- Pydantic 模式定义 (Schema) ---

class MealItemSchema(BaseModel):
    food_name: str
    amount: str
    calories: float
    protein: float = 0.0
    carbs: float = 0.0
    fat: float = 0.0


class MealCreateSchema(BaseModel):
    user_id: int
    meal_type: str
    meal_time: str
    log_date: str
    items: List[MealItemSchema]


# --- API 接口实现 ---

@router.post("/meal")
async def create_meal_record(payload: MealCreateSchema, db: Session = Depends(database.get_db)):
    try:
        inserted_items = []
        for item in payload.items:
            db_record = models.DietLog(
                user_id=payload.user_id,
                meal_type=payload.meal_type,
                food_name=item.food_name,
                calories_gain=item.calories,
                protein=item.protein,
                carbs=item.carbs,
                fat=item.fat,
                log_date=payload.log_date,
            )
            db.add(db_record)
            inserted_items.append(db_record)
        db.commit()
        return {"status": "success", "count": len(inserted_items)}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/day")
async def get_daily_records(user_id: int, log_date: str, db: Session = Depends(database.get_db)):
    records = db.query(models.DietLog).filter(
        models.DietLog.user_id == user_id,
        models.DietLog.log_date == log_date
    ).all()
    totals = {"calories": 0.0, "protein": 0.0, "carbs": 0.0, "fat": 0.0}
    meal_groups = {}
    for r in records:
        totals["calories"] += r.calories_gain
        totals["protein"] += getattr(r, 'protein', 0.0)
        totals["carbs"] += getattr(r, 'carbs', 0.0)
        totals["fat"] += getattr(r, 'fat', 0.0)
        m_type = r.meal_type
        if m_type not in meal_groups:
            meal_groups[m_type] = []
        meal_groups[m_type].append({
            "id": r.id, "food_name": r.food_name, "calories": r.calories_gain,
            "amount": "1份", "protein": getattr(r, 'protein', 0.0),
            "carbs": getattr(r, 'carbs', 0.0), "fat": getattr(r, 'fat', 0.0),
        })
    formatted_meals = [{"meal_type": k, "items": v} for k, v in meal_groups.items()]
    return {"totals": totals, "meals": formatted_meals}


@router.delete("/item/{item_id}")
async def delete_record(item_id: int, db: Session = Depends(database.get_db)):
    db_item = db.query(models.DietLog).filter(models.DietLog.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="记录不存在")
    db.delete(db_item)
    db.commit()
    return {"status": "success"}


@router.get("/foods/common")
async def get_common_foods():
    return []


# --- 核心身体指标修复接口 ---

@router.patch("/analysis/body-metrics")
def update_body_metrics(
        user_id: int,
        log_date: str,
        weight: float,
        systolic_bp: int,
        db: Session = Depends(database.get_db)
):
    try:
        # 验证日期格式
        datetime.strptime(log_date, "%Y-%m-%d")
    except ValueError:
        raise HTTPException(status_code=400, detail="日期格式错误，请使用 YYYY-MM-DD")

    # 1. 查找现有快照
    snapshot = db.query(models.AnalysisSnapshot).filter(
        models.AnalysisSnapshot.user_id == user_id
    ).order_by(models.AnalysisSnapshot.id.desc()).first()

    # 准备新数据点
    new_weight_entry = {"date": log_date, "weight": weight}
    new_report_data = {"content": f"更新成功。当前体重 {weight}kg", "last_update": log_date}

    if not snapshot:
        # 2. 创建新记录：显式将字典转为字符串
        snapshot = models.AnalysisSnapshot(
            user_id=user_id,
            weight_trend=json.dumps([new_weight_entry], ensure_ascii=False),
            report=json.dumps(new_report_data, ensure_ascii=False)
        )
        db.add(snapshot)
    else:
        # 3. 更新现有记录
        try:
            # 安全解析原始数据
            raw_trend = snapshot.weight_trend
            if isinstance(raw_trend, str):
                current_trend = json.loads(raw_trend)
            elif isinstance(raw_trend, list):
                current_trend = raw_trend
            else:
                current_trend = []
        except Exception:
            current_trend = []

        # 4. 业务逻辑：过滤重复日期并排序
        updated_trend = [item for item in current_trend if item.get("date") != log_date]
        updated_trend.append(new_weight_entry)

        # 只保留最近 7 天数据
        sorted_trend = sorted(updated_trend, key=lambda x: x["date"])[-7:]

        # 5. 序列化并存入数据库
        # 关键修复：确保强制转换为 JSON 字符串以避开驱动层对 dict 的解析问题
        snapshot.weight_trend = json.dumps(sorted_trend, ensure_ascii=False)
        snapshot.report = json.dumps(new_report_data, ensure_ascii=False)

        # 提示 SQLAlchemy 字段已改变
        flag_modified(snapshot, "weight_trend")
        flag_modified(snapshot, "report")

    try:
        db.commit()
        db.refresh(snapshot)

        # 6. 返回给前端：返回解析后的 list，确保前端渲染正常
        return {
            "status": "success",
            "data": json.loads(snapshot.weight_trend) if isinstance(snapshot.weight_trend,
                                                                    str) else snapshot.weight_trend
        }
    except Exception as e:
        db.rollback()
        # 详细记录错误到后端日志
        print(f"Database Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"数据库保存失败: {str(e)}")