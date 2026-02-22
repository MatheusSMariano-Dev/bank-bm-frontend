const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const senha = document.getElementById("senha");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;

    if (email.value.trim() === "") {
        showError(email, "Campo obrigatório");
        valid = false;
    } else {
        clearError(email);
    }

    if (senha.value.length < 6) {
        showError(senha, "Senha deve ter no mínimo 6 caracteres");
        valid = false;
    } else {
        clearError(senha);
    }

    if (valid) {
        alert("Login validado (aqui entra API futuramente)");
    }
});

function showError(input, message) {
    const inputGroup = input.parentElement;
    const small = inputGroup.querySelector("small");
    small.innerText = message;
    input.style.border = "1px solid red";
}

function clearError(input) {
    const inputGroup = input.parentElement;
    const small = inputGroup.querySelector("small");
    small.innerText = "";
    input.style.border = "1px solid #ccc";
}
