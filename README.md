# 🚀 AI Model Serving Platform

A full-stack AI application that serves multiple Hugging Face transformer models using FastAPI and React (Vite).

This project demonstrates end-to-end AI application development including backend APIs, frontend integration, model inference, and deployment.

---

# 📌 Features

✅ Sentiment Analysis  
✅ Text Summarization  
✅ Multiple FastAPI Endpoints  
✅ React Frontend using Vite  
✅ Raw CSS Styling  
✅ Hugging Face Transformers Integration  
✅ Frontend ↔ Backend API Communication  
✅ Full Stack AI Application  
✅ Deployment Ready  

---

# 🏗️ Project Architecture

React Frontend (Vite)
        |
        | Axios API Calls
        v
FastAPI Backend
        |
        | Hugging Face Transformers
        v
AI Models

---

# 🧠 AI Models Used

| Feature | Model |
|---|---|
| Sentiment Analysis | DistilBERT |
| Text Summarization | GPT-2 / Transformers Pipeline |

---

# 📂 Folder Structure

ai-model-serving-project/

│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── venv/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │
│   ├── package.json
│   ├── vite.config.js
│
├── .gitignore
└── README.md

---

# ⚙️ Tech Stack

## Frontend
- React
- Vite
- Axios
- CSS

## Backend
- FastAPI
- Python
- Transformers
- Torch

## AI
- Hugging Face Transformers

---

# 🔌 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Backend health check |
| `/sentiment` | POST | Sentiment analysis |
| `/summarize` | POST | Text summarization |

---

# 📦 Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-model-serving-project.git
