// API Base URL
const API_BASE_URL = "http://localhost:8000/api/v1";

// Check if user is authenticated
function checkAuth() {
  const token = localStorage.getItem("access_token");
  if (!token) {
    window.location.href = "/login";
    return false;
  }
  return true;
}

// Get auth headers
function getAuthHeaders() {
  const token = localStorage.getItem("access_token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Logout function
function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  window.location.href = "/login";
}

// Load current user profile
async function loadProfile() {
  if (!checkAuth()) return;

  try {
    const response = await fetch(`${API_BASE_URL}/users/me`, {
      headers: getAuthHeaders(),
    });

    if (response.ok) {
      const user = await response.json();
      displayProfile(user);

      // Show admin section if user is superuser
      if (user.is_superuser) {
        document.getElementById("adminSection").style.display = "block";
        loadAllUsers();
      }
    } else if (response.status === 401) {
      logout();
    }
  } catch (error) {
    console.error("Error loading profile:", error);
  }
}

// Display user profile
function displayProfile(user) {
  document.getElementById("currentUser").textContent = user.username;

  const profileInfo = document.getElementById("profileInfo");
  profileInfo.innerHTML = `
        <p><strong>ID:</strong> <span>${user.id}</span></p>
        <p><strong>Username:</strong> <span>${user.username}</span></p>
        <p><strong>Email:</strong> <span>${user.email}</span></p>
        <p><strong>Full Name:</strong> <span>${
          user.full_name || "Not set"
        }</span></p>
        <p><strong>Status:</strong> <span class="badge ${
          user.is_active ? "badge-success" : "badge-danger"
        }">${user.is_active ? "Active" : "Inactive"}</span></p>
        <p><strong>Role:</strong> <span class="badge ${
          user.is_superuser ? "badge-success" : "badge-danger"
        }">${user.is_superuser ? "Admin" : "User"}</span></p>
        <p><strong>Created:</strong> <span>${new Date(
          user.created_at
        ).toLocaleString()}</span></p>
    `;
}

// Load all users (admin only)
async function loadAllUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/users/`, {
      headers: getAuthHeaders(),
    });

    if (response.ok) {
      const users = await response.json();
      displayUsersTable(users);
    }
  } catch (error) {
    console.error("Error loading users:", error);
  }
}

// Display users in table
function displayUsersTable(users) {
  const tbody = document.getElementById("usersTableBody");
  tbody.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.full_name || "-"}</td>
            <td><span class="badge ${
              user.is_active ? "badge-success" : "badge-danger"
            }">${user.is_active ? "Yes" : "No"}</span></td>
            <td><span class="badge ${
              user.is_superuser ? "badge-success" : "badge-danger"
            }">${user.is_superuser ? "Yes" : "No"}</span></td>
            <td>
                <button class="btn btn-warning" onclick="editUser(${
                  user.id
                })">Edit</button>
                <button class="btn btn-danger" onclick="deleteUser(${
                  user.id
                })">Delete</button>
            </td>
        `;
    tbody.appendChild(row);
  });
}

// Refresh users list
function refreshUsers() {
  loadAllUsers();
}

// Show update modal
function showUpdateModal() {
  document.getElementById("updateModal").style.display = "block";
}

// Close update modal
function closeUpdateModal() {
  document.getElementById("updateModal").style.display = "none";
  document.getElementById("updateForm").reset();
  document.getElementById("updateMessage").classList.remove("show");
}

// Show password modal
function showPasswordModal() {
  document.getElementById("passwordModal").style.display = "block";
}

// Close password modal
function closePasswordModal() {
  document.getElementById("passwordModal").style.display = "none";
  document.getElementById("passwordForm").reset();
  document.getElementById("passwordMessage").classList.remove("show");
}

// Update profile form handler
const updateForm = document.getElementById("updateForm");
if (updateForm) {
  updateForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("updateEmail").value;
    const username = document.getElementById("updateUsername").value;
    const fullName = document.getElementById("updateFullName").value;

    const updateData = {};
    if (email) updateData.email = email;
    if (username) updateData.username = username;
    if (fullName) updateData.full_name = fullName;

    try {
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (response.ok) {
        showSuccess("updateMessage", "Profile updated successfully!");
        setTimeout(() => {
          closeUpdateModal();
          loadProfile();
        }, 1500);
      } else {
        showError("updateMessage", data.detail || "Update failed");
      }
    } catch (error) {
      showError("updateMessage", "Network error. Please try again.");
      console.error("Update error:", error);
    }
  });
}

