from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from groq import Groq
from dotenv import load_dotenv
import os
load_dotenv(dotenv_path=".env")

api_key = os.getenv("GROQ_API_KEY")
print("Loaded API Key:", api_key)  # Debugging line to check if the key is loaded

client = Groq(api_key=api_key)

app = Flask(__name__)
CORS(app)

# 🔹 Create DB and table
def init_db():
    conn = sqlite3.connect("expenses.db")
    c = conn.cursor()

    c.execute("""
        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            amount REAL,
            category TEXT
        )
    """)

    conn.commit()
    conn.close()

init_db()

# 🔹 GET expenses
@app.route("/expenses", methods=["GET"])
def get_expenses():
    conn = sqlite3.connect("expenses.db")
    c = conn.cursor()

    c.execute("SELECT id, name, amount, category FROM expenses")
    rows = c.fetchall()

    conn.close()

    expenses = []
    for row in rows:
        expenses.append({
            "id": row[0],
            "name": row[1],
            "amount": row[2],
            "category": row[3]
        })

    return jsonify(expenses)

# 🔹 POST expense
@app.route("/expenses", methods=["POST"])
def add_expense():
    data = request.json

    conn = sqlite3.connect("expenses.db")
    c = conn.cursor()

    c.execute(
        "INSERT INTO expenses (name, amount, category) VALUES (?, ?, ?)",
        (data["name"], data["amount"], data["category"])
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "added"}), 201

@app.route("/expenses/<int:id>", methods=["DELETE"])
def delete_expense(id):
    conn = sqlite3.connect("expenses.db")
    c = conn.cursor()

    c.execute("DELETE FROM expenses WHERE id = ?", (id,))

    conn.commit()
    conn.close()

    return jsonify({"message": "deleted"}), 200

@app.route("/analyze", methods=["POST"])
def analyze_expenses():
    try:
        data = request.json
        expenses = data.get("expenses", [])

        summary = ""
        for exp in expenses:
            summary += f"{exp['name']} - {exp['amount']} in {exp['category']}\n"

        prompt = f"""
        These are my expenses in Indian Rupees (INR):
        {summary}

        Important context:
        - I have a LOW budget
        - My expenses are already basic and necessary
        - Do NOT give obvious advice like "pay rent on time"
        - Do NOT over-explain

        Your task:
        Give 3-4 VERY SHORT, practical suggestions to optimize spending.

        Rules:
        -If the budget is already low based on the genZ standards, say "Your spending looks optimized already!"
        - Each point must be 1 line only
        - Focus on small realistic improvements
        - Be specific (not generic)
        - Keep tone simple and helpful
        -If you don't have any advice, say "Your spending looks optimized already!"

        Example:
        - Try limiting eating out to once a week
        - Track small daily expenses like snacks

        Output format:
        - Point 1
        - Point 2
        - Point 3
        """
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
        )

        advice = response.choices[0].message.content

        return jsonify({"advice": advice})

    except Exception as e:
        return jsonify({"error": str(e)}), 500




if __name__ == "__main__":
    app.run(debug=True)