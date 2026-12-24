import sqlite3

database_name = "bingewatch.db"

conn = sqlite3.connect(database_name)

schema = open("schema.sql", "r").read()

conn.executescript(schema)

conn.commit()
conn.close()