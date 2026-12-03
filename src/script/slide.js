const pfeilLinks = document.querySelector("#linke-pfeil-container");
const pfeilRechts = document.querySelector("#rechte-pfeil-container");
const folie = document.querySelector("#folie");
const folienTitel = document.querySelector("#folientitle");
const folienText = document.querySelector("#folientext");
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

pfeilRechts.addEventListener("click", () => {
  folienNum += 1;

  if (folienNum < folien.length) {
    folie.src = folien[folienNum].bild;
  } else {
    folienNum = 0;
    folie.src = folien[folienNum].bild;
  }
});

pfeilLinks.addEventListener("click", () => {
  console.log("hello world from links");

  if (folienNum === 0) {
    folienNum = folien.length;
  }

  folienNum -= 1;

  if (folienNum < folien.length) {
    folie.src = folien[folienNum].bild;
  } else {
    folienNum = folien.length - 1;
  }
});
