console.log("scriprt caricato");

const $one = document.querySelector.bind(document);
// seleziona il primo elemento che corisponde a quel seletore
const $all = document.querySelectorAll.bind(document)
// seleziona tutti gli elementi che corispondono a quel seletore
// restituisce un ARRAY


// const title = ducument.querySelector("inserire il seletore")
// const title = $one("inserisci il seletore")

// entrambe le costanti fanno la stessa cosa

// da una lista senza classi o id, per selezionare un specifico elemento
// si puo usare le seguente sintasi:
// const title = $one("h1:nth-child(n)");
// dove "n"- rapresenta l'indice del elemento della lista



// dichiariazione di variabili
const button = $one("button");
const input = $one("#nuovo-articolo");
const list = $one("#lista")

button.addEventListener("click", () => {
    const inputValue = input.value;

    if (inputValue.length === 0) {
        return;
    }

    const newItem = document.createElement("li");
    newItem.textContent = inputValue;
    list.appendChild(newItem);
    console.log(inputValue);
    input.value = " ";
    input.focus();
})