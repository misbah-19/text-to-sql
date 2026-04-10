from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
import re
from database import execute_raw_sql
from nlp.parser import parse_natural_language
from nlp.sql_builder import build_sql, generate_explanation
from nlp.llm_enhancer import enhance_with_llm

router = APIRouter()

class QueryRequest(BaseModel):
    text: str
    use_llm: bool = False

class QueryResponse(BaseModel):
    original_query: str
    sql: str
    explanation: str
    columns: List[str]
    rows: List[tuple]
    row_count: int
    used_llm: bool
    error: Optional[str] = None

def is_safe_sql(sql: str) -> bool:
    """SQL safety check blocking DROP/DELETE/UPDATE/ALTER."""
    unsafe_keywords = ["DROP", "DELETE", "UPDATE", "ALTER", "INSERT", "GRANT", "REVOKE"]
    sql_upper = sql.upper()
    for kw in unsafe_keywords:
        if re.search(r'\b' + kw + r'\b', sql_upper):
            return False
    return True

@router.post("/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    text = request.text
    use_llm = request.use_llm
    
    used_llm_actual = False
    
    # Always generate rule-based SQL first as a baseline
    parsed_query = parse_natural_language(text)
    sql = build_sql(parsed_query)
    explanation = generate_explanation(parsed_query, sql)
    
    if use_llm:
        llm_result = await enhance_with_llm(text, sql)
        if llm_result:
            sql = llm_result["sql"]
            explanation = llm_result["explanation"]
            used_llm_actual = True
            
    if not is_safe_sql(sql):
        return QueryResponse(
            original_query=text,
            sql=sql,
            explanation=explanation,
            columns=[],
            rows=[],
            row_count=0,
            used_llm=used_llm_actual,
            error="Unsafe SQL detected. Operations like DROP, DELETE, UPDATE, ALTER are not allowed."
        )
        
    try:
        columns, rows = execute_raw_sql(sql)
        if columns is None:
            columns = []
        if rows is None:
            rows = []
            
        return QueryResponse(
            original_query=text,
            sql=sql,
            explanation=explanation,
            columns=columns,
            rows=rows,
            row_count=len(rows),
            used_llm=used_llm_actual
        )
    except Exception as e:
        return QueryResponse(
            original_query=text,
            sql=sql,
            explanation=explanation,
            columns=[],
            rows=[],
            row_count=0,
            used_llm=used_llm_actual,
            error=str(e)
        )

@router.get("/schema")
async def get_schema():
    return {
        "customers": ["id", "name", "email", "country"],
        "products": ["id", "name", "category", "price", "stock"],
        "orders": ["id", "customer_id", "product_id", "quantity", "total_amount", "order_date", "status"],
        "employees": ["id", "name", "department", "salary", "hire_date"]
    }
