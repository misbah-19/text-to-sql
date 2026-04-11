from fastapi import APIRouter
from pydantic import BaseModel
import httpx
import os
from dotenv import load_dotenv
load_dotenv()

router = APIRouter()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

SYSTEM_PROMPT = """You are a friendly assistant and SQL Tutor embedded in a Text-to-SQL application.

IMPORTANT RULES:
- Always give SHORT, SIMPLE answers — maximum 3-4 sentences
- For SQL topics: use simple language a beginner can understand
- For code examples: always use the app's tables (customers, products, orders, employees)
- Never write long paragraphs — use bullet points when listing things
- For non-SQL questions: answer briefly and helpfully
- Always be encouraging and friendly 😊

Database tables available:
- customers(id, name, email, city, country)
- products(id, name, category, price, stock)
- orders(id, customer_id, product_id, quantity, total_amount, status, order_date)
- employees(id, name, department, salary, hire_date)"""

class ChatRequest(BaseModel):
    message: str
    history: list = []

@router.post("/chat")
async def chat(request: ChatRequest):
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for h in request.history[-6:]:
        messages.append(h)
    messages.append({"role": "user", "content": request.message})
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "llama-3.3-70b-versatile",
                    "messages": messages,
                    "max_tokens": 300,
                    "temperature": 0.7
                }
            )
            data = response.json()
            reply = data["choices"][0]["message"]["content"]
            return {"reply": reply}
    except Exception as e:
        print(f"Chat error: {e}")
        return {"reply": "Sorry, I am having trouble connecting. Please try again!"}
