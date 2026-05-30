// ==========================
// GET FORM
// ==========================

const loginForm =
    document.getElementById("loginForm");

// ==========================
// LOGIN SUBMIT
// ==========================

loginForm.addEventListener(

    "submit",

    async function (event) {

        // STOP REFRESH
        event.preventDefault();

        // ==========================
        // GET VALUES
        // ==========================

        const username =
            document.getElementById("username").value;

        const password =
            document.getElementById("password").value;

        // ==========================
        // REQUEST DATA
        // ==========================

        const loginData = {

            username: username,
            password: password
        };

        console.log(loginData);

        // ==========================
        // API CALL
        // ==========================

        try {

            const response = await fetch(

                "http://localhost:8080/users/login",

                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(loginData)
                }
            );

            // ==========================
            // SUCCESS
            // ==========================

            if (response.ok) {

                const data =
                    await response.json();

                console.log(data);

                // ==========================
                // SAVE JWT TOKEN
                // ==========================

                localStorage.setItem(
                    "token",
                    data.token
                );

                localStorage.setItem(
                    "username",
                    data.username
                );

                alert("Login Successful");

                // ==========================
                // REDIRECT
                // ==========================

                window.location.href =
                    "dashboard.html";
            }

            // ==========================
            // LOGIN FAILED
            // ==========================

            else {

                const errorText =
                    await response.text();

                console.log(errorText);

                alert(
                    "Invalid Username or Password"
                );
            }

        }

        // ==========================
        // SERVER ERROR
        // ==========================

        catch (error) {

            console.log(error);

            alert("Server connection failed");
        }
    }
);