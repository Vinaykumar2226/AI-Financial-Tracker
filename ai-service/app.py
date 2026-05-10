from difflib import get_close_matches
from flask import Flask, request, jsonify
import json

app = Flask(__name__)

# 🔹 Load training data
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
file_path = os.path.join(BASE_DIR, "data", "training_data.json")

with open(file_path) as f:
    training_data = json.load(f)

# 🔹 Hinglish normalization
HINGLISH_MAP = {
    "khana": "food",
    "kharcha": "expense",
    "petrol": "fuel",
    "gaadi": "car",
    "auto": "rickshaw",
    "movie dekhna": "movie",
    "khareeda": "bought",
    "liya": "bought",
    "khaya": "food",
    "chai": "tea",
    "paisa": "money",
    "dost ke sath": "friends",
    "ghar ka rent": "rent",
    "bijli bill": "electricity bill",
    "paani bill": "water bill",
    "mobile recharge karaya": "mobile recharge"
}

# 🔹 Keywords
KEYWORDS = {
    "Food": ["swiggy", "zomato", "food", "pizza", "burger", "biryani", "chai"],
    "Travel": ["uber", "ola", "petrol", "fuel", "auto", "taxi", "bus", "train", "flight"],
    "Bills": ["bill", "electricity", "rent", "wifi", "recharge", "gas", "internet"],
    "Entertainment": ["movie", "netflix", "spotify", "game", "concert"],
    "Shopping": ["amazon", "flipkart", "shopping", "clothes", "buy", "purchase"]
}

# 🔹 Normalize text
def normalize_text(text):
    text = text.lower()
    for hinglish, eng in HINGLISH_MAP.items():
        if hinglish in text:
            text = text.replace(hinglish, eng)
    return text

# 🔹 Main categorize function
def categorize_text(text):
    text = normalize_text(text)

    # 1️⃣ Keyword match
    for category, words in KEYWORDS.items():
        if any(word in text for word in words):
            return category

    # 2️⃣ Direct match
    for item in training_data:
        if item["text"].lower() in text:
            return item["category"]

    # 3️⃣ Fuzzy match
    texts = [item["text"].lower() for item in training_data]
    matches = get_close_matches(text, texts, n=1, cutoff=0.5)

    if matches:
        for item in training_data:
            if item["text"].lower() == matches[0]:
                return item["category"]

    return "Others"

# 🔹 API route
@app.route("/categorize", methods=["POST"])
def categorize():
    data = request.get_json(silent=True) or {}
    text = data.get("text", "")

    category = categorize_text(text)

    return jsonify({
        "category": category
    })

# 🔹 Run server
if __name__ == "__main__":
    app.run(port=5000, debug=True)