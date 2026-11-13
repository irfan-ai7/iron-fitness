       const menuBtn = document.getElementById("menu-btn");
        const navbar = document.getElementById("navbar");

        menuBtn.addEventListener("click", function () {
            navbar.classList.toggle("active");
        });

        // Close menu after clicking a link

        document.querySelectorAll("#navbar a").forEach(link => {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
            });
        });

        // Frontend contact form demo

        const form = document.getElementById("contact-form");
        const message = document.getElementById("form-message");

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            message.textContent =
                "Thank you! Your form was submitted in this demo.";

            form.reset();
        });

        // whatsapp open direct


        // let form = document.getElementById("contact-form");

        // form.addEventListener("submit", function (e) {

        //     e.preventDefault();

        //     // Get form values
        //     let name = document.getElementById("name").value;
        //     let email = document.getElementById("email").value;
        //     let phone = document.getElementById("phone").value;
        //     let message = document.getElementById("message").value;

        //     // Your WhatsApp number
        //     let whatsappNumber = "919038318687";

        //     // Create message
        //     let whatsappMessage =
        //         "Hello! New Contact Form Message\n\n" +
        //         "Name: " + name + "\n" +
        //         "Email: " + email + "\n" +
        //         "Phone: " + phone + "\n" +
        //         "Message: " + message;

        //     // Encode message
        //     let url = "https://wa.me/" + whatsappNumber +
        //         "?text=" + encodeURIComponent(whatsappMessage);

        //     // Open WhatsApp
        //     window.open(url, "_blank");

        // });