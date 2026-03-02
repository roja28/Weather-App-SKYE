# 🌤️ SKYE — Weather App

Weather app dengan backend Node.js/Express. API key tersimpan aman di server, tidak terekspos ke browser.

## 📁 Struktur Project

```
weather-app/
├── server.js          # Backend Express
├── package.json
├── .env.example       # Template environment variables
├── .env               # ← Buat file ini sendiri (jangan di-commit!)
└── public/
    └── index.html     # Frontend
```

## 🚀 Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Setup API Key
Daftar gratis di [openweathermap.org](https://openweathermap.org) → My API Keys

Buat file `.env` di root project:
```
OPENWEATHER_API_KEY=isi_api_key_kamu_disini
PORT=3000
```

### 3. Jalankan server
```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

### 4. Buka browser
```
http://localhost:3000
```

---

## ☁️ Deploy ke Railway / Render (Gratis)

### Railway
1. Push project ke GitHub
2. Buka [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Tambahkan environment variable `OPENWEATHER_API_KEY` di Settings → Variables
4. Done! Railway otomatis detect `npm start`

### Render
1. Push project ke GitHub
2. Buka [render.com](https://render.com) → New Web Service
3. Hubungkan repo → Build Command: `npm install` → Start Command: `npm start`
4. Tambahkan environment variable `OPENWEATHER_API_KEY`
5. Deploy!

---

## 🔒 Keamanan

- API key **tidak pernah** dikirim ke browser
- Frontend hanya hit `/api/weather` di server sendiri
- Jangan pernah commit file `.env` ke GitHub (sudah ada di `.gitignore`)

## 📦 Tech Stack

- **Backend**: Node.js + Express
- **API**: OpenWeatherMap (free tier)
- **Frontend**: Vanilla HTML/CSS/JS
- **Font**: Syne + Space Mono
