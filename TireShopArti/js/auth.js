function register() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Ju lutem plotësoni të gjitha fushat!");
        return;
    }

    if (localStorage.getItem(username)) {
        alert("Ky emër përdoruesi ekziston!");
        return;
    }

    localStorage.setItem(username, password);
    alert("Regjistrimi u krye me sukses! Tani mund të hyni.");
    window.location.href = "login.html";
}

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Ju lutem plotësoni të gjitha fushat!");
        return;
    }

    let storedPassword = localStorage.getItem(username);

    if (storedPassword === password) {
        alert("Hyrja u krye me sukses!");
        localStorage.setItem("loggedInUser", username);
        window.location.href = "index.html";
    } else {
        alert("Emri ose fjalëkalimi është i gabuar!");
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    alert("Dole nga llogaria!");
    window.location.href = "login.html";
}

function checkLogin() {
    let user = localStorage.getItem("loggedInUser");
    if (!user) {
        alert("Ju duhet të hyni në llogari!");
        window.location.href = "login.html";
    }
}
