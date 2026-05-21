from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import json

from app.database import Base, engine, SessionLocal
from app.models import DetectionHistory
from app.schemas import TextRequest, DetectionResponse
from app.detector import calculate_ai_probability

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Text Detection System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@app.get("/")
def home():
    return {"message": "AI Text Detection System Backend Running"}


@app.post("/detect", response_model=DetectionResponse)
def detect_text(request: TextRequest, db: Session = Depends(get_db)):
    text = request.text.strip()

    if not text:
        raise HTTPException(status_code=400, detail="Text input cannot be empty.")

    word_count = len(text.split())

    if word_count < 10:
        raise HTTPException(
            status_code=400,
            detail="Please enter at least 10 words for better analysis.",
        )

    result = calculate_ai_probability(text)

    history = DetectionHistory(
        input_text=text,
        ai_probability=result["ai_probability"],
        result_label=result["result_label"],
        suspicious_sentences=json.dumps(result["suspicious_sentences"]),
        explanation=result["explanation"],
    )

    db.add(history)
    db.commit()

    return result


@app.get("/history")
def get_history(db: Session = Depends(get_db)):
    records = db.query(DetectionHistory).order_by(DetectionHistory.id.desc()).all()

    return [
        {
            "id": record.id,
            "input_text": record.input_text,
            "ai_probability": record.ai_probability,
            "result_label": record.result_label,
            "suspicious_sentences": json.loads(record.suspicious_sentences or "[]"),
            "explanation": record.explanation,
            "created_at": record.created_at,
        }
        for record in records
    ]


@app.delete("/history/clear")
def clear_history(db: Session = Depends(get_db)):
    db.query(DetectionHistory).delete()
    db.commit()

    return {"message": "Detection history cleared successfully"}