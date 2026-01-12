const startScreen = document.getElementById("starting");
const quizScreen = document.getElementById("quizstart");
const resultScreen = document.getElementById("results");
const startButton = document.getElementById("starting-btn");
const restartButton = document.getElementById("restart-btn");
const questionText = document.getElementById("questiontext");
const answersContainer = document.getElementById("answers-box");
const currentQuestionSpan = document.getElementById("present-qsn");
const totalQuestionsSpan = document.getElementById("all-qns");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const progressBar = document.getElementById("progress");
const questionPool = [
  {
    question: "A number is divisible by 2 if:",
    answers: [
      { text: "It ends in 0 or 5", correct: false },
      { text: "It ends in an even digit", correct: true },
      { text: "Sum of digits is divisible by 3", correct: false },
      { text: "It ends in 9", correct: false },
    ],
  },
  {
    question: "A number is divisible by 3 if:",
    answers: [
      { text: "It ends in 0", correct: false },
      { text: "Sum of its digits is divisible by 3", correct: true },
      { text: "It is even", correct: false },
      { text: "Last two digits are divisible by 4", correct: false },
    ],
  },
  {
    question: "Which number is divisible by 5?",
    answers: [
      { text: "123", correct: false },
      { text: "248", correct: false },
      { text: "670", correct: true },
      { text: "999", correct: false },
    ],
  },
  {
    question: "A number is divisible by 4 if:",
    answers: [
      { text: "Sum of digits is divisible by 4", correct: false },
      { text: "Last two digits are divisible by 4", correct: true },
      { text: "It ends in 0", correct: false },
      { text: "It is divisible by 2", correct: false },
    ],
  },
  {
    question: "Which number is divisible by 6?",
    answers: [
      { text: "15", correct: false },
      { text: "18", correct: true },
      { text: "25", correct: false },
      { text: "49", correct: false },
    ],
  },
  {
    question: "A number is divisible by 9 if:",
    answers: [
      { text: "It ends in 9", correct: false },
      { text: "Sum of digits is divisible by 9", correct: true },
      { text: "Last digit is 0", correct: false },
      { text: "It is even", correct: false },
    ],
  },
  {
    question: "Which number is divisible by 10?",
    answers: [
      { text: "345", correct: false },
      { text: "780", correct: true },
      { text: "999", correct: false },
      { text: "123", correct: false },
    ],
  },
  {
    question: "A number is divisible by 8 if:",
    answers: [
      { text: "Last three digits are divisible by 8", correct: true },
      { text: "Last digit is even", correct: false },
      { text: "Sum of digits is divisible by 8", correct: false },
      { text: "It ends in 0", correct: false },
    ],
  },
  {
    question: "Which number is divisible by 11?",
    answers: [
      { text: "121", correct: true },
      { text: "123", correct: false },
      { text: "145", correct: false },
      { text: "200", correct: false },
    ],
  },
  {
    question: "A number is divisible by 12 if:",
    answers: [
      { text: "It is divisible by 3 and 4", correct: true },
      { text: "It is divisible by 2 only", correct: false },
      { text: "It ends in 0", correct: false },
      { text: "Sum of digits is divisible by 12", correct: false },
    ],
  },
];

const QUESTIONS_PER_LEVEL = 5; 
let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

function getRandomQuestions(pool, count) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answersDisabled = false;

  quizQuestions = getRandomQuestions(questionPool, QUESTIONS_PER_LEVEL);

  totalQuestionsSpan.textContent = quizQuestions.length;
  maxScoreSpan.textContent = quizQuestions.length;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;

  const progressPercent =
    (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent =
      "You're close to failing, concentrate on studies!";
  } else {
    resultMessage.textContent =
      "Very poor performance. School ki poe sadukoooo...!";
  }
}

function restartQuiz() {
  startQuiz();
}

function Home() {
  window.open("quiz-levels.html", "_self");
}

function Next() {
  window.open("question2.html", "_self");
}
