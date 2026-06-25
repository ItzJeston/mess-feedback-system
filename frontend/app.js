const BASE_URL = "http://127.0.0.1:5000";

function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    if (!email || !password) {
        message.textContent = "Please enter email and password.";
        return;
    }

    fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(async response => {
        const data = await response.json();
        return { status: response.status, data };
    })
    .then(({ status, data }) => {
        if (status === 200 && data.user) {
            localStorage.setItem("user_id", data.user.id);
            localStorage.setItem("role", data.user.role);
            localStorage.setItem("user_name", data.user.name);

            if (data.user.role === "student") {
                window.location.href = "student-dashboard.html";
            } else {
                window.location.href = "admin-dashboard.html";
            }
        } else {
            message.textContent = data.message || "Login failed.";
        }
    })
    .catch(() => {
        message.textContent = "Unable to connect to backend.";
    });
}

function signup() {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const message = document.getElementById("signupMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const hasLetter = /[A-Za-z]/.test(password);
    const hasNumber = /\d/.test(password);

    message.style.color = "#fcd34d";

    if (!name || !email || !password) {
        message.textContent = "Please fill all fields.";
        return;
    }

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must be at least 8 characters long.";
        return;
    }

    if (!hasLetter || !hasNumber) {
        message.textContent = "Password must include both letters and numbers.";
        return;
    }

    fetch(`${BASE_URL}/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    })
    .then(async response => {
        const data = await response.json();
        return { status: response.status, data };
    })
    .then(({ status, data }) => {
        if (status === 200) {
            message.style.color = "#86efac";
            message.textContent = "Signup successful. Redirecting to login...";
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1200);
        } else {
            message.style.color = "#fcd34d";
            message.textContent = data.message || "Signup failed.";
        }
    })
    .catch(() => {
        message.style.color = "#fca5a5";
        message.textContent = "Unable to connect to backend.";
    });
}

function loadMealsIntoDropdowns() {
    fetch(`${BASE_URL}/meals`)
    .then(response => response.json())
    .then(meals => {
        const attendanceDropdown = document.getElementById("attendanceMealId");
        const feedbackDropdown = document.getElementById("feedbackMealId");

        if (!attendanceDropdown || !feedbackDropdown) {
            return;
        }

        attendanceDropdown.innerHTML = '<option value="">Select meal</option>';
        feedbackDropdown.innerHTML = '<option value="">Select meal</option>';

        meals.forEach(meal => {
            const formattedDate = new Date(meal.date).toISOString().split("T")[0];
            const formatted = new Date(meal.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short'
});

const label = `${formatted} • ${meal.meal_type.toUpperCase()}`;

            const option1 = document.createElement("option");
            option1.value = meal.id;
            option1.textContent = label;
            attendanceDropdown.appendChild(option1);

            const option2 = document.createElement("option");
            option2.value = meal.id;
            option2.textContent = label;
            feedbackDropdown.appendChild(option2);
        });
    })
    .catch(() => {
        const message = document.getElementById("studentMessage");
        if (message) {
            message.style.color = "#fca5a5";
            message.textContent = "Unable to load meals.";
        }
    });
}

function markAttendance() {
    const user_id = localStorage.getItem("user_id");
    const meal_id = document.getElementById("attendanceMealId").value.trim();
    if (!meal_id) {
    message.textContent = "Please select a meal.";
    return;
}
    const status = document.getElementById("attendanceStatus").value;
    const message = document.getElementById("studentMessage");

    if (!meal_id) {
        message.textContent = "Please enter a meal ID for attendance.";
        return;
    }

    fetch(`${BASE_URL}/attendance`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ user_id, meal_id, status })
    })
    .then(async response => {
        const data = await response.json();
        return { status: response.status, data };
    })
    .then(({ status, data }) => {
    if (status === 200) {
        message.style.color = "#86efac";
        message.textContent = data.message || "Attendance recorded.";

        // CLEAR INPUT
        document.getElementById("attendanceMealId").value = "";
    } else {
        message.style.color = "#fca5a5";
        message.textContent = data.message || "Attendance request failed.";
    }
})
    .catch(() => {
        message.style.color = "#fca5a5";
        message.textContent = "Attendance request failed.";
    });
}

function createMeal() {
    const meal_type = document.getElementById("mealType").value.trim();
    const date = document.getElementById("mealDate").value;
    const message = document.getElementById("mealMessage");

    if (!meal_type || !date) {
        message.textContent = "Please enter meal type and date.";
        return;
    }

    fetch(`${BASE_URL}/meals`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ meal_type, date })
    })
    .then(res => res.json())
    .then(data => {
        message.textContent = data.message;
    });
} 

function loadMeals() {
    fetch(`${BASE_URL}/meals`)
    .then(res => res.json())
    .then(data => {
        document.getElementById("mealList").textContent =
            JSON.stringify(data, null, 2);
    });
}

function updateMeal() {
    const id = document.getElementById("updateMealId").value.trim();
    const meal_type = document.getElementById("mealType").value.trim();
    const date = document.getElementById("mealDate").value;
    const message = document.getElementById("mealMessage");

    if (!id || !meal_type || !date) {
        message.style.color = "#fcd34d";
        message.textContent = "Provide meal ID, meal type, and date.";
        return;
    }

    fetch(`${BASE_URL}/meals/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ meal_type, date })
    })
    .then(async res => {
        const data = await res.json();
        return { status: res.status, data };
    })
    .then(({ status, data }) => {
        if (status === 200) {
            message.style.color = "#86efac";
            message.textContent = data.message || "Meal updated successfully.";
            loadMeals();
        } else {
            message.style.color = "#fca5a5";
            message.textContent = data.message || "Update failed.";
        }
    })
    .catch(() => {
        message.style.color = "#fca5a5";
        message.textContent = "Unable to update meal.";
    });
}
function loadMealsWithMenu() {
    fetch(`${BASE_URL}/meals-with-menu`)
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("mealMenuList");

        if (!container) return;

        if (!data.length) {
            container.innerHTML = "<p>No meals or menu items available.</p>";
            return;
        }

        container.innerHTML = "";

        data.forEach(meal => {
            const formattedDate = new Date(meal.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            });

            const itemsHtml = meal.items.length
                ? `<ul>${meal.items.map(item => `<li>${item}</li>`).join("")}</ul>`
                : `<p>No menu items added yet.</p>`;

            const mealBox = document.createElement("div");
            mealBox.className = "meal-menu-box";
            mealBox.innerHTML = `
                <h3>${formattedDate} • ${meal.meal_type.toUpperCase()}</h3>
                ${itemsHtml}
            `;

            container.appendChild(mealBox);
        });
    })
    .catch(() => {
        const container = document.getElementById("mealMenuList");
        if (container) {
            container.innerHTML = "<p>Unable to load meals and menu.</p>";
        }
    });
}
function createMenuItem() {
    const meal_id = document.getElementById("menuMealId").value.trim();
    const item_name = document.getElementById("menuItemName").value.trim();
    const message = document.getElementById("menuMessage");

    if (!meal_id || !item_name) {
        message.textContent = "Please enter meal ID and menu item.";
        return;
    }

    fetch(`${BASE_URL}/menu`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ meal_id, item_name })
    })
    .then(res => res.json())
    .then(data => {
        message.textContent = data.message;
        document.getElementById("menuMealId").value = "";
        document.getElementById("menuItemName").value = "";
    })
    .catch(() => {
        message.textContent = "Unable to add menu item.";
    });
}

