console.log("log caricato");

const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);


const btn = $one("#theme-switch");

btn.addEventListener("click", () => {
    $one("body").classList.toggle("dark-mode");
})
