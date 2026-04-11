from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from database import engine, Base
from routers import query, chat
import os

app = FastAPI(title="Text-to-SQL API")

from database import init_db

@app.on_event("startup")
def startup_event():
    init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(query.router, prefix="/api", tags=["query"])
app.include_router(chat.router, prefix="/api", tags=["Chat"])

from fastapi.responses import HTMLResponse

@app.get("/")
def root():
    return HTMLResponse("""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Text-to-SQL API</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
                font-family: system-ui, sans-serif;
                background: #0f172a;
                color: white;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                flex-direction: column;
                gap: 24px;
                padding: 20px;
                text-align: center;
            }
            .logo { font-size: 48px; }
            h1 { font-size: 28px; font-weight: 700; color: #a78bfa; }
            p { color: #94a3b8; font-size: 14px; max-width: 400px; }
            .status {
                display: flex;
                align-items: center;
                gap: 8px;
                background: #1e293b;
                padding: 8px 16px;
                border-radius: 999px;
                font-size: 13px;
                color: #4ade80;
                border: 1px solid #166534;
            }
            .dot {
                width: 8px; height: 8px;
                background: #4ade80;
                border-radius: 50%;
                animation: pulse 1.5s infinite;
            }
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.3; }
            }
            .buttons { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
            .btn {
                padding: 12px 24px;
                border-radius: 10px;
                font-size: 14px;
                font-weight: 600;
                text-decoration: none;
                transition: all 0.2s;
                cursor: pointer;
            }
            .btn-primary {
                background: #6d28d9;
                color: white;
                border: none;
            }
            .btn-primary:hover { background: #7c3aed; transform: translateY(-1px); }
            .btn-secondary {
                background: transparent;
                color: #a78bfa;
                border: 1px solid #6d28d9;
            }
            .btn-secondary:hover { background: #1e1b4b; transform: translateY(-1px); }
            .divider { color: #334155; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class="logo">🗄️</div>
        <h1>Text-to-SQL API</h1>
        <div class="status">
            <div class="dot"></div>
            API is running
        </div>
        <p>Backend powered by FastAPI. Convert natural language to SQL queries using AI.</p>
        <div class="buttons">
            <a href="https://text-to-sql-sooty.vercel.app" class="btn btn-primary">
                🚀 Go to App
            </a>
            <a href="/docs" class="btn btn-secondary">
                📊 API Docs
            </a>
        </div>
        <p class="divider">Text-to-SQL Natural Language Interface System</p>
    </body>
    </html>
    """)
