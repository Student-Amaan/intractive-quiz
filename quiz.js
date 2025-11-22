const questions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Trainer Marking Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Marking Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false },
    ],
  },
  {
    id: 2,
    question: "Which CSS property controls text size?",
    answers: [
      { text: "font-size", correct: true },
      { text: "text-style", correct: false },
      { text: "text-size", correct: false },
      { text: "font-weight", correct: false },
    ],
  },
  {
    id: 3,
    question: "Inside which HTML element do we put JavaScript?",
    answers: [
      { text: "navigate", correct: false },
      { text: "link", correct: false },
      { text: "javascrip", correct: false },
      { text: "script", correct: true },
    ],
  },
  {
    id: 4,
    question: "Which company developed JavaScript?",
    answers: [
      { text: "Microsoft", correct: false },
      { text: "apple", correct: false },
      { text: "Netscape", correct: true },
      { text: "Google", correct: false },
    ],
  },
  {
    id: 5,
    question: "Which keyword is used to declare a constant in JavaScript?",
    answers: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: true },
      { text: "constant", correct: false },
    ],
  },
  {
    id: 6,
    question: "Which symbol is used for comments in JavaScript?",
    answers: [
      { text: "//", correct: true },
      { text: "*/*", correct: false },
      { text: "#", correct: false },
      { text: "$", correct: false },
    ],
  },
  {
    id: 7,
    question: "What does CSS stand for?",
    answers: [
      { text: "Creative Style System", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Color Styling System", correct: false },
      { text: "Computer Style Sheets", correct: false },
    ],
  },
  {
    id: 8,
    question: "Which method is used to print something in the console?",
    answers: [
      { text: "console.log()", correct: true },
      { text: "print()", correct: false },
      { text: "log()", correct: false },
      { text: "document.write()", correct: false },
    ],
  },
  {
    id: 9,
    question: "Which HTML tag is used to display an image?",
    answers: [
      { text: "img", correct: true },
      { text: "image", correct: false },
      { text: "pic", correct: false },
      { text: "frame", correct: false },
    ],
  },
  {
    id: 10,
    question: "Which of the following is a JavaScript framework?",
    answers: [
      { text: "Laravel", correct: false },
      { text: "Django", correct: false },
      { text: "React", correct: true },
      { text: "Flask", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answers) => {
    const button = document.createElement("button");
    button.innerHTML = answers.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answers.correct) {
      button.dataset.correct = answers.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }

    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Reset";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
