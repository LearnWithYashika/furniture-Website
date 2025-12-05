document.addEventListener("DOMContentLoaded", function() {

    // ===== SIGNUP FORM =====
    const signupForm = document.querySelector("#Signup form");
    if(signupForm){
        signupForm.addEventListener("submit", function(e){
            e.preventDefault();

            const fname = document.getElementById("fname").value.trim();
            const lname = document.getElementById("lname").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const birthday = document.getElementById("Birthday").value;
            const email = document.getElementById("email").value.trim();
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value;

            // Regex patterns
            const specialChar = /[!@#$%&*]/;
            const digit = /[0-9]/;
            const uppercase = /[A-Z]/;
            const phonePattern = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;

            // Validate required fields
            if(!fname || !lname || !birthday || !email || !username || !password){
                alert("Please fill in all required fields.");
                return;
            }

            // Validate phone
            if(phone && !phonePattern.test(phone)){
                alert("Phone number must be in the format 123-456-7890");
                return;
            }

            // Validate password
            if(password.length < 8 || !specialChar.test(password) || !digit.test(password) || !uppercase.test(password)){
                alert("Password must be at least 8 characters, contain 1 uppercase letter, 1 digit, and 1 special character.");
                return;
            }

            // Check if username exists
            if(localStorage.getItem(username)){
                alert("Username already exists. Choose another one.");
                return;
            }

            // Save user
            const userData = { fname, lname, phone, birthday, email, password };
            localStorage.setItem(username, JSON.stringify(userData));

            alert("Registration successful!");
            signupForm.reset();
            window.location.href = "Login.html"; // Redirect to login
        });
    }

    // ===== LOGIN FORM =====
    const loginForm = document.querySelector("#Login form");
    if(loginForm){
        loginForm.addEventListener("submit", function(e){
            e.preventDefault();

            const username = document.getElementById("Username").value.trim();
            const password = document.getElementById("password").value;

            if(!username || !password){
                alert("Please enter both username and password.");
                return;
            }

            const userData = localStorage.getItem(username);
            if(!userData){
                alert("No account found with this username.");
                return;
            }

            const user = JSON.parse(userData);
            if(user.password !== password){
                alert("Incorrect password.");
                return;
            }

            alert("Login successful!");
            loginForm.reset();
            // Redirect to About
            window.location.href = "About.html";
        });
    }

});
