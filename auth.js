// LOGIN

let loginBtn =
    document.getElementById(
        "loginBtn"
    );

if (loginBtn) {

    loginBtn.onclick = function () {

        const username =
            document.getElementById(
                "username"
            ).value;

        const password =
            document.getElementById(
                "password"
            ).value;

        const savedUser =
            localStorage.getItem(
                "username"
            );

        const savedPass =
            localStorage.getItem(
                "password"
            );

        if (
            username === savedUser &&
            password === savedPass
        ) {

            localStorage.setItem(
                "loggedIn",
                "true"
            );

            window.location.href =
                "index.html";
        }
        else {

            alert(
                "Invalid Login"
            );
        }
    };
}


// REGISTER

let registerBtn =
    document.getElementById(
        "registerBtn"
    );

if (registerBtn) {

    registerBtn.onclick = function () {

        const username =
            document.getElementById(
                "newUser"
            ).value;

        const password =
            document.getElementById(
                "newPass"
            ).value;

        localStorage.setItem(
            "username",
            username
        );

        localStorage.setItem(
            "password",
            password
        );

        alert(
            "Registration Successful!"
        );

        window.location.href =
            "login.html";
    };
}


// LOGOUT

let logoutBtn =
    document.getElementById(
        "logoutBtn"
    );

if (logoutBtn) {

    logoutBtn.onclick = function () {

        localStorage.removeItem(
            "loggedIn"
        );

        window.location.href =
            "login.html";
    };
}