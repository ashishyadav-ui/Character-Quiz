// =====================================
// LOGIN CHECK
// =====================================
if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

// =====================================
// QUIZ DATA
// =====================================
let currentQuestion = "";
let questionsData = {};
let resultsData = {};
const scores = {};
const history = [];
let questionNumber = 1;
const totalQuestions = 10;

// =====================================
// DOM
// =====================================
const quizContainer = document.getElementById("quiz");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const resultScreen = document.getElementById("result-screen");
const resultCard = document.getElementById("result-card");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");
const counter = document.getElementById("counter");

// =====================================
// LOAD QUESTIONS
// =====================================
async function loadQuestions() {

    try {

        const response = await fetch("questions.json");

        if (!response.ok) {
            throw new Error("Cannot load questions.json");
        }

        const data = await response.json();

        questionsData = data.questions;
        resultsData = data.results;

        currentQuestion = data.start;

        renderQuestion();

    } catch (error) {

        console.error(error);

        quizContainer.innerHTML = `
            <p style="color:red;">
                Failed to load questions:
                ${error.message}
            </p>
        `;
    }
}

// =====================================
// RENDER QUESTION
// =====================================
function renderQuestion() {

    quizContainer.innerHTML = "";

    console.log(currentQuestion);
    console.log(questionsData[currentQuestion]);

    if (!questionsData[currentQuestion]) {
        showResult();
        return;
    }

    const question = questionsData[currentQuestion];


    const progress =
    ((questionNumber - 1) / totalQuestions) * 100;

    progressBar.style.width =
        progress + "%";

    counter.textContent =
    `Question ${questionNumber} of ${totalQuestions}`;

    const questionDiv =
        document.createElement("div");

    questionDiv.className = "question";

    questionDiv.innerHTML = `
        <h2>${question.text}</h2>
    `;

    const optionsDiv =
        document.createElement("div");

    optionsDiv.className = "options";

    question.options.forEach((option, index) => {

        const label =
            document.createElement("label");

        label.className = "option-card";

        label.innerHTML = `
            <input
                type="radio"
                name="option"
                value="${index}"
            >
            <span>${option.label}</span>
        `;

        optionsDiv.appendChild(label);
    });

    questionDiv.appendChild(optionsDiv);

    quizContainer.appendChild(questionDiv);

    nextBtn.disabled = true;

    document
        .querySelectorAll('input[name="option"]')
        .forEach(radio => {

            radio.addEventListener(
                "change",
                () => {
                    nextBtn.disabled = false;
                }
            );
        });

    prevBtn.disabled =
        history.length === 0;
}

// =====================================
// NEXT
// =====================================
nextBtn.addEventListener("click", () => {

    const selected =
        document.querySelector(
            'input[name="option"]:checked'
        );

    if (!selected) return;

    const question =
        questionsData[currentQuestion];

    const option =
        question.options[selected.value];

    scores[option.character] =
        (scores[option.character] || 0)
        + option.points;

    history.push({
        question: currentQuestion,
        option: option
    });

    if (option.next === null) {
        showResult();
        return;
    }
 questionNumber++;

    currentQuestion =
        option.next;

    renderQuestion();
});

// =====================================
// PREVIOUS
// =====================================
prevBtn.addEventListener("click", () => {

    if (history.length === 0)
        return;

    const last =
        history.pop();

    scores[last.option.character] -=
        last.option.points;

    currentQuestion =
        last.question;

    renderQuestion();
});

// =====================================
// SHOW RESULT
// =====================================
function showResult() {

    quizContainer.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    progressBar.style.width = "100%";

    counter.textContent =
        "Quiz Completed";

    let winner = "";

    let highest = 0;

    for (const character in scores) {

        if (scores[character] > highest) {

            highest =
                scores[character];

            winner =
                character;
        }
    }

    const result =
        resultsData[winner];

    if (!result) {

        resultCard.innerHTML =
            "<h2>No Result Found</h2>";

        return;
    }

    resultCard.innerHTML = `
        <img
            src="${result.image}"
            alt="${result.name}"
            style="
                width:200px;
                border-radius:20px;
                margin-bottom:20px;
            "
        >

        <h2>${result.name}</h2>

        <p>${result.description}</p>

        <h3>
            Score: ${highest}
        </h3>
    `;
}

// =====================================
// RESTART QUIZ
// =====================================
restartBtn.addEventListener("click", () => {

    // Reset all scores
    Object.keys(scores).forEach(key => {
        delete scores[key];
    });

    // Clear history
    history.length = 0;

    // Reset question number
    questionNumber = 1;

    // Reset progress bar
    progressBar.style.width = "0%";

    // Hide result screen
    resultScreen.classList.add("hidden");

    // Show quiz again
    quizContainer.classList.remove("hidden");

    // Reload first question
    fetch("questions.json")
        .then(response => response.json())
        .then(data => {

            currentQuestion = data.start;

            renderQuestion();
        });
});

// =====================================
// LOGOUT
// =====================================
if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("loggedIn");

        window.location.href =
            "login.html";
    });
}

// =====================================
// START QUIZ
// =====================================
loadQuestions();