function deleteMeal() {
    const id = document.getElementById("deleteMealId").value.trim();
    const message = document.getElementById("mealMessage");

    if (!id) {
        message.style.color = "#fcd34d";
        message.textContent = "Enter meal ID to delete.";
        return;
    }

    fetch(`${BASE_URL}/meals/${id}`, {
        method: "DELETE"
    })
    .then(async res => {
        const data = await res.json();
        return { status: res.status, data };
    })
    .then(({ status, data }) => {
        if (status === 200) {
            message.style.color = "#86efac";
            message.textContent = data.message || "Meal deleted successfully.";
            loadMeals();
        } else {
            message.style.color = "#fca5a5";
            message.textContent = data.message || "Delete failed.";
        }
    })
    .catch(() => {
        message.style.color = "#fca5a5";
        message.textContent = "Unable to delete meal.";
    });
}

function submitFeedback() {
    const user_id = localStorage.getItem("user_id");
    const meal_id = document.getElementById("feedbackMealId").value.trim();
    if (!meal_id) {
    message.textContent = "Please select a meal.";
    return;
}
    const rating = document.getElementById("rating").value.trim();
    const comment = document.getElementById("comment").value.trim();
    const message = document.getElementById("studentMessage");

    if (!meal_id || !rating || !comment) {
        message.textContent = "Please fill meal ID, rating, and comment.";
        return;
    }

    fetch(`${BASE_URL}/feedback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ user_id, meal_id, rating, comment })
    })
    .then(async response => {
        const data = await response.json();
        return { status: response.status, data };
    })
   .then(({ status, data }) => {
    if (status === 200) {
        message.style.color = "#86efac";
        message.textContent = data.message || "Feedback submitted.";
        document.getElementById("feedbackMealId").value = "";
        document.getElementById("rating").value = "";
        document.getElementById("comment").value = "";
    } else {
        message.style.color = "#fca5a5";
        message.textContent = data.message || "Feedback request failed.";
    }
})
    .catch(() => {
        message.style.color = "#fca5a5";
        message.textContent = "Feedback request failed.";
    });
}

function loadAverageRatings() {
    fetch(`${BASE_URL}/reports/average-rating`)
    .then(response => response.json())
    .then(data => {
        document.getElementById("averageRatings").textContent =
            JSON.stringify(data, null, 2);
    });
}

function loadAttendanceReport() {
    fetch(`${BASE_URL}/reports/attendance`)
    .then(response => response.json())
    .then(data => {
        document.getElementById("attendanceReport").textContent =
            JSON.stringify(data, null, 2);
    });
}

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}