const bar = document.getElementById('bar')
const close = document.getElementById('close')
const nav = document.getElementById('navbar')

if (bar) {
    bar.addEventListener('click' , () => {
        nav.classList.add('active')
    })
}
if (close) {
    close.addEventListener('click' , () => {
        nav.classList.remove('active')
    })
}

/*const form = document.getElementById("signupForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if(password !== confirmPassword){
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Registration Successful");

    window.location.href = "login.html";
});


const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if(email === savedEmail && password === savedPassword){
        alert("Login Success");
        window.location.href = "index.html";
    }else{
        alert("Wrong Email or Password");
    }
});*/
const form = document.getElementById("signupForm");

if (form) {
    form.addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if(password !== confirmPassword){
            alert("Passwords do not match");
            return;
        }

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        alert("Registration Successful");
        window.location.href = "index.html";
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const savedEmail = localStorage.getItem("email");
        const savedPassword = localStorage.getItem("password");

        if(email === savedEmail && password === savedPassword){
            alert("Login Success");
            window.location.href = "Home.html";
        } else {
            alert("Wrong Email or Password");
        }
    });
}

// Email.js

emailjs.init("hh-WSnkM4bP_6Mph6");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.send("service_wtgvh2n", "template_ppsk3np", {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    })
    .then(function() {
        alert("Message Sent Successfully");
        contactForm.reset();
    })
    .catch(function(error) {
        console.log(error);
        alert("Failed To Send Message");
    });
});


