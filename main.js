const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Lisbon"],
        answer: "Paris"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Jupiter", "Mars", "Saturn"],
        answer: "Jupiter"
    },
    {
        question: "What is the chemical symbol for water?",
        options: ["H2O", "O2", "CO2", "NaCl"],
        answer: "H2O"
    },
    {
        question: "Who wrote \"To Kill a Mockingbird\"?",
        options: ["Harper Lee", "Jane Austen", "J.K. Rowling", "Stephen King"],
        answer: "Harper Lee"
    },
    {
        question: "What is the tallest mountain in the world?",
        options: ["K2", "Kangchenjunga", "Lhotse", "Mount Everest"],
        answer: "Mount Everest"
    },
    {
        question: "What is 8 * 7?",
        options: ["54", "56", "64", "68"],
        answer: "56"
    },
    {
        question: "What is the square root of 81?",
        options: ["7", "8", "9", "10"],
        answer: "9"
    }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-button");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const scoreSpan = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);

function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    score = 0;
    currentQuestionIndex = 0;
    showQuestion();
}

function showQuestion() {
    answerSelected = false;
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach(option => {
        const optionElement = document.createElement("div");
        optionElement.textContent = option;
        optionElement.classList.add("option");
        optionElement.addEventListener("click", () => selectAnswer(optionElement, option));
        optionsContainer.appendChild(optionElement);
    });
}

function selectAnswer(selectedElement, selectedOption) {
    if (answerSelected) {
        return; 
    }
    answerSelected = true;

    const correctAnswer = quizData[currentQuestionIndex].answer;

    if (selectedOption === correctAnswer) {
        score++;
        selectedElement.classList.add("correct");
    } else {
        selectedElement.classList.add("incorrect");
        Array.from(optionsContainer.children).forEach(child => {
            if (child.textContent === correctAnswer) {
                child.classList.add("correct");
            }
        });
    }
}

function nextQuestion() {
    if (!answerSelected) {
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreSpan.textContent = `${score} / ${quizData.length}`;
}
