
const form = document.getElementById("form");
const button = document.getElementById("btn1");
const message = document.getElementById("message");

function checkForm() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const age = document.getElementById("age").value;
    const password = document.getElementById("password").value;
    const course = document.getElementById("course").value;

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (
        name !== "" &&
        email !== "" &&
        phone !== "" &&
        age !== "" &&
        password !== "" &&
        course !== "" &&
        gender !== null &&
        form.checkValidity()
    ) {
        button.disabled = false;
    } else {
        button.disabled = true;
    }
}

form.addEventListener("input", checkForm);
form.addEventListener("change", checkForm);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (form.checkValidity()) {

        message.textContent = "Registration Successful!";

        form.reset();
        button.disabled = true;

    } else {
        form.reportValidity();
    }

});
