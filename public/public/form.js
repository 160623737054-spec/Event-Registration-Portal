document.getElementById("registrationForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const userData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            event: document.getElementById("event").value,
            gender: document.getElementById("gender").value
        };

        try {
            const response = await fetch("/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            const result = await response.json();

            document.getElementById("message").textContent =
                result.message;

            if (response.ok) {
                document.getElementById("registrationForm").reset();
            }

        } catch (error) {
            document.getElementById("message").textContent =
                "Unable to connect to the server.";
        }
    });
