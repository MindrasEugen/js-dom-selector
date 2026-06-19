//In un form, abilita il tasto "Registrati" solo se il checkbox della privacy è selezionato

const checkbox = document.querySelector("#privacy");
const button = document.querySelector("#registrati");

checkbox.addEventListener("change", () => {
    button.disabled = !checkbox.checked;
});