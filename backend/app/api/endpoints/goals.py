from datetime import date, timedelta
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ...database import get_db
from ... import models, schemas

router = APIRouter()


@router.get("/overview", response_model=schemas.GoalsOverviewResponse)
def get_goals_overview(user_id: int, db: Session = Depends(get_db)):
    goals = (
        db.query(models.Goal)
        .filter(models.Goal.user_id == user_id)
        .order_by(models.Goal.created_at.desc())
        .all()
    )
    daily_goals = (
        db.query(models.DailyGoal)
        .filter(models.DailyGoal.user_id == user_id)
        .order_by(models.DailyGoal.goal_date.desc())
        .all()
    )
    history = (
        db.query(models.GoalHistory)
        .filter(models.GoalHistory.user_id == user_id)
        .order_by(models.GoalHistory.id.desc())
        .all()
    )

    end_date = date.today()
    start_date = end_date - timedelta(days=6)
    checkins = (
        db.query(models.WeeklyCheckin)
        .filter(
            models.WeeklyCheckin.user_id == user_id,
            models.WeeklyCheckin.checkin_date >= start_date,
            models.WeeklyCheckin.checkin_date <= end_date,
        )
        .order_by(models.WeeklyCheckin.checkin_date.asc())
        .all()
    )
    weekly_streak = [
        {"date": c.checkin_date, "done": bool(c.done)} for c in checkins
    ]

    return {
        "mainGoals": goals,
        "dailyGoals": daily_goals,
        "weeklyStreak": weekly_streak,
        "history": history,
    }
