from pydantic import BaseModel
from typing import List

class TextRequest(BaseModel):
    text: str

class DetectionResponse(BaseModel):
    ai_probability: float
    result_label: str
    suspicious_sentences: List[str]
    explanation: str