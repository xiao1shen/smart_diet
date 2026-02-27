from datetime import date
from typing import List, Optional

from pydantic import BaseModel, ConfigDict


class AchievementItem(BaseModel):
    name: str
    description: str
    unlocked: bool
    progress: Optional[int] = 0
    total: int
    points: int
    rarity: str
    date: Optional[str] = None


class AchievementCategory(BaseModel):
    category: str
    items: List[AchievementItem]


class UserStats(BaseModel):
    totalPoints: int
    level: int
    levelProgress: int
    achievementsUnlocked: int
    totalAchievements: int
    currentStreak: int


class ChallengeOut(BaseModel):
    name: str
    description: str
    daysLeft: int
    progress: int
    total: int
    reward: int


class AchievementPageResponse(BaseModel):
    stats: UserStats
    achievements: List[AchievementCategory]
    activeChallenges: List[ChallengeOut] = []


class MealItemCreate(BaseModel):
    food_name: str
    amount: str
    calories: float
    protein: float
    carbs: float
    fat: float


class MealCreate(BaseModel):
    user_id: int
    meal_type: str
    meal_time: Optional[str] = None
    log_date: Optional[date] = None
    items: List[MealItemCreate]


class MealItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    food_name: str
    amount: Optional[str] = None
    calories: float
    protein: float
    carbs: float
    fat: float


class MealOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    meal_type: str
    meal_time: Optional[str] = None
    log_date: date
    items: List[MealItemOut] = []


class RecordTotals(BaseModel):
    calories: float
    protein: float
    carbs: float
    fat: float


# app/schemas.py 核心部分
class RecordDayResponse(BaseModel):
    date: date
    totals: dict # 包含 calories, protein, carbs, fat
    meals: List[MealOut] # 这里的 MealOut 必须包含 items 列表


class FoodOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    unit: Optional[str] = None
    calories: Optional[float] = None
    protein: Optional[float] = None
    carbs: Optional[float] = None
    fat: Optional[float] = None


class GoalMilestoneOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    label: str
    done: bool


class GoalOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: Optional[str] = None
    start_value: Optional[float] = None
    current_value: Optional[float] = None
    target_value: Optional[float] = None
    unit: Optional[str] = None
    deadline: Optional[str] = None
    progress: Optional[float] = None
    milestones: List[GoalMilestoneOut] = []


class DailyGoalOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    title: str
    current_value: float
    target_value: float
    unit: str
    color: Optional[str] = None


class WeeklyCheckinOut(BaseModel):
    date: date
    done: bool


class GoalHistoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    month: str
    score: int
    highlights: str


class GoalsOverviewResponse(BaseModel):
    mainGoals: List[GoalOut]
    dailyGoals: List[DailyGoalOut]
    weeklyStreak: List[WeeklyCheckinOut]
    history: List[GoalHistoryOut]


class ProfileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    height_cm: Optional[float] = None
    weight_kg: Optional[float] = None
    bmi: Optional[float] = None
    body_fat: Optional[float] = None
    target_weight: Optional[float] = None
    activity_level: Optional[str] = None
    goal: Optional[str] = None


class AllergyOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str
    severity: str


class DietaryPreferenceOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str


class HealthConditionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str
    status: str


class BodyMetricOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    record_date: date
    weight_kg: Optional[float] = None
    body_fat: Optional[float] = None
    bmi: Optional[float] = None
    blood_pressure: Optional[str] = None
    blood_glucose: Optional[float] = None


class NutritionTargetOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    calories: Optional[float] = None
    protein: Optional[float] = None
    carbs: Optional[float] = None
    fat: Optional[float] = None
    fiber: Optional[float] = None
    water: Optional[float] = None


class ProfileResponse(BaseModel):
    profile: Optional[ProfileOut] = None
    allergies: List[AllergyOut] = []
    dietaryPreferences: List[DietaryPreferenceOut] = []
    healthConditions: List[HealthConditionOut] = []
    bodyMetrics: List[BodyMetricOut] = []
    nutritionTargets: Optional[NutritionTargetOut] = None


class WeeklyPlanMeal(BaseModel):
    name: Optional[str] = None
    calories: Optional[float] = None


