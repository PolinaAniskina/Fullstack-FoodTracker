from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import users, meals

# Создаем таблицы в БД при запуске
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Food Tracker API", version="1.0")

# Настройка CORS, чтобы фронтенд (React) мог делать запросы
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # Адрес Vite-фронтенда
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Подключаем роутеры
app.include_router(users.router)
app.include_router(meals.router)

@app.get("/")
def root():
    return {"message": "Добро пожаловать в API Food Tracker"}