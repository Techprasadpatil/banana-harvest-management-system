// =========================
// LOGIN BUTTON
// =========================

const loginButton =
    document.getElementById("loginButton");

// =========================
// BUTTON CLICK
// =========================

loginButton.addEventListener(
    "click",

    function(){

        // REDIRECT TO LOGIN

        window.location.href =
            "login.html";
    }
);