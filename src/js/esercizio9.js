// Devi evidenziare una riga di una tabella al passaggio del mouse

const righe = document.querySelectorAll("tr");

righe.forEach(riga => {
    riga.addEventListener("mouseover", () => {
        riga.style.backgroundColor = "lightblue"
    });
    riga.addEventListener("mouseout", () => {
        riga.style.backgroundColor = "";
    })
});