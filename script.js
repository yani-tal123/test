import { questions } from "./questions.js";
import { creatureResults } from "./results.js";

const section = document.querySelector("section");
const questionNumber = document.getElementById("questionNumber");


//QUESTION COUNTER

let questionCounter;

if (localStorage.getItem("questionCounter")) {
  questionCounter = Number(JSON.parse(localStorage.getItem("questionCounter")));
  console.log("from storage");
} else {
  questionCounter = 1;
  localStorage.setItem("questionCounter", JSON.stringify(questionCounter));
  console.log("new counter");
}


//ПЕРЕМЕШАТЬ ВАРИАНТЫ ОТВЕТА

function shuffleArray() {
  let array = [0, 1, 2, 3];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}


//GENERATE HEADING AND QUESTIONS
function generateContent() {
  let newQuestion = {};
  newQuestion.heading = questions[questionCounter - 1].heading;
  let newOptions = [];
  const shuffledNumbers = shuffleArray();

  shuffledNumbers.forEach(number => {
    newOptions.push(questions[questionCounter - 1].options[number]);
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

  questionNumber.textContent = `Вопрос ${questionCounter}/4`;
}

generateContent()


//ПОДСЧИТАТЬ РЕЗУЛЬТАТ

let results = [];

if (localStorage.getItem("results")) {
  results = JSON.parse(localStorage.getItem("results"));
  console.log("from storage");
} else {
  const tempResults = [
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
  localStorage.setItem("results", JSON.stringify(tempResults));
  results = tempResults;
  console.log("new results");
}

let result = "";


//ADD POINT AND CHANGE TO NEW CONTENT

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

  questionCounter++;

  if (questionCounter === 5) {
    displayResult();
  } else {
    localStorage.setItem("questionCounter", JSON.stringify(questionCounter));
    console.log("new counter");
    generateContent();
  }
});


//ПОКАЗАТЬ РЕЗУЛЬТАТ

function displayResult() {
  let finalResult;
  creatureResults.forEach(creature => {
    if (creature.id === result.name) {
      finalResult = creature;
    }
  });

  localStorage.setItem("finalResult", JSON.stringify(finalResult));

  document.location.href = './result.html';
}
