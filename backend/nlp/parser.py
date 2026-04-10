from dataclasses import dataclass, field
from typing import List, Optional
import re

@dataclass
class ParsedQuery:
    intent: str
    target_table: str
    conditions: List[dict] = field(default_factory=list)
    order_by: Optional[str] = None
    limit: Optional[int] = None
    group_by: Optional[str] = None
    aggregation: Optional[str] = None
    agg_column: Optional[str] = None
    original_text: str = ""

def detect_intent_and_aggregation(text: str, current_intent: str):
    if any(phrase in text for phrase in ["how many", "count", "total number of"]):
        return "aggregate", "count", None
    if "total revenue" in text or "revenue" in text:
        return "aggregate", "sum", "total_amount"
    if ("average" in text or "avg" in text) and "salary" in text:
        return "aggregate", "avg", "salary"
    return current_intent, None, None

def parse_natural_language(text: str) -> ParsedQuery:
    """
    Rule-based NLP parser. Extracts intent, tables, conditions, etc.
    """
    text = text.lower()
    intent = "SELECT"
    aggregation = None
    agg_column = None
    intent, aggregation, agg_column = detect_intent_and_aggregation(text, intent)
    
    target_table = "customers" # default
    
    if "product" in text or "item" in text:
        target_table = "products"
    elif "revenue" in text or "order" in text:
        target_table = "orders"
    elif "salary" in text or "employee" in text:
        target_table = "employees"
    elif "customer" in text or "client" in text:
        target_table = "customers"
        
    conditions = []
    # Very basic condition parsing
    if "usa" in text:
        conditions.append({"column": "country", "operator": "=", "value": "'USA'"})
    if ("expensive" in text or "price >" in text) and target_table == "products":
        conditions.append({"column": "price", "operator": ">", "value": "100"})
    if "pending" in text and target_table == "orders":
        conditions.append({"column": "status", "operator": "=", "value": "'pending'"})
    elif "completed" in text and target_table == "orders":
        conditions.append({"column": "status", "operator": "=", "value": "'completed'"})
        
    table = target_table
    # Department condition - detect patterns like:
    # "in Engineering", "in Engineering department", "from Engineering department"
    dept_match = re.search(
        r'\b(?:in|from)\s+(?:the\s+)?([A-Za-z]+)(?:\s+department)?\b',
        text,
        re.IGNORECASE
    )
    if dept_match and table == "employees":
        dept_value = dept_match.group(1).strip().title()
        # Make sure it's not a stop word
        stop_words = ["The", "A", "An", "All", "My", "Our", "Your"]
        if dept_value not in stop_words:
            conditions.append(f"department = '{dept_value}'")

    group_by = None
    if "by department" in text:
        group_by = "department"
        
    limit = None
    if "top" in text:
        words = text.split()
        if "top" in words:
            idx = words.index("top")
            if idx + 1 < len(words) and words[idx+1].isdigit():
                limit = int(words[idx+1])
            else:
                limit = 5
    elif "limit" in text:
        limit = 10
        
    return ParsedQuery(
        intent=intent,
        target_table=target_table,
        conditions=conditions,
        limit=limit,
        group_by=group_by,
        aggregation=aggregation,
        agg_column=agg_column,
        original_text=text
    )
