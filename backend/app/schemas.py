from pydantic import BaseModel, EmailStr
from typing import List, Optional

# NEW: Schema for a single product image
class ProductImageBase(BaseModel):
    url: str

class ProductImage(ProductImageBase):
    id: int
    product_id: int
    class Config:
        from_attributes = True

# Product schemas now include a list of image URLs
class ProductBase(BaseModel):
    title: str
    description: Optional[str] = None
    price: float
    category: str

class ProductCreate(ProductBase):
    image_urls: List[str] = [] # Expect a list of URLs

class Product(ProductBase):
    id: int
    owner_id: int
    images: List[ProductImage] = [] # Return a list of image objects
    class Config:
        from_attributes = True

# NEW: Schema for the contact form
class ContactForm(BaseModel):
    name: str
    email: EmailStr
    message: str

# User schemas remain mostly the same
class UserBase(BaseModel):
    email: EmailStr
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    products: List[Product] = []
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str