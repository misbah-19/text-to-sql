from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "sqlite:///./texttosql.db"

engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def execute_raw_sql(sql: str, params: dict = None):
    with engine.connect() as connection:
        if params is None:
            params = {}
        result = connection.execute(text(sql), params)
        if result.returns_rows:
            return result.keys(), result.fetchall()
        return None, None

def init_db():
    Base.metadata.create_all(bind=engine)
