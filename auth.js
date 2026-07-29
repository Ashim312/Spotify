/* ---------- SIGN UP ---------- */
function signup() {
    const username = document.getElementById("su-username").value;
    const email = document.getElementById("su-email").value;
    const password = document.getElementById("su-password").value;

    if (!username || !email || !password) {
        alert("All fields required");
        return;
    }

    if (!email.includes("@")) {
        alert("Invalid email");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    alert("Signup successful!");
    window.location.href = "login.html";
}

/* ---------- LOGIN ---------- */
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("No account found. Please sign up.");
        return;
    }

    if (email === user.email && password === user.password) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid credentials");
    }
}

/* ---------- PROTECT DASHBOARD ---------- */
function checkAuth() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

/* ---------- LOGOUT ---------- */
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}
