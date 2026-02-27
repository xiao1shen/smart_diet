from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import models, database
from app.database import engine
# 导入所有需要的 endpoint 模块
from .api.endpoints import records, analysis, planning,profile,setting,goals


# 创建数据库表
models.Base.metadata.create_all(bind=engine)
app = FastAPI(title="Smart Diet API")

# CORS 配置
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 自动创建数据库表（如果 models.py 已更新，建议先手动 DROP 旧表）
models.Base.metadata.create_all(bind=database.engine)

# --- 路由挂载区 ---

# 1. 记录模块
app.include_router(records.router, prefix="/api/records", tags=["records"])

# 2. 分析模块 (解决 Analysis 页面获取数据失败)
app.include_router(analysis.router, prefix="/api/analysis", tags=["analysis"])

# 3. 计划模块 (解决 Planning 页面 map 报错)
app.include_router(planning.router, prefix="/api/planning", tags=["planning"])

# 3. 健康档案模块
app.include_router(profile.router, prefix="/api/profile", tags=["profile"])

#设置模板
app.include_router(setting.router, prefix="/api/setting", tags=["setting"])

app.include_router(goals.router, prefix="/api/goals", tags=["goals"])
@app.get("/")
async def root():
    return {"message": "API is running"}