// Change password form handler
const passwordForm = document.getElementById("passwordForm");
if (passwordForm) {
  passwordForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const oldPassword = document.getElementById("oldPassword").value;
    const newPassword = document.getElementById("newPassword").value;
    const confirmNewPassword =
      document.getElementById("confirmNewPassword").value;

    if (newPassword !== confirmNewPassword) {
      showError("passwordMessage", "New passwords do not match");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/users/me/change-password`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          old_password: oldPassword,
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showSuccess("passwordMessage", "Password changed successfully!");
        setTimeout(() => {
          closePasswordModal();
        }, 1500);
      } else {
        showError("passwordMessage", data.detail || "Password change failed");
      }
    } catch (error) {
      showError("passwordMessage", "Network error. Please try again.");
      console.error("Password change error:", error);
    }
  });
}

// Edit user (admin)
function editUser(userId) {
  // Load user data and show modal
  fetch(`${API_BASE_URL}/users/${userId}`, {
    headers: getAuthHeaders(),
  })
    .then((response) => response.json())
    .then((user) => {
      document.getElementById("editUserId").value = user.id;
      document.getElementById("editUserEmail").value = user.email;
      document.getElementById("editUserUsername").value = user.username;
      document.getElementById("editUserFullName").value = user.full_name || "";
      document.getElementById("editUserActive").checked = user.is_active;
      document.getElementById("editUserModal").style.display = "block";
    })
    .catch((error) => console.error("Error loading user:", error));
}

// Close edit user modal
function closeEditUserModal() {
  document.getElementById("editUserModal").style.display = "none";
  document.getElementById("editUserForm").reset();
  document.getElementById("editUserMessage").classList.remove("show");
}

// Edit user form handler
const editUserForm = document.getElementById("editUserForm");
if (editUserForm) {
  editUserForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userId = document.getElementById("editUserId").value;
    const email = document.getElementById("editUserEmail").value;
    const username = document.getElementById("editUserUsername").value;
    const fullName = document.getElementById("editUserFullName").value;
    const isActive = document.getElementById("editUserActive").checked;

    const updateData = {};
    if (email) updateData.email = email;
    if (username) updateData.username = username;
    if (fullName) updateData.full_name = fullName;
    updateData.is_active = isActive;

    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (response.ok) {
        showSuccess("editUserMessage", "User updated successfully!");
        setTimeout(() => {
          closeEditUserModal();
          loadAllUsers();
        }, 1500);
      } else {
        showError("editUserMessage", data.detail || "Update failed");
      }
    } catch (error) {
      showError("editUserMessage", "Network error. Please try again.");
      console.error("Update error:", error);
    }
  });
}

// Delete user (admin)
async function deleteUser(userId) {
  if (!confirm("Are you sure you want to delete this user?")) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (response.ok || response.status === 204) {
      alert("User deleted successfully");
      loadAllUsers();
    } else {
      const data = await response.json();
      alert(data.detail || "Delete failed");
    }
  } catch (error) {
    alert("Network error. Please try again.");
    console.error("Delete error:", error);
  }
}

// Utility functions for messages
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.classList.add("show");
  setTimeout(() => {
    errorElement.classList.remove("show");
  }, 5000);
}

function showSuccess(elementId, message) {
  const successElement = document.getElementById(elementId);
  successElement.textContent = "✓ " + message;
  successElement.classList.add("show");
  successElement.style.display = "block";
  successElement.style.color = "#22c55e";
  successElement.style.backgroundColor = "#dcfce7";
  setTimeout(() => {
    successElement.classList.remove("show");
  }, 5000);
}

// Close modals when clicking outside
window.onclick = function (event) {
  const updateModal = document.getElementById("updateModal");
  const passwordModal = document.getElementById("passwordModal");
  const editUserModal = document.getElementById("editUserModal");

  if (event.target === updateModal) {
    closeUpdateModal();
  }
  if (event.target === passwordModal) {
    closePasswordModal();
  }
  if (event.target === editUserModal) {
    closeEditUserModal();
  }
};

// Load profile on page load
if (window.location.pathname === "/crud") {
  loadProfile();
}
