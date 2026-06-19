console.log("log caricato");

const $one = document.querySelector.bind(document);

const spana = $one("#chiudi");

const notifica = $one("#notifica");

spana.addEventListener("click", () => {
    console.log("cliccato");

    notifica.style.display = "none";// nasconde un elemento

    notifica.remove();// elimina completamente un elemento dal DOM
    // DOM = document object manipulation
})
