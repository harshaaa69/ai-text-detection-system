# AI Text Detection System

AI Text Detection System is a full-stack web application that checks whether a given text looks human-written or AI-generated based on writing patterns.

The user enters text into a textarea, and the system analyzes the content to display an AI probability score, result label, suspicious sentence highlights and a simple explanation.

This project is designed as an academic-level web application using React, FastAPI and SQLite.

## Features

- User can enter text directly in a textarea
- System checks whether the text looks human-written or AI-generated
- Displays AI probability score
- Shows result label such as Mostly Human-Written, Possibly AI-Written or Likely AI-Written
- Highlights suspicious sentences
- Provides a simple explanation of the result
- Stores detection history in SQLite database
- Allows users to view recent detection history
- Allows users to reuse previous text
- Allows users to clear detection history

## Tech Stack

### Frontend

- React
- Vite
- Axios
- CSS

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite
- Uvicorn

## Project Structure

```text
AI-TEXT-DETECTION-SYSTEM/
│
├── backend/
│   ├── app/
│   │   ├── database.py
│   │   ├── detector.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── schemas.py
│   │
│   ├── ai_text_detection.db
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## How the System Works

1. User enters or pastes text into the textarea.
2. Frontend sends the text to the FastAPI backend.
3. Backend analyzes the text using writing-pattern based logic.
4. System calculates an AI probability score.
5. System identifies suspicious sentences.
6. Result is saved in SQLite database.
7. Frontend displays the result, score, explanation and highlighted text.

## Important Note

This system is a probability-based AI text detection tool.

AI text detection cannot be 100% accurate. Human-written formal text may sometimes look AI-generated, and AI-generated text may sometimes look human-written.

So, the result should be treated as an estimated writing-pattern analysis, not as final proof.

## Backend API Endpoints

### Home Endpoint

```text
GET /
```

Used to check whether the backend is running.

### Detect Text

```text
POST /detect
```

Request body:

```json
{
  "text": "Enter your text here"
}
```

Response:

```json
{
  "ai_probability": 62.0,
  "result_label": "Possibly AI-Written",
  "suspicious_sentences": [],
  "explanation": "The text shows some structured, polished, or formal writing patterns commonly found in AI-generated content."
}
```

### View Detection History

```text
GET /history
```

Returns previously analyzed text records from SQLite database.

### Clear Detection History

```text
DELETE /history/clear
```

Deletes all saved records from SQLite database.

## How to Run on macOS

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-text-detection-system
```

### 2. Run Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend will run at:

```text
http://127.0.0.1:8000
```

FastAPI docs will be available at:

```text
http://127.0.0.1:8000/docs
```

### 3. Run Frontend

Open a new terminal from the project root folder.

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

## How to Run on Windows

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-text-detection-system
```

### 2. Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend will run at:

```text
http://127.0.0.1:8000
```

FastAPI docs will be available at:

```text
http://127.0.0.1:8000/docs
```

### 3. Run Frontend

Open a new terminal from the project root folder.

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

## SQLite Database

This project uses SQLite for storing detection history.

Database file:

```text
backend/ai_text_detection.db
```

This database file is included in the project so that the project can run with an existing database structure.

If the database file is deleted, it will be created again automatically when the backend starts.

## Sample Text for Testing

### Human-Written Style Text

```text
Today I tried to explain this topic in my own words. I may not use very perfect sentences, but my main idea is simple. Students should first understand the basic concept and then slowly practice it with small examples. From my side, this method works better because it gives confidence before moving to difficult tasks.
```

Expected output:

```text
Mostly Human-Written
```

### AI-Written Style Text

```text
Artificial intelligence is transforming the way individuals learn, work, and communicate in today's digital world. It plays a crucial role in enhancing productivity, improving decision-making, and creating seamless digital experiences. Furthermore, AI-powered systems provide comprehensive solutions that help organizations optimize operations efficiently and achieve significant growth.
```

Expected output:

```text
Likely AI-Written
```

## Common Issues and Fixes

### Backend is not running

Make sure backend is started using:

```bash
uvicorn app.main:app --reload
```

### Frontend cannot connect to backend

Make sure backend is running at:

```text
http://127.0.0.1:8000
```

### npm run dev not working

Run:

```bash
npm install
npm run dev
```

### Python packages missing

Run:

```bash
pip install -r requirements.txt
```

## GitHub Notes

The following files and folders should not be pushed to GitHub:

```text
backend/.venv
frontend/node_modules
frontend/dist
__pycache__
.DS_Store
```

The SQLite database file can be pushed because this project intentionally keeps:

```text
backend/ai_text_detection.db
```

## Final Project Status

The project includes:

- React frontend
- FastAPI backend
- SQLite database
- AI probability score
- Suspicious sentence highlighting
- Simple explanation
- Detection history
- Clear history option
- macOS and Windows setup instructions

## Project Name

AI Text Detection System