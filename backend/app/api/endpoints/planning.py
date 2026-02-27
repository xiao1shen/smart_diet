import random
from datetime import date, timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ... import models, database

router = APIRouter()
get_db = database.get_db


@router.get("/weekly/{user_id}")
def get_weekly_plan(user_id: int, db: Session = Depends(get_db)):
    # 修改点：只查询从今天起及以后的计划，并按日期升序排列
    today = date.today()
    plan = db.query(models.MealPlan).filter(
        models.MealPlan.user_id == user_id,
        models.MealPlan.date >= today
    ).order_by(models.MealPlan.date.asc()).all()
    return plan


@router.post("/generate/{user_id}")
def generate_weekly_plan(user_id: int, db: Session = Depends(get_db)):
    """AI 根据当前日期生成未来一周食谱并存入数据库"""

    food_pool = [
        {"name": "煎鸡胸肉配藜麦", "cal": 450},
        {"name": "荞麦面配溏心蛋", "cal": 380},
        {"name": "清蒸鲈鱼配时蔬", "cal": 420},
        {"name": "西红柿牛肉汤", "cal": 500},
        {"name": "燕麦酸奶水果碗", "cal": 300},
        {"name": "牛油果虾仁沙拉", "cal": 350},
        {"name": "全麦三明治", "cal": 320}
    ]

    # 定义星期映射函数
    def get_weekday_name(target_date):
        week_map = {0: "周一", 1: "周二", 2: "周三", 3: "周四", 4: "周五", 5: "周六", 6: "周日"}
        return week_map[target_date.weekday()]

    try:
        # 1. 删除该用户的所有旧计划（或者只删除今天以后的）
        db.query(models.MealPlan).filter(models.MealPlan.user_id == user_id).delete()

        # 2. 从“今天”开始生成未来 7 天
        start_date = date.today()

        for i in range(7):
            current_date = start_date + timedelta(days=i)
            new_plan = models.MealPlan(
                user_id=user_id,
                # 修改点：动态计算这一天是周几，而不是使用固定列表
                day_of_week=get_weekday_name(current_date),
                date=current_date,
                meals={
                    "breakfast": random.choice(food_pool),
                    "lunch": random.choice(food_pool),
                    "dinner": random.choice(food_pool)
                }
            )
            db.add(new_plan)

        db.commit()
        return {"status": "success", "message": f"计划已从 {start_date} 起更新"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/inventory/{user_id}")
def get_inventory(user_id: int, db: Session = Depends(get_db)):
    return db.query(models.InventoryItem).filter(models.InventoryItem.user_id == user_id).all()


@router.post("/ai-recipe")
def get_ai_recipe(prompt: str):
    if not prompt:
        raise HTTPException(status_code=400, detail="请输入食材或需求")

    if "牛肉" in prompt:
        recipe = {
            "name": "番茄滑牛肉",
            "description": f"针对您的需求：'{prompt}'，推荐这道高蛋白低脂餐。",
            "calories": 420, "protein": 35, "carbs": 12, "fat": 18, "time": 20,
            "steps": ["牛肉切片浆好", "番茄炒出汁", "下牛肉滑熟", "收汁出锅"],
            "tags": ["高蛋白", "增肌", "快手菜"]
        }
    else:
        recipe = {
            "name": "清爽西葫芦炒蛋",
            "description": "一份清淡的素食选择，适合快速补充能量。",
            "calories": 280, "protein": 15, "carbs": 8, "fat": 20, "time": 10,
            "steps": ["西葫芦切片", "鸡蛋打散炒熟", "加入西葫芦翻炒", "调味起锅"],
            "tags": ["低卡", "清淡", "素食"]
        }
    return recipe