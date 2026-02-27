
# backend/seed_planning.py
from datetime import date, timedelta
from app.database import SessionLocal, engine
from app import models


def seed():
    # 强制让 SQLAlchemy 检查并创建所有缺失的表
    models.Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    # 清理旧数据（可选）
    db.query(models.MealPlan).delete()
    db.query(models.InventoryItem).delete()

    # 1. 模拟一周的饮食计划数据
    days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]
    meals_data = [
        {"breakfast": {"name": "燕麦酸奶杯", "cal": 350}, "lunch": {"name": "香煎鸡胸肉沙拉", "cal": 550}, "dinner": {"name": "清蒸鱼配西兰花", "cal": 400}},
        {"breakfast": {"name": "全麦面包配蛋", "cal": 320}, "lunch": {"name": "牛肉荞麦面", "cal": 600}, "dinner": {"name": "杂粮粥配炒蛋", "cal": 380}},
        # ... 可以添加更多
    ]

    for i, day_name in enumerate(days):
        # 循环使用上面的 meals_data
        m = meals_data[i % len(meals_data)]
        new_plan = models.MealPlan(
            user_id=1,
            day_of_week=day_name,
            date=date.today() + timedelta(days=i),
            meals=m
        )
        db.add(new_plan)

    # 2. 模拟食材库存数据
    inventory = [
        {"name": "鲜牛奶", "days": 1, "status": "urgent"},
        {"name": "鸡胸肉", "days": 2, "status": "warning"},
        {"name": "菠菜", "days": 4, "status": "normal"},
        {"name": "希腊酸奶", "days": 5, "status": "normal"},
    ]

    for item in inventory:
        new_item = models.InventoryItem(
            user_id=1,
            name=item["name"],
            expiration_date=date.today() + timedelta(days=item["days"]),
            status=item["status"]
        )
        db.add(new_item)

    db.commit()
    print("测试数据初始化成功！")
    db.close()

if __name__ == "__main__":
    seed()