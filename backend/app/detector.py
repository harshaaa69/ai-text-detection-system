import re
import math
from typing import List, Dict


AI_STYLE_PHRASES = [
    "it is important to note",
    "in today's digital world",
    "in the modern world",
    "plays a crucial role",
    "plays an important role",
    "significant impact",
    "seamless experience",
    "comprehensive solution",
    "enhance productivity",
    "unlock the potential",
    "leverage technology",
    "rapidly evolving",
    "transforming the way",
    "furthermore",
    "moreover",
    "additionally",
    "in conclusion",
    "overall",
    "optimize operations",
    "ai-powered systems",
    "decision-making",
    "enhancing productivity",
    "digital experiences",
]

FORMAL_AI_WORDS = [
    "transforming",
    "enhancing",
    "improving",
    "optimize",
    "efficiently",
    "comprehensive",
    "seamless",
    "productivity",
    "crucial",
    "significant",
    "innovation",
    "automated",
    "intelligent",
    "organizations",
    "operations",
]

HUMAN_STYLE_SIGNALS = [
    "i think",
    "i feel",
    "from my side",
    "to be honest",
    "honestly",
    "maybe",
    "kind of",
    "sort of",
    "personally",
    "in my opinion",
    "i noticed",
    "i tried",
    "i was",
    "we had",
    "we did",
    "my experience",
    "not fully sure",
]


def split_sentences(text: str) -> List[str]:
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    return [sentence.strip() for sentence in sentences if sentence.strip()]


def get_words(text: str) -> List[str]:
    return re.findall(r"\b[a-zA-Z']+\b", text.lower())


def sentence_length_variation(sentences: List[str]) -> float:
    lengths = [len(get_words(sentence)) for sentence in sentences if sentence.strip()]

    if len(lengths) <= 1:
        return 0

    average = sum(lengths) / len(lengths)
    variance = sum((length - average) ** 2 for length in lengths) / len(lengths)

    return math.sqrt(variance)


def repeated_start_score(sentences: List[str]) -> int:
    starts = []

    for sentence in sentences:
        words = get_words(sentence)
        if words:
            starts.append(words[0])

    if len(starts) < 4:
        return 0

    repeated = len(starts) - len(set(starts))
    return repeated


def detect_suspicious_sentences(sentences: List[str]) -> List[str]:
    suspicious = []

    for sentence in sentences:
        lower_sentence = sentence.lower()
        words = get_words(sentence)

        phrase_count = sum(1 for phrase in AI_STYLE_PHRASES if phrase in lower_sentence)
        formal_word_count = sum(1 for word in FORMAL_AI_WORDS if word in lower_sentence)

        has_ai_phrase = phrase_count >= 1
        too_long_and_smooth = len(words) > 26
        too_formal = formal_word_count >= 2 and len(words) > 12

        if has_ai_phrase or too_long_and_smooth or too_formal:
            suspicious.append(sentence)

    return suspicious[:5]


def calculate_ai_probability(text: str) -> Dict:
    clean_text = text.strip()
    words = get_words(clean_text)
    sentences = split_sentences(clean_text)

    word_count = len(words)
    sentence_count = len(sentences)

    if word_count < 10:
        return {
            "ai_probability": 10.0,
            "result_label": "Mostly Human-Written",
            "suspicious_sentences": [],
            "explanation": "The text is very short, so it is not strongly judged as AI-generated.",
        }

    lower_text = clean_text.lower()

    unique_words = set(words)
    unique_ratio = len(unique_words) / word_count

    avg_sentence_length = word_count / max(sentence_count, 1)
    variation = sentence_length_variation(sentences)

    ai_phrase_matches = [phrase for phrase in AI_STYLE_PHRASES if phrase in lower_text]
    human_signal_matches = [phrase for phrase in HUMAN_STYLE_SIGNALS if phrase in lower_text]
    formal_word_matches = [word for word in FORMAL_AI_WORDS if word in lower_text]

    repeated_starts = repeated_start_score(sentences)

    score = 20

    if avg_sentence_length > 26:
        score += 16
    elif avg_sentence_length > 20:
        score += 10
    elif avg_sentence_length > 14:
        score += 6

    if variation < 4 and sentence_count >= 4:
        score += 12
    elif variation < 7 and sentence_count >= 4:
        score += 7

    if unique_ratio < 0.45:
        score += 10
    elif unique_ratio < 0.55:
        score += 6

    score += min(len(ai_phrase_matches) * 9, 36)
    score += min(len(formal_word_matches) * 3, 18)

    if len(ai_phrase_matches) >= 4:
        score += 14
    elif len(ai_phrase_matches) >= 2:
        score += 8

    if len(formal_word_matches) >= 6:
        score += 10
    elif len(formal_word_matches) >= 3:
        score += 5

    if repeated_starts >= 3:
        score += 8
    elif repeated_starts >= 2:
        score += 4

    if len(human_signal_matches) >= 3:
        score -= 18
    elif len(human_signal_matches) >= 1:
        score -= 9

    if variation > 10:
        score -= 6

    if unique_ratio > 0.72 and len(ai_phrase_matches) < 2:
        score -= 6

    if word_count < 45 and len(ai_phrase_matches) < 3:
        score -= 8

    score = max(5, min(score, 94))
    suspicious_sentences = detect_suspicious_sentences(sentences)

    if score < 40:
        result_label = "Mostly Human-Written"
        explanation = (
            "The text has natural variation and does not strongly match common AI-generated writing patterns."
        )
    elif score < 65:
        result_label = "Possibly AI-Written"
        explanation = (
            "The text shows some structured, polished, or formal writing patterns commonly found in AI-generated content."
        )
    else:
        result_label = "Likely AI-Written"
        explanation = (
            "The text contains multiple polished, formal, repetitive, or highly structured patterns that are commonly seen in AI-generated writing."
        )

    return {
        "ai_probability": round(score, 2),
        "result_label": result_label,
        "suspicious_sentences": suspicious_sentences,
        "explanation": explanation,
    }