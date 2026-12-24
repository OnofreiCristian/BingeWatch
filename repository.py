import sqlite3
import db

if __name__ == "__main__":
    try: 
        conn = db.get_connection()
        print(f"Database connection established at {conn}")
    except sqlite3.Error as e:
        print(f"ERROR CONNECTING TO DATABASE: {e}")