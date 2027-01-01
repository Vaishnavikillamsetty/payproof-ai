from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker

from app.config import settings



def with_driver(url: str) -> str:
    """Hosts hand out postgres:// or postgresql:// addresses. This project uses the psycopg 3 driver."""
    for prefix in ("postgres://", "postgresql://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url[len(prefix):]
    return url


# A dropped connection is replaced, and an unreachable database fails within seconds
engine = create_engine(
    with_driver(settings.database_url),
    pool_pre_ping=True,
    connect_args={"connect_timeout": 8},
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
