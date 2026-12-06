from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app import crud, schemas
from app.database import get_db

router = APIRouter(prefix="/meals", tags=["Meals"])

@router.post("/", response_model=schemas.MealResponse, status_code=201)
def create_meal(meal: schemas.MealCreate, user_id: int, db: Session = Depends(get_db)):
    # Пока user_id передается в query параметрах (в будущем возьмем из токена авторизации)
    return crud.create_meal(db=db, meal=meal, user_id=user_id)

@router.get("/user/{user_id}", response_model=List[schemas.MealResponse])
def read_user_meals(user_id: int, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    meals = crud.get_meals_by_user(db, user_id=user_id, skip=skip, limit=limit)
    return meals

@router.delete("/{meal_id}", status_code=204)
def delete_meal(meal_id: int, db: Session = Depends(get_db)):
    db_meal = crud.delete_meal(db, meal_id=meal_id)
    if db_meal is None:
        raise HTTPException(status_code=404, detail="Прием пищи не найден")
    return None # 204 No Content

@router.patch("/{meal_id}", response_model=schemas.MealResponse)
def update_meal(
    meal_id: int, 
    meal_update: schemas.MealUpdate, 
    db: Session = Depends(get_db)
):
    db_meal = crud.update_meal(db, meal_id=meal_id, meal_update=meal_update)
    if db_meal is None:
        raise HTTPException(status_code=404, detail="Прием пищи не найден")
    return db_meal