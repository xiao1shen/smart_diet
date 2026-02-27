from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ... import models, database
from pydantic import BaseModel

router = APIRouter()


# 定义请求/响应格式
class SettingsUpdate(BaseModel):
    meal_reminder: bool = None
    water_reminder: bool = None
    weekly_report: bool = None
    goal_alert: bool = None
    expiry_reminder: bool = None
    ai_insight: bool = None
    language: str = None
    calorie_unit: str = None
    weight_unit: str = None
    week_start: str = None
    two_factor_auth: bool = None


@router.get("/{user_id}")
def get_settings(user_id: int, db: Session = Depends(database.get_db)):
    settings = db.query(models.UserSettings).filter(models.UserSettings.user_id == user_id).first()
    if not settings:
        # 如果没有设置，初始化一个默认的
        settings = models.UserSettings(user_id=user_id)
        db.add(settings)
        db.commit()
        db.refresh(settings)
    return settings


@router.patch("/{user_id}")
def update_settings(user_id: int, data: SettingsUpdate, db: Session = Depends(database.get_db)):
    settings = db.query(models.UserSettings).filter(models.UserSettings.user_id == user_id).first()
    if not settings:
        raise HTTPException(status_code=404, detail="Settings not found")

    # 只更新传进来的非空字段
    update_data = data.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(settings, key, value)

    db.commit()
    return {"status": "success"}


# 新增：修改密码接口
@router.post("/{user_id}/change-password")
def change_password(user_id: int, data: dict, db: Session = Depends(database.get_db)):
    # 1. 查找用户（实际开发中应从 User 表找，这里先演示逻辑）
    # 假设你目前都在 user_settings 表里操作或者有对应的 user 表
    old_pwd = data.get("old_password")
    new_pwd = data.get("new_password")

    # 逻辑验证（此处仅为示例，实际应校验数据库中的 hashed_password）
    if not old_pwd or not new_pwd:
        raise HTTPException(status_code=400, detail="密码不能为空")

    # 这里添加你的数据库更新逻辑，例如：
    # user = db.query(models.User).filter(models.User.id == user_id).first()
    # if not verify_password(old_pwd, user.password): raise ...

    return {"message": "密码修改成功"}