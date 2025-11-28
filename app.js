function login() {
    let username = document.getElementById("usernameInput").value;

    if (username.trim() === "") {
        alert("Ad yazmalısan!");
        return;
    }

    localStorage.setItem("username", username);
    window.location = "chat.html";
}
