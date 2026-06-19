console.log("log caricato");

const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

const button = $one("button");

console.log(button);

let contatore = 1;

button.addEventListener("click", () => {
    button.textContent = "click:" + contatore++;
})