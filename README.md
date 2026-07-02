# 🤖 InterviewAI — DSA Mock Interview Platform

A full-stack AI-powered mock interview platform built with React + Node.js + Google Gemini.
Practice DSA interviews with a real AI interviewer and get detailed performance reports.

---

## 🚀 Quick Start

### Step 1 — Get FREE Gemini API Key
1. Go to https://aistudio.google.com/app/apikey
2. Click **Create API Key**
3. Copy the key (starts with `AIza...`)

### Step 2 — Install dependencies
```bash
npm install
npm run install:all
```

### Step 3 — Set up environment
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and add your key:
```
GEMINI_API_KEY=AIza_your_key_here
PORT=5002
```

### Step 4 — Run the project
```bash
cd ..
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5002

---

## 📁 Project Structure

```
mock-interview/
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── Home.jsx        ← Landing page
│       │   ├── Setup.jsx       ← Difficulty + topic selection
│       │   ├── Interview.jsx   ← Chat with AI interviewer
│       │   └── Report.jsx      ← Final scorecard
│       └── index.css
├── backend/
│   ├── server.js               ← Express + Gemini API
│   └── .env.example
└── package.json
```

---

## 🌐 Deploy

### Frontend → Vercel
1. Push to GitHub
2. Import to vercel.com → Root Directory: `frontend`
3. Add env variable: `VITE_API_URL=https://your-backend.onrender.com`

### Backend → Render
1. New Web Service → Root Directory: `backend`
2. Add env variable: `GEMINI_API_KEY=your_key`

---

## ✨ Features

- 🤖 AI interviewer powered by Google Gemini 1.5 Flash
- 💬 Natural chat interface with markdown support
- 📊 Difficulty levels: Easy, Medium, Hard, Custom
- ⏱ Session timer and exchange counter
- 📈 Detailed report: 4 scores + strengths + improvements + study topics
- 🎯 Verdict: Strong Hire / Hire / No Hire
- 🔒 Rate limiting and error handling
