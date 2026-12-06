from sqlalchemy.orm import Session
from app import models, schemas

# --- Операции для User ---
def create_user(db: Session, user: schemas.UserCreate):
    # В будущем здесь будет хеширование пароля, пока просто сохраняем
    db_user = models.User(email=user.email, hashed_password=user.password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

# --- Операции для Meal ---
def create_meal(db: Session, meal: schemas.MealCreate, user_id: int):
    db_meal = models.Meal(**meal.dict(), user_id=user_id)
    db.add(db_meal)
    db.commit()
    db.refresh(db_meal)
    return db_meal

def get_meals_by_user(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.Meal).filter(models.Meal.user_id == user_id).offset(skip).limit(limit).all()

def delete_meal(db: Session, meal_id: int):
    db_meal = db.query(models.Meal).filter(models.Meal.id == meal_id).first()
    if db_meal:
        db.delete(db_meal)
        db.commit()
    return db_meal

def update_meal(db: Session, meal_id: int, meal_update: schemas.MealUpdate):
    db_meal = db.query(models.Meal).filter(models.Meal.id == meal_id).first()
    if not db_meal:
        return None
    
    # exclude_unset=True берет только те поля, которые явно передал пользователь
    update_data = meal_update.model_dump(exclude_unset=True) 
    
    for key, value in update_data.items():
        setattr(db_meal, key, value) # setattr(obj, 'title', 'Новое имя') -> obj.title = 'Новое имя'
    
    db.commit()
    db.refresh(db_meal)
    return db_meal