from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    target_calories = Column(Integer, default=2000) # Дневная норма

    # Связь с таблицей Meal
    meals = relationship("Meal", back_populates="owner", cascade="all, delete-orphan")

class Meal(Base):
    __tablename__ = "meals"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    calories = Column(Float, nullable=False)
    protein = Column(Float, default=0)
    fat = Column(Float, default=0)
    carbs = Column(Float, default=0)
    image_url = Column(String, nullable=True) # Ссылка на фото
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Внешний ключ (Foreign Key) на пользователя
    user_id = Column(Integer, ForeignKey("users.id"))
    
    owner = relationship("User", back_populates="meals")