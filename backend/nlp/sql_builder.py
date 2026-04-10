from nlp.parser import ParsedQuery

def build_sql(parsed_query: ParsedQuery) -> str:
    """
    Builds a basic SQL query from the ParsedQuery.
    """
    if parsed_query.intent == "aggregate":
        if parsed_query.aggregation == "count":
            sql = f"SELECT COUNT(*) FROM {parsed_query.target_table}"
        elif parsed_query.aggregation == "sum":
            sql = f"SELECT SUM({parsed_query.agg_column}) as total_revenue FROM {parsed_query.target_table}"
        elif parsed_query.aggregation == "avg":
            if parsed_query.group_by:
                sql = f"SELECT {parsed_query.group_by}, AVG({parsed_query.agg_column}) as average_{parsed_query.agg_column} FROM {parsed_query.target_table}"
            else:
                sql = f"SELECT AVG({parsed_query.agg_column}) as average_{parsed_query.agg_column} FROM {parsed_query.target_table}"
        else:
            sql = f"SELECT * FROM {parsed_query.target_table}"
    else:
        sql = f"SELECT * FROM {parsed_query.target_table}"
    
    if parsed_query.conditions:
        cond_strs = []
        for cond in parsed_query.conditions:
            if isinstance(cond, dict):
                cond_strs.append(f"{cond['column']} {cond['operator']} {cond['value']}")
            else:
                cond_strs.append(cond)
        sql += " WHERE " + " AND ".join(cond_strs)
        
    if parsed_query.group_by:
        sql += f" GROUP BY {parsed_query.group_by}"
        
    if parsed_query.order_by:
        sql += f" ORDER BY {parsed_query.order_by}"
        
    if parsed_query.limit:
        sql += f" LIMIT {parsed_query.limit}"
        
    return sql

def generate_explanation(parsed_query: ParsedQuery, sql: str) -> str:
    """
    Generates a natural language explanation of the generated SQL query.
    """
    if parsed_query.intent == "aggregate":
        if parsed_query.aggregation == "count":
            explanation = f"I will count the total number of records from the {parsed_query.target_table} table."
        elif parsed_query.aggregation == "sum":
            explanation = f"I will calculate the total sum from the {parsed_query.target_table} table."
        elif parsed_query.aggregation == "avg":
            explanation = f"I will calculate the average from the {parsed_query.target_table} table."
        else:
            explanation = f"I will aggregate records from the {parsed_query.target_table} table."
    else:
        explanation = f"I will retrieve records from the {parsed_query.target_table} table."
    if parsed_query.conditions:
        explanation += " I've applied filters based on your request."
    if parsed_query.limit:
        explanation += f" The results are limited to {parsed_query.limit} rows."
    return explanation
