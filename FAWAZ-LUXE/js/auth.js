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






// LOGIN FORM

let loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        

        let email = document.getElementById("email").value.trim().toLowerCase();
        let password = document.getElementById("password").value;
        let errorMessage = document.getElementById("error-message");

        

        let users = JSON.parse(localStorage.getItem("users")) || [];

        

        let validUser = users.find(user =>
            user.email === email && user.password === password
        );

        errorMessage.style.color = "#c0392b";

    

        if (!email || !password) {
            errorMessage.innerText = "Please fill in all fields.";

        } else if (!validUser) {
            errorMessage.innerText = "Invalid email or password.";

        } else {

            

            let currentUser = {
                fullName: validUser.fullName,
                email: validUser.email
            };

            localStorage.setItem("currentUser", JSON.stringify(currentUser));

            errorMessage.style.color = "green";
            errorMessage.innerText = "Login successful!";

            loginForm.reset();

            

            setTimeout(function () {
                window.location.href = "index.html";
            }, 1500);
        }
    });
}



// PAGE PROTECTION

let currentPage = window.location.pathname.split("/").pop();

let protectedPages = [
    "index.html",
    "cart.html",
    "order.html",
    ""
];

if (protectedPages.includes(currentPage)) {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        window.location.replace("login.html");
    }
}

// LOGOUT FUNCTION

function logout() {
    localStorage.removeItem("currentUser");

    window.location.replace("login.html");
}


// PREVENT REPEATED LOGIN

let authPages = ["signup.html", "login.html"];

if (authPages.includes(currentPage)) {

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (currentUser) {
        window.location.replace("index.html");
    }
}