//Un utente sta scrivendo un commento; conta i caratteri rimanenti in tempo reale mentre scrive
//keydown
// cuonter-- (span)

const text = document.querySelector("#commento");
const contatore = document.querySelector("#count");

const max = 100;

text.addEventListener("input", () => {
    contatore.textContent = max - text.value.length
})