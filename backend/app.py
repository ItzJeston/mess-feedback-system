from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_db_connection

app = Flask(__name__)
CORS(app)
@app.route('/')
def home():
    return "Backend is running!"

#signup API
@app.route('/signup', methods=['POST'])
def signup():
    data = request.json

    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    if not name or not email or not password:
        return jsonify({"message": "All fields are required"}), 400

    if len(password) < 8:
        return jsonify({"message": "Password must be at least 8 characters long"}), 400

    has_letter = any(char.isalpha() for char in password)
    has_number = any(char.isdigit() for char in password)

    if not has_letter or not has_number:
        return jsonify({"message": "Password must include letters and numbers"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    check_query = "SELECT * FROM users WHERE email = %s"
    cursor.execute(check_query, (email,))
    existing_user = cursor.fetchone()

    if existing_user:
        cursor.close()
        conn.close()
        return jsonify({"message": "Email already registered"}), 409

    insert_query = """
    INSERT INTO users (name, email, password, role)
    VALUES (%s, %s, %s, %s)
    """
    cursor.execute(insert_query, (name, email, password, "student"))
    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({"message": "Signup successful"})

#login API
@app.route('/login', methods=['POST'])
def login():
    data = request.json

    email = data.get('email')
    password = data.get('password')

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM users WHERE email=%s AND password=%s"
    cursor.execute(query, (email, password))
    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if user:
        return jsonify({
            "message": "Login successful",
            "user": user
        })
    else:
        return jsonify({
            "message": "Invalid credentials"
        }), 401

#attendance api
@app.route('/attendance', methods=['POST'])
def mark_attendance():
    data = request.json

    user_id = data.get('user_id')
    meal_id = data.get('meal_id')
    status = data.get('status')

    if not user_id or not meal_id or not status:
        return jsonify({"message": "All attendance fields are required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    check_query = "SELECT * FROM attendance WHERE user_id = %s AND meal_id = %s"
    cursor.execute(check_query, (user_id, meal_id))
    existing_attendance = cursor.fetchone()

    if existing_attendance:
        cursor.close()
        conn.close()
        return jsonify({"message": "Attendance already marked for this meal"}), 409

    cursor = conn.cursor()
    insert_query = "INSERT INTO attendance (user_id, meal_id, status) VALUES (%s, %s, %s)"
    cursor.execute(insert_query, (user_id, meal_id, status))
    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({"message": "Attendance recorded successfully"})

#meal API's
@app.route('/meals', methods=['GET'])
def get_meals():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT id, meal_type, date FROM meals ORDER BY date, meal_type"
    cursor.execute(query)
    meals = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(meals)

    #FEEDBACK API
@app.route('/feedback', methods=['POST'])
def submit_feedback():
    data = request.json

    user_id = data.get('user_id')
    meal_id = data.get('meal_id')
    rating = data.get('rating')
    comment = data.get('comment')

    if not user_id or not meal_id or not rating or not comment:
        return jsonify({"message": "All feedback fields are required"}), 400

    try:
        rating = int(rating)
    except ValueError:
        return jsonify({"message": "Rating must be a number"}), 400

    if rating < 1 or rating > 5:
        return jsonify({"message": "Rating must be between 1 and 5"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    check_query = "SELECT * FROM feedback WHERE user_id = %s AND meal_id = %s"
    cursor.execute(check_query, (user_id, meal_id))
    existing_feedback = cursor.fetchone()

    if existing_feedback:
        cursor.close()
        conn.close()
        return jsonify({"message": "Feedback already submitted for this meal"}), 409

    cursor = conn.cursor()
    insert_query = "INSERT INTO feedback (user_id, meal_id, rating, comment) VALUES (%s, %s, %s, %s)"
    cursor.execute(insert_query, (user_id, meal_id, rating, comment))
    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({"message": "Feedback submitted successfully"})

@app.route('/meals', methods=['POST'])
def create_meal():
    data = request.json

    meal_type = data.get('meal_type')
    date = data.get('date')

    if not meal_type or not date:
        return jsonify({"message": "Meal type and date are required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        query = "INSERT INTO meals (meal_type, date) VALUES (%s, %s)"
        cursor.execute(query, (meal_type, date))
        conn.commit()
    except Exception as e:
        return jsonify({"message": "Meal already exists for this date"}), 409

    cursor.close()
    conn.close()

    return jsonify({"message": "Meal created successfully"})

#update meal API
@app.route('/meals/<int:meal_id>', methods=['PUT'])
def update_meal(meal_id):
    data = request.json

    meal_type = data.get('meal_type')
    date = data.get('date')

    if not meal_type or not date:
        return jsonify({"message": "Meal type and date are required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        query = "UPDATE meals SET meal_type=%s, date=%s WHERE id=%s"
        cursor.execute(query, (meal_type, date, meal_id))
        conn.commit()

        if cursor.rowcount == 0:
            return jsonify({"message": "Meal ID not found"}), 404

        return jsonify({"message": "Meal updated successfully"})
    except Exception as e:
        conn.rollback()
        return jsonify({"message": f"Update failed: {str(e)}"}), 400
    finally:
        cursor.close()
        conn.close()

#delete meal API
@app.route('/meals/<int:meal_id>', methods=['DELETE'])
def delete_meal(meal_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        query = "DELETE FROM meals WHERE id=%s"
        cursor.execute(query, (meal_id,))
        conn.commit()

        if cursor.rowcount == 0:
            return jsonify({"message": "Meal ID not found"}), 404

        return jsonify({"message": "Meal deleted successfully"})
    except Exception:
        conn.rollback()
        return jsonify({"message": "Cannot delete meal because it is linked to menu, attendance, or feedback"}), 400
    finally:
        cursor.close()
        conn.close()


# REPORT: Average Rating per Meal
@app.route('/reports/average-rating', methods=['GET'])
def average_rating():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT meal_id, AVG(rating) AS avg_rating
    FROM feedback
    GROUP BY meal_id
    """
    cursor.execute(query)

    result = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(result)

#menu item API
@app.route('/menu', methods=['POST'])
def create_menu_item():
    data = request.json

    meal_id = data.get('meal_id')
    item_name = data.get('item_name')

    if not meal_id or not item_name:
        return jsonify({"message": "Meal ID and item name are required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        query = "INSERT INTO menu (meal_id, item_name) VALUES (%s, %s)"
        cursor.execute(query, (meal_id, item_name))
        conn.commit()
        return jsonify({"message": "Menu item added successfully"})
    except Exception as e:
        conn.rollback()
        return jsonify({"message": f"Database error: {str(e)}"}), 500
    finally:
        cursor.close()
        conn.close()


@app.route('/meals-with-menu', methods=['GET'])
def get_meals_with_menu():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT 
        meals.id AS meal_id,
        meals.meal_type,
        meals.date,
        menu.id AS menu_id,
        menu.item_name
    FROM meals
    LEFT JOIN menu ON meals.id = menu.meal_id
    ORDER BY meals.date, meals.meal_type, menu.item_name
    """
    cursor.execute(query)
    rows = cursor.fetchall()

    cursor.close()
    conn.close()

    grouped = {}

    for row in rows:
        meal_id = row['meal_id']

        if meal_id not in grouped:
            grouped[meal_id] = {
                "meal_id": meal_id,
                "meal_type": row["meal_type"],
                "date": str(row["date"]),
                "items": []
            }

        if row["item_name"]:
            grouped[meal_id]["items"].append(row["item_name"])

    return jsonify(list(grouped.values()))

# REPORT: Attendance Count per Meal
@app.route('/reports/attendance', methods=['GET'])
def attendance_report():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT meal_id, COUNT(*) AS total_present
    FROM attendance
    WHERE status = 'present'
    GROUP BY meal_id
    """
    cursor.execute(query)

    result = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)