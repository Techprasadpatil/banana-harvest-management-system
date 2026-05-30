// ==========================
// GET FORM
// ==========================

const registerForm =
    document.getElementById("registerForm");

// ==========================
// SUBMIT FORM
// ==========================

registerForm.addEventListener(
    "submit",

    async function (event) {

        // STOP REFRESH
        event.preventDefault();

        // ==========================
        // GET INPUT VALUES
        // ==========================

        const fullName =
            document.getElementById("fullName").value;

        const email =
            document.getElementById("email").value;

        const phone =
            document.getElementById("phone").value;

        const username =
            document.getElementById("username").value;

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const role =
            document.getElementById("role").value;

        // ==========================
        // PASSWORD CHECK
        // ==========================

        if (password !== confirmPassword) {

            alert("Passwords do not match");

            return;
        }

        // ==========================
        // DATA OBJECT
        // ==========================

        const registerData = {

            fullName: fullName,
            email: email,
            phone: phone,
            username: username,
            password: password,
            role: role
        };

        // ==========================
        // API CALL
        // ==========================

        try {

            const response = await fetch(

                "http://localhost:8080/users/register",

                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(registerData)
                }
            );

            // ==========================
            // SUCCESS
            // ==========================

            if (response.ok) {

                alert("Registration Successful");

                window.location.href =
                    "success.html";
            }

            // ==========================
            // ERROR
            // ==========================

            else {

                const errorData =
                    await response.json();

                alert(
                    "Registration Failed : "
                    + JSON.stringify(errorData)
                );
            }

        }

        catch (error) {

            console.log(error);

            alert("Server connection failed");
        }
    }
);