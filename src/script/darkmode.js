const dunkelmodusKnopf = document.querySelector("#dl-modus");
const dunkelmodusKnopfText = document.querySelector("#dl-modus span");
const dunkelmodusKnopfIkon = document.querySelector("#dl-modus img");
const seite = document.querySelector("html");

dunkelmodusKnopf.addEventListener("click", () => {
    seite.classList.toggle("dark");

    if (seite.classList.contains("dark")) {
        dunkelmodusKnopfText.textContent = "hell"
        dunkelmodusKnopfIkon.src = "./src/assets/icons/icon-sonne.svg";
    } else {
        dunkelmodusKnopfText.textContent = "dunkel";
        dunkelmodusKnopfIkon.src = "./src/assets/icons/icon-mond.svg";
    }
    
});