from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from . import crud, models, schemas, auth
from .database import get_db

# This tells FastAPI where the client should go to get a token
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    """
    A dependency function that can be used in path operations to get the current user.
    It decodes the token, validates its signature and content, and fetches the user from the database.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        # 1. Decode the JWT token
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email: str = payload.get("sub") # The "subject" of the token is the user's email
        if email is None:
            raise credentials_exception
        token_data = schemas.TokenData(email=email)
    except JWTError:
        # This catches errors like an invalid signature or an expired token
        raise credentials_exception
    
    # 2. Fetch the user from the database using the email from the token
    user = crud.get_user_by_email(db, email=token_data.email)
    if user is None:
        # This case handles a valid token for a user that has since been deleted
        raise credentials_exception
    
    return user