import os
import json
import httpx
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3.2")

SYSTEM_PROMPT = """You are a SQL expert. Convert the user question to SQL.
Database tables:
- customers(id, name, email, city, country)
- products(id, name, category, price, stock)
- orders(id, customer_id, product_id, quantity, total_amount, status, order_date)
- employees(id, name, department, salary, hire_date)

Respond with ONLY a JSON object like this:
{"sql": "SELECT ...", "explanation": "plain english explanation"}
No markdown. No extra text. Just the JSON object."""


async def enhance_with_llm(user_query: str, rule_based_sql: str = None) -> dict:
    try:
        if GROQ_API_KEY:
            print(f"Using Groq API")
            return await _call_groq(user_query, rule_based_sql)
        else:
            print(f"Using Ollama")
            return await _call_ollama(user_query, rule_based_sql)
    except Exception as e:
        print(f"LLM error: {e}")
        return {"sql": rule_based_sql, "used_llm": False, "explanation": None}


async def _call_groq(user_query: str, rule_based_sql: str = None) -> dict:
    try:
        user_message = f"Question: {user_query}"
        if rule_based_sql:
            user_message += f"\nCurrent SQL attempt: {rule_based_sql}"

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "llama-3.3-70b-versatile",
                    "messages": [
                        {"role": "system", "content": SYSTEM_PROMPT},
                        {"role": "user", "content": user_message}
                    ],
                    "temperature": 0.1,
                    "max_tokens": 300
                }
            )

            if response.status_code != 200:
                print(f"Groq HTTP error: {response.status_code} - {response.text}")
                return {"sql": rule_based_sql, "used_llm": False}

            data = response.json()
            content = data["choices"][0]["message"]["content"].strip()
            content = content.replace("```json", "").replace("```", "").strip()

            result = json.loads(content)
            return {
                "sql": result.get("sql", rule_based_sql),
                "explanation": result.get("explanation", ""),
                "used_llm": True
            }

    except json.JSONDecodeError as e:
        print(f"Groq JSON parse error: {e}")
        return {"sql": rule_based_sql, "used_llm": False}
    except Exception as e:
        print(f"Groq call failed: {e}")
        return {"sql": rule_based_sql, "used_llm": False}


async def _call_ollama(user_query: str, rule_based_sql: str = None) -> dict:
    try:
        prompt = f"{SYSTEM_PROMPT}\n\nQuestion: {user_query}"
        if rule_based_sql:
            prompt += f"\nCurrent SQL: {rule_based_sql}"

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                "http://localhost:11434/api/generate",
                json={
                    "model": OLLAMA_MODEL,
                    "prompt": prompt,
                    "stream": False
                }
            )
            data = response.json()
            content = data["response"].replace("```json", "").replace("```", "").strip()
            result = json.loads(content)
            return {
                "sql": result.get("sql", rule_based_sql),
                "explanation": result.get("explanation", ""),
                "used_llm": True
            }
    except Exception as e:
        print(f"Ollama call failed: {e}")
        return {"sql": rule_based_sql, "used_llm": False}