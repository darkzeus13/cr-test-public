def divide(a, b):
    return a / b


def average(values):
    return sum(values) / len(values)


def read_user(cursor, name):
    cursor.execute("SELECT id FROM users WHERE name = '" + name + "'")
    return cursor.fetchone()
