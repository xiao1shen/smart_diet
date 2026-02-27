from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ...database import get_db
from ... import models, schemas

router = APIRouter()


def _build_stats(achievements, user_achievements):
    unlocked_count = sum(1 for ua in user_achievements if ua.unlocked)
    total_points = sum(
        a.points
        for a in achievements
        for ua in user_achievements
        if ua.achievement_id == a.id and ua.unlocked
    )
    level = max(1, (total_points // 500) + 1)
    level_progress = int((total_points % 500) / 5)
    return {
        "totalPoints": total_points,
        "level": level,
        "levelProgress": level_progress,
        "achievementsUnlocked": unlocked_count,
        "totalAchievements": len(achievements),
        "currentStreak": 0,
    }


@router.get("/", response_model=schemas.AchievementPageResponse)
def get_achievements(user_id: int, db: Session = Depends(get_db)):
    achievements = db.query(models.Achievement).all()
    user_achievements = (
        db.query(models.UserAchievement)
        .filter(models.UserAchievement.user_id == user_id)
        .all()
    )
    user_by_achievement = {ua.achievement_id: ua for ua in user_achievements}

    categories = {}
    for achievement in achievements:
        ua = user_by_achievement.get(achievement.id)
        item = {
            "name": achievement.name,
            "description": achievement.description,
            "unlocked": ua.unlocked if ua else False,
            "progress": ua.progress if ua else 0,
            "total": achievement.total or 0,
            "points": achievement.points or 0,
            "rarity": achievement.rarity or "common",
            "date": ua.unlocked_at if ua else None,
        }
        categories.setdefault(achievement.category or "default", []).append(item)

    category_payload = [
        {"category": category, "items": items}
        for category, items in categories.items()
    ]

    challenges = (
        db.query(models.UserChallenge, models.Challenge)
        .join(models.Challenge, models.UserChallenge.challenge_id == models.Challenge.id)
        .filter(models.UserChallenge.user_id == user_id)
        .all()
    )
    challenge_payload = [
        {
            "name": challenge.name,
            "description": challenge.description,
            "daysLeft": uc.days_left or 0,
            "progress": uc.progress or 0,
            "total": challenge.total or 0,
            "reward": challenge.reward or 0,
        }
        for uc, challenge in challenges
        if uc.status == "active"
    ]

    return {
        "stats": _build_stats(achievements, user_achievements),
        "achievements": category_payload,
        "activeChallenges": challenge_payload,
    }
