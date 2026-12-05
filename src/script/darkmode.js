const dunkelmodusKnopf = document.querySelector("#dl-modus");
const dunkelmodusKnopfText = document.querySelector("#dl-modus span");
const dunkelmodusKnopfIkon = document.querySelector("#dl-modus img");
const seite = document.querySelector("html");
const modus = localStorage.getItem("dark");

function modusKnopf() {
    if (seite.classList.contains("dark")) {
        dunkelmodusKnopfText.textContent = "hell";
        dunkelmodusKnopfIkon.src = "./src/assets/icons/icon-sonne.svg";
        dunkelmodusKnopfIkon.alt = "sonne";
        localStorage.setItem("dark", "true");
    } else {
        dunkelmodusKnopfText.textContent = "dunkel";
        dunkelmodusKnopfIkon.src = "./src/assets/icons/icon-mond.svg";
        dunkelmodusKnopfIkon.alt = "mond";
        localStorage.removeItem("dark");
    }
}

if (modus === "true") {
    seite.classList.add("dark");

    modusKnopf();
}

dunkelmodusKnopf.addEventListener("click", () => {
    seite.classList.toggle("dark");

    modusKnopf();
});