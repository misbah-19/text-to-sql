from database import engine, Base
from models import *
import sqlite3

# Drop all tables first for a clean load
Base.metadata.drop_all(bind=engine)
# Create all tables
Base.metadata.create_all(bind=engine)

# Load sample data
with open("sample_data.sql", "r") as f:
    sql = f.read()

conn = sqlite3.connect("texttosql.db")
cursor = conn.cursor()
# Split and run each statement
statements = [s.strip() for s in sql.split(";") if s.strip()]
for statement in statements:
    try:
        cursor.execute(statement)
    except Exception as e:
        print(f"Skipping: {e}")
conn.commit()
conn.close()
print("Database cleanly initialized and seeded successfully!")
