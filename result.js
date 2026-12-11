import { creatureResults } from "./results.js";

const subHeader = document.querySelector("h3");
const header = document.querySelector("h1");
const body = document.querySelector("#result-description");
const image = document.querySelector("#img-result");
const restartBtn = document.querySelector("#restart-btn");

let finalResult = JSON.parse(localStorage.getItem("finalResult"));

console.log(finalResult);

subHeader.textContent = finalResult.subheading;
header.textContent = finalResult.name;
body.textContent = finalResult.description;

if (finalResult.name === "Ауисотль") {
  image.src = "./image.png";
} else {
  image.src = finalResult.img;
}

restartBtn.addEventListener("click", () => {
  localStorage.setItem("questionCounter", "1");
  localStorage.setItem("results", JSON.stringify(
    [
      {
        name: "yamauba",
        score: 0
      }, {
        name: "iblis",
        score: 0
      }, {
        name: "auisotl",
        score: 0
      }, {
        name: "durga",
        score: 0
      }
    ]
  ));
})

