# backend/migrate_summary.py
from app.database import SessionLocal
from app import models
from sqlalchemy import func


def migrate_existing_data():
    db = SessionLocal()
    # 1. 按照 user_id 和 log_date 分组聚合所有营养数据
    results = db.query(
        models.Meal.user_id,
        models.Meal.log_date,
        func.sum(models.MealItem.calories).label("calories"),
        func.sum(models.MealItem.protein).label("protein"),
        func.sum(models.MealItem.carbs).label("carbs"),
        func.sum(models.MealItem.fat).label("fat")
    ).join(models.MealItem).group_by(models.Meal.user_id, models.Meal.log_date).all()

    for r in results:
        # 2. 写入或更新到 DailySummary 表
        summary = db.query(models.DailySummary).filter(
            models.DailySummary.user_id == r.user_id,
            models.DailySummary.date == r.log_date
        ).first()

        if not summary:
            summary = models.DailySummary(user_id=r.user_id, date=r.log_date)
            db.add(summary)

        summary.calories = r.calories
        summary.protein = r.protein
        summary.carbs = r.carbs
        summary.fat = r.fat

    db.commit()
    db.close()
    print("历史数据汇总完成！")


if __name__ == "__main__":
    migrate_existing_data()