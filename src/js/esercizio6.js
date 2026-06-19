//  Devi svuotare un carrello; cancella l'articolo quando viene cliccato il pulsante corrispondente

console.log("log caricato");


const buttons = document.querySelectorAll(".rimuovi");


buttons.forEach(button => {
    button.addEventListener("click", () =>
        button.parentElement.remove())
});