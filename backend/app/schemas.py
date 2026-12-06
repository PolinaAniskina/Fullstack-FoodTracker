from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

# --- Схемы для User ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    target_calories: int
    class Config:
        from_attributes = True # Позволяет Pydantic читать данные из моделей SQLAlchemy

# --- Схемы для Meal ---
class MealCreate(BaseModel):
    title: str
    calories: float
    protein: float = 0
    fat: float = 0
    carbs: float = 0
    image_url: Optional[str] = None

class MealResponse(MealCreate):
    id: int
    user_id: int
    created_at: datetime
    class Config:
        from_attributes = True

class MealUpdate(BaseModel):
    title: Optional[str] = None
    calories: Optional[float] = None
    protein: Optional[float] = None
    fat: Optional[float] = None
    carbs: Optional[float] = None
    image_url: Optional[str] = None