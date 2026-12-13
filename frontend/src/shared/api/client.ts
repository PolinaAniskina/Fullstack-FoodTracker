import axios from 'axios';

// Базовый URL FastAPI (по умолчанию uvicorn запускается на 8000 порту)
export const apiClient = axios.create({
    baseURL: 'http://127.0.0.1:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});