class WeeklyPlanDayOut(BaseModel):
    day: str
    breakfast: Optional[WeeklyPlanMeal] = None
    lunch: Optional[WeeklyPlanMeal] = None
    dinner: Optional[WeeklyPlanMeal] = None


class WeeklyPlanResponse(BaseModel):
    week_start: Optional[date] = None
    target_calories: Optional[float] = None
    days: List[WeeklyPlanDayOut] = []


class ThemeRecipeOut(BaseModel):
    theme: str
    description: Optional[str] = None
    color: Optional[str] = None
    recipes: List[str] = []


class RecipeOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str
    description: Optional[str] = None
    calories: Optional[float] = None
    protein: Optional[float] = None
    carbs: Optional[float] = None
    fat: Optional[float] = None
    time_minutes: Optional[int] = None
    tags: List[str] = []
    steps: List[str] = []


class PantryItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str
    exp_date: Optional[str] = None
    status: Optional[str] = None


class PlanningResponse(BaseModel):
    weeklyPlan: Optional[WeeklyPlanResponse] = None
    themes: List[ThemeRecipeOut] = []
    pantry: List[PantryItemOut] = []
    aiRecipe: Optional[RecipeOut] = None


class WeeklyCaloriesOut(BaseModel):
    day: str
    calories: float
    target: float


class NutrientDistributionOut(BaseModel):
    name: str
    value: float
    fill: Optional[str] = None


class NutritionBalanceOut(BaseModel):
    nutrient: str
    score: float


class WeightTrendOut(BaseModel):
    date: str
    weight: float
    bp: Optional[float] = None


class FoodSafetyOut(BaseModel):
    name: str
    level: str
    reason: str


class PatternOut(BaseModel):
    type: str
    title: str
    description: str


class AnalysisReportOut(BaseModel):
    score: Optional[int] = None
    summary: Optional[str] = None
    details: Optional[List[dict]] = None
    insights: Optional[List[str]] = None


class AnalysisResponse(BaseModel):
    weeklyCalories: List[WeeklyCaloriesOut] = []
    nutrientDistribution: List[NutrientDistributionOut] = []
    nutritionBalance: List[NutritionBalanceOut] = []
    weightTrend: List[WeightTrendOut] = []
    foodSafety: List[FoodSafetyOut] = []
    patterns: List[PatternOut] = []
    report: Optional[AnalysisReportOut] = None


class ScanIngredientOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    name: str
    explanation: Optional[str] = None
    level: str


class ScanWarningOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    warning_type: str
    message: str


class ScanResultOut(BaseModel):
    product_name: str
    score: int
    nutrition: Optional[dict] = None
    personal_note: Optional[str] = None
    ingredients: List[ScanIngredientOut] = []
    warnings: List[ScanWarningOut] = []


class RecentScanOut(BaseModel):
    name: str
    score: int
    time: Optional[str] = None


class ScannerResponse(BaseModel):
    result: Optional[ScanResultOut] = None
    recent: List[RecentScanOut] = []


class ChatMessageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    role: str
    content: str


class ChatMessagesResponse(BaseModel):
    messages: List[ChatMessageOut] = []


class ChatSendRequest(BaseModel):
    user_id: int
    content: str


class SuggestedTopicOut(BaseModel):
    label: str
    color: Optional[str] = None


class SuggestedTopicsResponse(BaseModel):
    topics: List[SuggestedTopicOut] = []


from pydantic import BaseModel
from typing import List, Optional
from datetime import date

# 1. 每一个食物项的格式
class MealItemSchema(BaseModel):
    food_name: str
    amount: str
    calories: float
    protein: float
    carbs: float
    fat: float

    class Config:
        from_attributes = True

# 2. 整个餐次的格式（包含多个食物项）
class MealSchema(BaseModel):
    meal_type: str # 早餐, 午餐...
    meal_time: str # 如 "07:30"
    log_date: date
    items: List[MealItemSchema] # 嵌套的食物列表

    class Config:
        from_attributes = True


# backend/app/schemas.py
from pydantic import BaseModel
from typing import List, Optional

class AllergySchema(BaseModel):
    name: str
    severity: str

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    height: Optional[float] = None
    weight: Optional[float] = None
    target_weight: Optional[float] = None
    goal: Optional[str] = None
    # 关键：处理数组类型
    allergies: Optional[List[AllergySchema]] = None
    dietary_preferences: Optional[List[str]] = None