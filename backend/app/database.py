from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Define the database URL for SQLite.
# The database file will be named `sql_app.db` in the same directory.
SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"

# Create the SQLAlchemy engine.
# `connect_args` is needed only for SQLite to allow multi-threaded interaction.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# Create a SessionLocal class, which will be a factory for new Session objects.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create a Base class for our models to inherit from.
Base = declarative_base()

# Dependency to get a DB session. This will be used in API endpoints.
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()