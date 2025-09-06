import os
import shutil
import uuid
from datetime import timedelta
from typing import List

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, File, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.staticfiles import StaticFiles
from fastapi_mail import ConnectionConfig, FastMail, MessageSchema, MessageType
from pydantic import EmailStr
from sqlalchemy.orm import Session

# Import all local modules for the application
from . import auth, crud, deps, models, schemas
from .database import engine, get_db

# Load environment variables (like email credentials) from the .env file
load_dotenv()
# Create the database tables based on the models
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="EcoFinds API")

# Serve static files (like uploaded images) from the 'static' directory
app.mount("/static", StaticFiles(directory="static"), name="static")

# Configure CORS to allow the frontend (at localhost:3000) to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- This is the critical login endpoint ---
@app.post("/token", response_model=schemas.Token)
async def login_for_access_token(db: Session = Depends(get_db), form_data: OAuth2PasswordRequestForm = Depends()):
    # 1. Find the user in the database by their email (which is sent as 'username' by the form)
    user = crud.get_user_by_email(db, email=form_data.username)

    # 2. If the user doesn't exist or the password is incorrect, raise an error
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 3. If credentials are correct, create a JWT access token
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    # 4. Return the token to the frontend
    return {"access_token": access_token, "token_type": "bearer"}

# --- Endpoint for creating a new user (Signup) ---
@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")
    return crud.create_user(db=db, user=user)

# --- Endpoint to get the currently logged-in user's details ---
@app.get("/users/me/", response_model=schemas.User)
async def read_current_user(current_user: models.User = Depends(deps.get_current_user)):
    return current_user

# (The rest of your endpoints for products, images, contact, etc., would go here)