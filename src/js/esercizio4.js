// Un utente sta compilando un profilo; seleziona tutti gli input e valida che non siano vuoti quando il form viene inviato

console.log("log caricato");

const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

const inputs = $all("input");
const button = $one("button");

button.addEventListener("click", (event) => {
    event.preventDefault();
    inputs.forEach(i => {
        if (i.value.length === 0) {
            alert("campi non validi")
        }
    });
})
