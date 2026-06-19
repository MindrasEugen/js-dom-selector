// Un campo password richiede una validazione; mostra un messaggio di errore se l'utente esce lascia l'input senza aver scritto nulla


const psw = document.querySelector("#pwd");
const message = document.querySelector("#errore");

psw.addEventListener("blur", () => {
    if (psw.value.trim() === "") {
        message.textContent = "La password non puo essere vuota"
    } else {
        message.textContent = ""
    }
})