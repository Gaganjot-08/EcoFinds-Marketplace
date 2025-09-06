from sqlalchemy.orm import Session
from . import models, schemas
from .auth import get_password_hash

# --- User CRUD Functions ---

def get_user_by_email(db: Session, email: str):
    """
    Fetches a single user from the database by their email address.
    This function is essential for the login process.
    """
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    """Creates a new user in the database with a hashed password."""
    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        email=user.email,
        username=user.username,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# --- Other CRUD functions for products ---
def get_products(db: Session, category: str = None, search: str = None):
    """Fetches all products, with optional filters."""
    query = db.query(models.Product)
    if category:
        query = query.filter(models.Product.category.ilike(f"%{category}%"))
    if search:
        query = query.filter(models.Product.title.contains(search))
    return query.all()

# (The rest of your product-related CRUD functions would go here)