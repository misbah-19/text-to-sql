import random

def generate():
    sql = []
    
    # Data definitions
    countries = ["USA", "UK", "India", "Canada", "Germany", "France", "Australia", "Japan", "Brazil", "Singapore", "UAE", "Italy"]
    names = ["Alex", "Jordan", "Taylor", "Casey", "Morgan", "Riley", "Cameron", "Avery", "Peyton", "Skyler", "Dakota", "Reese", "Rowan", "Hayden", "Emerson", "Finn", "Quinn", "Blake", "Rory", "Ellis", "Harley", "Eden", "Sage", "River", "Charlie", "Sam", "Drew", "Frankie", "Jesse", "Jamie", "Devin", "Ariel", "Noel", "Robin", "Shawn", "Logan", "Parker", "Kendall", "Dallas", "Hunter", "Tanner", "Jody", "Sydney", "Corey", "Alexis", "Dylan", "Spencer", "Micah", "Tristan", "Jayden"]
    last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts"]
    
    # 1. Customers (50 rows)
    # schema: customers(id, name, email, country) 
    # Notice: we are storing 'city' conceptually but adding it to 'country' column or keeping it as 'country' column since sample_data.sql schema is 'country VARCHAR'.
    # Actually, we will just use the country as instructed since sample_data.sql has `country VARCHAR` column currently.
    # The prompt actually said "customers — 50 rows, diverse names, cities from USA, UK, India...". It implies country. 
    # So we stick to existing schema (name, email, country) but maybe add city if we drop and recreate? The prompt says "update sample_data.sql". We will update the CREATE TABLE to match the system prompt for ChatBot which has "customers(id, name, email, city, country)".
    
    sql.append("CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR, email VARCHAR UNIQUE, city VARCHAR, country VARCHAR);")
    sql.append("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR, category VARCHAR, price FLOAT, stock INTEGER);")
    sql.append("CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER, product_id INTEGER, quantity INTEGER, total_amount FLOAT, order_date DATETIME DEFAULT CURRENT_TIMESTAMP, status VARCHAR, FOREIGN KEY(customer_id) REFERENCES customers(id), FOREIGN KEY(product_id) REFERENCES products(id));")
    sql.append("CREATE TABLE IF NOT EXISTS employees (id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR, department VARCHAR, salary FLOAT, hire_date DATETIME DEFAULT CURRENT_TIMESTAMP);")
    sql.append("")
    sql.append("-- Customers")
    for i in range(1, 51):
        name = f"{names[i-1]} {last_names[i-1]}"
        country = random.choice(countries)
        city = random.choice(["Metropolis", "Capital City", "Port Town", "Highlands", "Valley Grove", "Bay Area", "Central City"])
        email = f"{name.replace(' ', '.').lower()}{i}@example.com"
        sql.append(f"INSERT INTO customers (name, email, city, country) VALUES ('{name}', '{email}', '{city}', '{country}');")
        
    # 2. Products (30 rows, $5 to $2500)
    categories = ["Electronics", "Furniture", "Clothing", "Stationery", "Accessories", "Sports", "Food"]
    prod_bases = ["Pro", "Max", "Lite", "Ultra", "Essential", "Premium", "Basic", "Advanced"]
    sql.append("")
    sql.append("-- Products")
    product_prices = []
    for i in range(1, 31):
        cat = random.choice(categories)
        name = f"{cat} Item {prod_bases[i % len(prod_bases)]} {i}"
        price = round(random.uniform(5.0, 2500.0), 2)
        product_prices.append(price)
        stock = random.randint(10, 500)
        sql.append(f"INSERT INTO products (name, category, price, stock) VALUES ('{name}', '{cat}', {price}, {stock});")

    # 3. Employees (40 rows, 45k to 180k, 2018-2025)
    depts = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Management", "Operations"]
    sql.append("")
    sql.append("-- Employees")
    for i in range(1, 41):
        name = f"Emp_{names[len(names) - i]} {last_names[(i * 3) % len(last_names)]}"
        dept = random.choice(depts)
        salary = round(random.uniform(45000, 180000), 2)
        year = random.randint(2018, 2025)
        month = random.randint(1, 12)
        day = random.randint(1, 28)
        sql.append(f"INSERT INTO employees (name, department, salary, hire_date) VALUES ('{name}', '{dept}', {salary}, '{year}-{month:02d}-{day:02d} 09:00:00');")

    # 4. Orders (80 rows, 2025-2026)
    statuses = ["pending", "completed", "shipped", "delivered", "cancelled"]
    sql.append("")
    sql.append("-- Orders")
    for i in range(1, 81):
        cid = random.randint(1, 50)
        pid = random.randint(1, 30)
        qty = random.randint(1, 5)
        total = round(product_prices[pid-1] * qty, 2)
        status = random.choice(statuses)
        year = random.randint(2025, 2026)
        month = random.randint(1, 12)
        day = random.randint(1, 28)
        sql.append(f"INSERT INTO orders (customer_id, product_id, quantity, total_amount, order_date, status) VALUES ({cid}, {pid}, {qty}, {total}, '{year}-{month:02d}-{day:02d} 14:30:00', '{status}');")

    with open(r"C:\text-to-sql\backend\sample_data.sql", "w") as f:
        f.write("\n".join(sql))

if __name__ == '__main__':
    generate()
