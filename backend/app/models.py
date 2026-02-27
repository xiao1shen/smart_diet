# backend/app/models.py
from sqlalchemy import Column, Integer, String, Float, JSON, Date, DateTime, Boolean, ForeignKey
from .database import Base
from sqlalchemy.sql import func
import datetime # 只需要这一个


# --- 1. 用户基础信息表 ---

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True) # 增加长度
    email = Column(String(100), unique=True, index=True)   # 增加长度
    hashed_password = Column(String(255))                 # 增加长度

class DietLog(Base):
    __tablename__ = "diet_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    meal_type = Column(String(50))     # 必须指定长度，例如 50
    food_name = Column(String(100))    # 必须指定长度，例如 100
    calories_gain = Column(Float)
    protein = Column(Float, default=0.0)
    carbs = Column(Float, default=0.0)
    fat = Column(Float, default=0.0)
    log_date = Column(String(20), index=True) # 必须指定长度，例如 20
    create_time = Column(Float, default=0.0)  # 修改为 Float 存储时间戳更稳妥

# --- 2. 应用设置与偏好表 ---


class UserSettings(Base):
    __tablename__ = "user_settings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, unique=True, index=True)

    # 通知开关 (Boolean 不需要长度)
    meal_reminder = Column(Boolean, default=True)
    water_reminder = Column(Boolean, default=True)
    weekly_report = Column(Boolean, default=True)
    goal_alert = Column(Boolean, default=True)
    expiry_reminder = Column(Boolean, default=True)
    ai_insight = Column(Boolean, default=True)

    # --- 核心修复区：为 String 指定长度 ---
    # 根据你的报错，language 必须指定长度，建议给 20 足够了
    language = Column(String(20), default="zh")

    # 其他 String 字段也请一并检查并修改
    calorie_unit = Column(String(20), default="kcal")
    weight_unit = Column(String(20), default="kg")
    week_start = Column(String(20), default="Mon")

    # 安全
    two_factor_auth = Column(Boolean, default=False)


# --- 4. 智能规划：周计划表 ---
class MealPlan(Base):
    __tablename__ = "meal_plans"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    day_of_week = Column(String(20))
    date = Column(Date)
    meals = Column(JSON)


# --- 5. 食材管理：库存表 ---
class InventoryItem(Base):
    __tablename__ = "inventory_items"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    name = Column(String(100))
    expiration_date = Column(Date)
    status = Column(String(20))


# --- 6. 饮食记录表 ---
class DailyRecord(Base):
    __tablename__ = "daily_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    date = Column(Date, index=True)

    calories = Column(Integer, default=0)
    protein = Column(Float, default=0.0)
    carbs = Column(Float, default=0.0)
    fat = Column(Float, default=0.0)
    water_ml = Column(Integer, default=0)
    meals_detail = Column(JSON)

#分析表
class AnalysisSnapshot(Base):
    __tablename__ = "analysis_snapshots"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)

    # 使用 JSON 类型存储复杂的图表数据
    # 注意：MySQL 5.7+ 支持 JSON，如果版本极低，请改为 String 并手动处理 json 转换
    weekly_calories = Column(JSON)  # 存储 [2000, 1800, 2200...]
    nutrient_distribution = Column(JSON)  # 存储 {"protein": 30, "fat": 20...}
    nutrition_balance = Column(JSON)  # 存储各项平衡分数
    weight_trend = Column(JSON)  # 存储历史体重记录
    food_safety = Column(JSON)  # 存储风险评估
    patterns = Column(JSON)  # 存储饮食习惯分析
    report = Column(String(1000))  # AI 生成的文字报告汇总

    created_at = Column(DateTime(timezone=True), server_default=func.now())


#健康档案表
class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, unique=True, index=True) # 关联用户ID
    name = Column(String(50))
    age = Column(Integer)
    gender = Column(String(10))
    height = Column(Float)
    weight = Column(Float)
    target_weight = Column(Float)
    goal = Column(String(100))
    # 存储过敏原列表: [{"name": "花生", "severity": "高"}, ...]
    allergies = Column(JSON, default=[])
    # 存储偏好列表: ["低碳", "纯素", ...]
    dietary_preferences = Column(JSON, default=[])
    updated_at = Column(DateTime, default=datetime.datetime.now, onupdate=datetime.datetime.now)

# 目标追踪部分修复
class MainGoal(Base):
    __tablename__ = "main_goals"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    title = Column(String(100))
    description = Column(String(255))
    icon_name = Column(String(50), default="Target")
    current_value = Column(Float)
    target_value = Column(Float)
    start_value = Column(Float)
    unit = Column(String(20))
    deadline = Column(Date, nullable=True)
    milestones = Column(JSON, default=[])

class DailyGoal(Base):
    __tablename__ = "daily_goals"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    title = Column(String(50))
    icon_name = Column(String(50))
    target_value = Column(Float)
    unit = Column(String(20))
    color_class = Column(String(50))

class DailyCheckIn(Base):
    __tablename__ = "daily_checkins"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    # 使用 datetime.date.today 时，确保顶部 import datetime 正确
    date = Column(Date, default=datetime.date.today)
    is_done = Column(Boolean, default=False)