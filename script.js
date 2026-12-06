import { questions } from "./questions.js";
import { creatureResults } from "./results.js";

const resultBtn = document.querySelector("button");
const section = document.querySelector("section");
const questionNumber = document.getElementById("questionNumber");

let questionArrayNumber = Number(questionNumber.textContent.slice(-3, -2)) - 1;
console.log(questionArrayNumber)


//ПЕРЕМЕШАТЬ ВАРИАНТЫ ОТВЕТА
function shuffleArray() {
  let array = [0, 1, 2, 3];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}


let newQuestion = {};
newQuestion.heading = questions[questionArrayNumber].heading;
let newOptions = [];
const shuffledNumbers = shuffleArray();

shuffledNumbers.forEach(number => {
  newOptions.push(questions[questionArrayNumber].options[number]);
});

newQuestion.options = newOptions;

let html = "";
html += `
  <div id="question">
    <h1>${newQuestion.heading}</h1>
    <div class="answers">
  `

newQuestion.options.forEach(option => {
  html += `
      <h3 data-id="${option.id}" class="${option.bgColor}-bg option"">${option.answer}</h3>
    `
});

html += `
    </div>
  </div>
  `

section.innerHTML = html;

/*

const shuffledQuestions = displayShuffledQuestions();








*/



//ПОДСЧИТАТЬ РЕЗУЛЬТАТ

let results = [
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
];

let result = "";

resultBtn.addEventListener("click", () => {
  let finalResult;
  creatureResults.forEach(creature => {
    if (creature.id === result.name) {
      finalResult = creature;
    }
  });
  console.log(finalResult);
});

document.addEventListener('click', (element) => {
  if (element.target.matches('.option')) {
    const creature = element.target.dataset.id;

    results.forEach(result => {
      if (result.name === creature) {
        result.score++;
      }
    });

    results.sort((a, b) => b.score - a.score);
    console.log(results);

    result = results[0];
  }
});


//ПОКАЗАТЬ ВОПРОС

//1. add counter (from 0 to 4) that will figure out which question to show + save to local storage
//2. the counter shows corresponding element from shuffledQuestions
//3. on click counter++ and checking whether it is larger than the array length/ if not - show again, if it is - show results
/*

let html = "";

shuffledQuestions.forEach(question => {

  html += `
    <div id="question">
      <h1>${question.heading}</h1>
      <div class="answers">
    `

  question.options.forEach(option => {
    html += `
        <h3 data-id="${option.id}" class="${option.bgColor}-bg option"">${option.answer}</h3>
      `
  });

  html += `
      </div>
    </div>
    `
})

*/
