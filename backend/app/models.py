from datetime import datetime
from zoneinfo import ZoneInfo

from sqlalchemy import Column, DateTime, Float, Integer, String, Text

from app.database import Base


def get_india_time():
    return datetime.now(ZoneInfo("Asia/Kolkata")).replace(tzinfo=None)


class DetectionHistory(Base):
    __tablename__ = "detection_history"

    id = Column(Integer, primary_key=True, index=True)
    input_text = Column(Text, nullable=False)
    ai_probability = Column(Float, nullable=False)
    result_label = Column(String(50), nullable=False)
    suspicious_sentences = Column(Text, nullable=True)
    explanation = Column(Text, nullable=False)
    created_at = Column(DateTime, default=get_india_time)