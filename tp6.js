document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formulaire");

    const nom = document.getElementById("nom");
    const prenom = document.getElementById("prenom");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    nom.addEventListener("keydown", function () {
        nom.style.border = "2px solid orange";
    });

    prenom.addEventListener("keydown", function () {
        prenom.style.border = "2px solid orange";
    });

 
    nom.addEventListener("keyup", function () {
        if (nom.value === "") {
            nom.style.border = "2px solid red";
        } else {
            nom.style.border = "2px solid green";
        }
    });

    prenom.addEventListener("keyup", function () {
        if (prenom.value === "") {
            prenom.style.border = "2px solid red";
        } else {
            prenom.style.border = "2px solid green";
        }
    });

    email.addEventListener("keyup", function () {
        if (email.value.indexOf("@") === -1) {
            email.style.border = "2px solid red";
        } else {
            email.style.border = "2px solid green";
        }
    });

    password.addEventListener("keyup", function () {
        if (password.value.length < 6) {
            password.style.border = "2px solid red";
        } else {
            password.style.border = "2px solid green";
        }
    });

    function verifierInputs() {

        if (nom.value === "") {
            return false;
        }

        if (prenom.value === "") {
            return false;
        }

        if (email.value.indexOf("@") === -1) {
            return false;
        }

        if (password.value.length < 6) {
            return false;
        }

        return true;
    }


    form.addEventListener("submit", function (e) {

        if (!verifierInputs()) {
            alert("Veuillez corriger les erreurs !");
            e.preventDefault();
        }

    });

});