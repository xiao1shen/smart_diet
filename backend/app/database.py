from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# 格式: mysql+pymysql://用户名:密码@主机:端口/数据库名
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://root:cyx0902%40@localhost:3306/smart_diet"

# 创建引擎
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# 创建会话工厂，以后代码里通过这个 session 操作数据库
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 所有数据库模型的基类
Base = declarative_base()

# 依赖项：每个请求都会获得一个独立的数据库连接，处理完自动关闭
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()