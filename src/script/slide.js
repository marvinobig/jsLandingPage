const pfeilLinks = document.querySelector("#linke-pfeil-container");
const pfeilRechts = document.querySelector("#rechte-pfeil-container");
const folie = document.querySelector("#folie");
const folienTitel = document.querySelector("#folientitle");
const folienText = document.querySelector("#folientext");
const schiebAnzeige = document.querySelector("#schiebanzeige");
let folienNum = 0;
const folien = [
    {
        bild: "./src/assets/imgs/slide-1-sonnenaufgang.svg",
        titel: "Sonnenaufgang",
        text: "Der Einsteigerkurs startet früh, wenn das Wasser noch ruhig ist.",
    },
    {
        bild: "./src/assets/imgs/slide-2-mit-tempo.svg",
        titel: "Mit Tempo",
        text: "Im Aufbaukurs lernst du, den Wind zu lesen und das Boot zu trimmen.",
    },
    {
        bild: "./src/assets/imgs/slide-3-nachttoern.svg",
        titel: "Nachttörn",
        text: "Eine Nacht auf dem Wasser, wenn es still wird und die Sterne rauskommen.",
    },
];

function folienDaten(folienArray, folienNum, folienData) {
    return folienArray[folienNum][folienData];
}

function erstelleAnzeige() {
    folien.forEach(() => {
        const punkt = document.createElement("span");
        punkt.classList.add("h-3", "w-3", "rounded-full", "transition-all", "duration-300", "motion-reduce:transition-none");
        schiebAnzeige.appendChild(punkt);
    });
}

function aktualisiereAnzeige() {
    const punkte = schiebAnzeige.querySelectorAll("span");

    punkte.forEach((punkt, index) => {
        punkt.classList.toggle("px-5", index === folienNum);
        punkt.classList.toggle("bg-black", index === folienNum);
        punkt.classList.toggle("dark:bg-white", index === folienNum);
        punkt.classList.toggle("bg-stone-300", index !== folienNum);
    });
}

erstelleAnzeige();
aktualisiereAnzeige();

pfeilRechts.addEventListener("click", () => {
    folienNum += 1;

    if (folienNum < folien.length) {
        folie.src = folienDaten(folien, folienNum, "bild");
        folienTitel.textContent = folienDaten(folien, folienNum, "titel");
        folienText.textContent = folienDaten(folien, folienNum, "text");
    } else {
        folienNum = 0;
        folie.src = folienDaten(folien, folienNum, "bild");
        folienTitel.textContent = folienDaten(folien, folienNum, "titel");
        folienText.textContent = folienDaten(folien, folienNum, "text");
    }

    aktualisiereAnzeige();
});

pfeilLinks.addEventListener("click", () => {
    if (folienNum === 0) {
        folienNum = folien.length;
    }

    folienNum -= 1;
    folie.src = folienDaten(folien, folienNum, "bild");
    folienTitel.textContent = folienDaten(folien, folienNum, "titel");
    folienText.textContent = folienDaten(folien, folienNum, "text");

    aktualisiereAnzeige();
});
