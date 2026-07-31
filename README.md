# 🍽️ Mess Feedback System

A full-stack **Mess Management and Feedback System** developed using **Flask** and **MySQL**. The application allows students to mark attendance for meals, submit feedback, and view the daily menu, while administrators can efficiently manage meals, menu items, and generate reports using complete CRUD operations.

---

## 🚀 Features

### 👨‍🎓 Student Portal
- Secure Login & Signup
- Mark meal attendance
- Submit meal feedback and ratings
- View daily menu
- Prevent duplicate attendance submissions
- Clean and responsive dashboard

### 👨‍💼 Admin Portal
- Manage Meals (Create, Read, Update, Delete)
- Manage Menu Items (Create, Read, Update, Delete)
- View Attendance Reports
- View Student Feedback
- Dashboard with modern UI

---

## 🛠️ Tech Stack

### Backend
- Python
- Flask
- MySQL
- MySQL Connector

### Frontend
- HTML5
- CSS3
- JavaScript

---

## 📂 Project Structure

```
Mess Feedback System
│
├── backend
│   ├── app.py
│   ├── db.py
│   ├── db_test.py
│   └── requirements.txt
│
├── frontend
│   ├── login.html
│   ├── signup.html
│   ├── student-dashboard.html
│   ├── admin-dashboard.html
│   ├── app.js
│   └── style.css
│
├── Screenshots
│
├── ER Diagram
│
├── .gitignore
└── README.md
```

---

## 🗄️ Database Design

The system follows a relational database model consisting of five tables:

- Users
- Meals
- Menu
- Attendance
- Feedback

Relationships are maintained using foreign keys to ensure data integrity.

---

## ✨ CRUD Operations Implemented

### Meals
- ✅ Create Meal
- ✅ View Meals
- ✅ Update Meal
- ✅ Delete Meal

### Menu
- ✅ Create Menu Item
- ✅ View Menu
- ✅ Update Menu Item
- ✅ Delete Menu Item

---

## 📸 Screenshots

### Login Page

`Screenshots/login.png`

### Signup Page

`Screenshots/signup.png`

### Student Dashboard

`Screenshots/StudentDashboard.png`

### Admin Dashboard

`Screenshots/Admin1.png`

`Screenshots/Admin2.png`

### Reports

`Screenshots/reports.png`

---

## 📊 ER Diagram

The complete ER Diagram is available in:

```
ER Diagram/download.png
```

---

## ▶️ How to Run

### Clone the repository

```bash
git clone https://github.com/JestonCorrea/mess-feedback-system.git
```

### Navigate to backend

```bash
cd backend
```

### Install dependencies

```bash
pip install -r requirements.txt
```

### Configure MySQL

Create a MySQL database named:

```
mess_feedback
```

Update the database credentials inside:

```
backend/db.py
```

or

```
backend/app.py
```

### Start the Flask server

```bash
python app.py
```

Open the frontend pages in your browser.

---

## 📚 Learning Outcomes

This project helped me understand:

- Flask REST APIs
- MySQL Database Design
- CRUD Operations
- Authentication
- Frontend & Backend Integration
- Database Relationships
- Git & GitHub Version Control

---

## 🔮 Future Improvements

- Password hashing using bcrypt
- JWT Authentication
- Admin analytics dashboard
- Email notifications
- Cloud deployment
- Role-based access control

---

## 👨‍💻 Author

**Jeston Correa**

Aspiring Software Developer | AI & Machine Learning Enthusiast

GitHub: https://github.com/JestonCorrea

---

## ⭐ If you found this project helpful, consider giving it a star!
