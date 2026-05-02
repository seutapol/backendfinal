# Funding Aggregator — Толық жоба

Frontend (React + Vite) + Backend (Node.js + Express) + MongoDB

## 🚀 Іске қосу

```bash
# 1. Docker Compose іске қосу
docker compose up --build

# 2. Тест деректерін толтыру (жаңа терминалда)
docker exec funding_backend node src/seed/seed.js
```

## 🌐 Мекенжайлар

| Қызмет    | URL                        |
|-----------|----------------------------|
| Frontend  | http://localhost:3000      |
| Backend   | http://localhost:5000/api  |
| MongoDB   | mongodb://localhost:27017  |

## 🔑 Тест аккаунттары

| Рөл       | Email               | Құпиясөз |
|-----------|---------------------|----------|
| Әкімші    | admin@funding.kz    | admin123 |
| Қолданушы | user@funding.kz     | user123  |

## 📁 Құрылым

```
funding-aggregator/
├── backend/          # Node.js + Express + MongoDB
├── frontend/         # React + Vite + Tailwind
└── docker-compose.yml
```
