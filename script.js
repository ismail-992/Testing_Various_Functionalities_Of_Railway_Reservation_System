function login() {
    const user = document.getElementById("loginUsername").value.trim();
    const pass = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("loginMessage");

    if (!user || !pass) {
        msg.textContent = "Please fill in both fields!";
    } else if (user !== "user" || pass !== "1234") {
        msg.textContent = "Invalid username or password!";
    } else {
        msg.style.color = "green";
        msg.textContent = "Login successful!";
    }
}

function registerJourney() {
    const from = document.getElementById("fromStation").value.trim();
    const to = document.getElementById("toStation").value.trim();
    const date = document.getElementById("journeyDate").value.trim();
    const train = document.getElementById("trainNumber").value.trim();
    const msg = document.getElementById("registerMessage");

    if (!from || !to || !date || !train) {
        msg.textContent = "Please fill all journey details!";
    } else if (train !== "Train123") {
        msg.textContent = "Train not scheduled!";
    } else {
        msg.style.color = "green";
        msg.textContent = "Journey registered successfully!";
    }
}

function payNow() {
    const card = document.getElementById("cardNumber").value.trim();
    const name = document.getElementById("cardName").value.trim();
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    const msg = document.getElementById("paymentMessage");

    if (!card || !name || !expiry || !cvv) {
        msg.textContent = "Please fill all payment fields!";
    } else {
        msg.style.color = "green";
        msg.textContent = "Payment successful!";
    }
}
