function login() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username == "Anushiya" && password == "1234") {

        document.getElementById("login").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        document.getElementById("welcome").innerHTML = "Welcome, " + username;

        var today = new Date();
        document.getElementById("datetime").innerHTML = today;

    }
    else {
        alert("Invalid Username or Password");
    }
}

function logout() {

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("login").style.display = "block";

}