function checkPassword() {
    var user = document.getElementById("userid").value;
    var pass = document.getElementById("password").value;
    var confirmPass = document.getElementById("confirm").value;

    if (pass === confirmPass) {
        localStorage.setItem("userid", user);
        localStorage.setItem("password", pass);

        window.location.href = "login.html";
        return false;
    } else {
        alert("Passwords do not match!");
        return false;
    }
}

function loginUser() {
    var user = document.getElementById("userid").value;
    var pass = document.getElementById("password").value;

    var storedUser = localStorage.getItem("userid");
    var storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "home.html";
        return false;
    } else {
        alert("Invalid User ID or Password");
        return false;
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

function checkLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}
