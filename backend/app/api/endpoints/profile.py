from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ... import models, database
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()


# --- Pydantic Schemas (用于数据校验) ---
class AllergySchema(BaseModel):
    name: str
    severity: str = "中度"


class ProfileUpdate(BaseModel):
    name: Optional[str]
    age: Optional[int]
    gender: Optional[str]
    height: Optional[float]
    weight: Optional[float]
    target_weight: Optional[float]
    goal: Optional[str]
    allergies: Optional[List[AllergySchema]]
    dietary_preferences: Optional[List[str]]


# --- API 实现 ---

@router.get("/{user_id}")
def get_profile(user_id: int, db: Session = Depends(database.get_db)):
    profile = db.query(models.UserProfile).filter(models.UserProfile.user_id == user_id).first()
    if not profile:
        # 如果不存在则初始化一个默认档案
        new_profile = models.UserProfile(
            user_id=user_id,
            name="健康用户",
            age=25,
            gender="男",
            height=175.0,
            weight=70.0,
            target_weight=65.0,
            goal="减脂增肌",
            allergies=[],
            dietary_preferences=["均衡饮食"]
        )
        db.add(new_profile)
        db.commit()
        db.refresh(new_profile)
        return new_profile
    return profile


@router.patch("/{user_id}")
def update_profile(user_id: int, payload: ProfileUpdate, db: Session = Depends(database.get_db)):
    db_profile = db.query(models.UserProfile).filter(models.UserProfile.user_id == user_id).first()
    if not db_profile:
        raise HTTPException(status_code=404, detail="档案不存在")

    # 动态更新字段
    update_data = payload.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_profile, key, value)

    db.commit()
    db.refresh(db_profile)
    return db_profile