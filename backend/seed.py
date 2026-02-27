from sqlalchemy.orm import Session
from app.database import SessionLocal, engine
from app import models


def seed_data():
    db = SessionLocal()
    # 1. 检查是否已经有数据，防止重复插入
    if db.query(models.Food).first():
        print("食物库已经有数据了，无需重复初始化。")
        return

    # 2. 准备一些基础食物数据
    initial_foods = [
        {"name": "全麦面包", "unit": "1片", "calories": 80, "protein": 3.0, "carbs": 15.0, "fat": 1.0},
        {"name": "水煮蛋", "unit": "1个", "calories": 78, "protein": 6.3, "carbs": 0.6, "fat": 5.3},
        {"name": "纯牛奶", "unit": "250ml", "calories": 150, "protein": 8.0, "carbs": 12.0, "fat": 8.0},
        {"name": "白米饭", "unit": "100g", "calories": 116, "protein": 2.6, "carbs": 25.9, "fat": 0.3},
        {"name": "煎鸡胸肉", "unit": "100g", "calories": 165, "protein": 31.0, "carbs": 0.0, "fat": 3.6},
        {"name": "西兰花", "unit": "100g", "calories": 34, "protein": 2.8, "carbs": 7.0, "fat": 0.4},
        {"name": "苹果", "unit": "1个", "calories": 52, "protein": 0.2, "carbs": 14.0, "fat": 0.2},
        {"name": "香蕉", "unit": "1根", "calories": 89, "protein": 1.1, "carbs": 22.8, "fat": 0.3},
    ]

    print("正在导入食物库数据...")
    for f in initial_foods:
        db_food = models.Food(**f)
        db.add(db_food)

    db.commit()
    db.close()
    print("导入成功！现在你可以去前端搜索这些食物了。")


if __name__ == "__main__":
    seed_data()