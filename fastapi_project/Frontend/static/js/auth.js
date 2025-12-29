// API Base URL
const API_BASE_URL = "http://localhost:8000/api/v1";

// Utility function to show error messages
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.classList.add("show");
  setTimeout(() => {
    errorElement.classList.remove("show");
  }, 5000);
}

// Utility function to show success messages
function showSuccess(elementId, message) {
  const successElement = document.getElementById(elementId);
  successElement.textContent = message;
  successElement.classList.add("show");
  setTimeout(() => {
    successElement.classList.remove("show");
  }, 5000);
}

// Login Form Handler
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        // Save tokens to localStorage
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("refresh_token", data.refresh_token);

        // Redirect to CRUD page
        window.location.href = "/crud";
      } else {
        showError("errorMessage", data.detail || "Login failed");
      }
    } catch (error) {
      showError("errorMessage", "Network error. Please try again.");
      console.error("Login error:", error);
    }
  });
}

// Signup Form Handler
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const username = document.getElementById("username").value;
    const fullName = document.getElementById("fullName").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validate passwords match
    if (password !== confirmPassword) {
      showError("errorMessage", "Passwords do not match");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          username: username,
          full_name: fullName || null,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showSuccess(
          "successMessage",
          "Account created successfully! Redirecting to login..."
        );
        setTimeout(() => {
          window.location.href = "/login";
        }, 2000);
      } else {
        showError("errorMessage", data.detail || "Signup failed");
      }
    } catch (error) {
      showError("errorMessage", "Network error. Please try again.");
      console.error("Signup error:", error);
    }
  });
}
