function togglePassword(inputId, button) {
    let password = document.getElementById(inputId);

    if (password.type === "password") {
        password.type = "text";
        button.innerText = "Hide";
    } else {
        password.type = "password";
        button.innerText = "Show";
    }
}


let signupForm = document.getElementById("signup-form");

if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

    

        let fullName = document.getElementById("full-name").value.trim();
        let email = document.getElementById("email").value.trim().toLowerCase();
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirm-password").value;
        let errorMessage = document.getElementById("error-message");


        // REGEX PATTERNS

        let nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/;
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let passwordRegex = /^.{6,}$/;



        let users = JSON.parse(localStorage.getItem("users")) || [];

        let existingUser = users.find(user => user.email === email);

        errorMessage.style.color = "#c0392b";


        if (!fullName || !email || !password || !confirmPassword) {
            errorMessage.innerText = "Please fill in all fields.";

        } else if (!nameRegex.test(fullName)) {
            errorMessage.innerText = "Please enter a valid name.";

        } else if (!emailRegex.test(email)) {
            errorMessage.innerText = "Please enter a valid email.";

        } else if (!passwordRegex.test(password)) {
            errorMessage.innerText = "Password must be at least 6 characters.";

        } else if (password !== confirmPassword) {
            errorMessage.innerText = "Passwords do not match.";

        } else if (existingUser) {
            errorMessage.innerText = "Email already registered.";

        } else {

        

            let newUser = {
                fullName: fullName,
                email: email,
                password: password
            };

            users.push(newUser);


        

            localStorage.setItem("users", JSON.stringify(users));


        

            errorMessage.style.color = "green";
            errorMessage.innerText = "Account created successfully!";

            signupForm.reset();


        

            setTimeout(function () {
                window.location.href = "login.html";
            }, 1500);
        }
    });
}