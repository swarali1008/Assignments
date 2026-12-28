
document.addEventListener("DOMContentLoaded", function () {

    let forms = document.querySelectorAll("form[data-message]");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (form.id === "registerForm") {

                let password = document.getElementById("regPassword").value;
                let confirmPassword = document.getElementById("confirmPassword").value;

                if (password !== confirmPassword) {
                    alert("Password does not match!");
                    return;
                }
            }

            alert(form.dataset.message);
            form.reset();

        });

    });

});
