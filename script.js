const questionElement = document.querySelector(".quizz__question");
const cardsFlex = document.querySelector(".cards");
const buttonElement = document.querySelector(".quizz__button");
const quizzForm = document.querySelector(".quiz__form");
const cardTemplate = document
  .querySelector(".quizz-answer-template")
  .content.querySelector(".card__answer");

const data = [
  {
    question: "Income level",
    answer: ["red", "blue", "green", "purlple"],
    values: [1, 22, 13, 4],
  },
  {
    question: "Spending level",
    answer: ["Yes, more than 1", "Yes, only 1", "Yes, one on the way", "No"],
    values: [1, 2, 3, 4],
  },
  {
    question: "Deal level",
    answer: ["yes, very much", "Yeah", "I could eat something", "not at all"],
    values: [1, 2, 3, 4],
  },
  {
    question: "Online level",
    answer: ["18 or less", "19 - 25", "26 - 40", "40 or more"],
    values: [1, 2, 3, 4],
  },
];

let total = 0;
let questionNumber = 0;
getAnswers(questionNumber);
questionElement.textContent = data[questionNumber].question;

function getAnswers(number) {
  const answerArray = data[number].answer;

  function getAnswerInput(answer, number) {
    const cardElement = cardTemplate.cloneNode(true);
    const answerElement = cardElement.querySelector(".quizz__answer_label");
    const answerInput = cardElement.querySelector(".quizz__answer");
    answerElement.textContent = answer;
    answerInput.id = `quizzAnswer${number + 1}`;
    answerElement.setAttribute("for", `quizzAnswer${number + 1}`);

    return cardElement;
  }

  answerArray.forEach((answer, index) => {
    cardsFlex.append(getAnswerInput(answer, index));
  });
}

function handleSubmit(evt) {
  evt.preventDefault();

  if (questionNumber <= data.length - 1) {
    questionNumber += 1;
    questionNumber === 3
      ? (buttonElement.textContent = "Submit")
      : (buttonElement.textContent = "Next");
  } else {
    questionNumber = 0;
  }
  console.log(buttonElement.textContent);
  console.log(questionNumber);
}

quizzForm.addEventListener("submit", (evt) => {
  handleSubmit(evt);

  const checkedCard = cardsFlex.querySelectorAll(":checked");
  const checkedCardId = checkedCard[0].id;
  const checkedCardPosition =
    Number(checkedCardId.charAt(checkedCardId.length - 1)) - 1;
  const answerValue =
    questionNumber > 0
      ? data[questionNumber - 1].values[checkedCardPosition]
      : 0;

  const oldCards = cardsFlex.querySelectorAll(".card__answer");
  oldCards.forEach((card) => {
    card.remove();
  });

  if (questionNumber <= 3) {
    getAnswers(questionNumber);
    questionElement.textContent = data[questionNumber].question;
  } else {
    // go to result page
  }

  total += answerValue;
  console.log(total);
});
