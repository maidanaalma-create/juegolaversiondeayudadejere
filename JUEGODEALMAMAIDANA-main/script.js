/* =========================================================
   PAWS VS ROBOTS
   SCRIPT
========================================================= */

let playerName = "";
let selectedPet = "";
let selectedPetImage = "";
let questions = [];
let currentQuestion = 0;
let gameEnded = false;
let canAnswer = true;

/* =========================================================
   QUESTIONS
========================================================= */

const questionPool = [
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The cake ___ by Anna.",
        answers: ["is made"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The door ___ by Tom.",
        answers: ["is opened"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The ball ___ by John.",
        answers: ["is kicked"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The book ___ by Mary.",
        answers: ["is read"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The room ___ every day.",
        answers: ["is cleaned"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The food ___ by Mom.",
        answers: ["is cooked"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The dog ___ by the boy.",
        answers: ["is washed"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The picture ___ by Sarah.",
        answers: ["is painted"]
    },

    /* WAS / WERE */
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The cake ___ yesterday.",
        answers: ["was made"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The windows ___ yesterday.",
        answers: ["were cleaned"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The door ___ this morning.",
        answers: ["was opened"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "Complete: The toys ___ yesterday.",
        answers: ["were cleaned"]
    },

    /* COLORS */
    {
        type: "text",
        category: "COLORS",
        question: "What color is made when RED and YELLOW are mixed?",
        answers: ["orange"]
    },
    {
        type: "text",
        category: "COLORS",
        question: "What color is made when BLUE and YELLOW are mixed?",
        answers: ["green"]
    },
    {
        type: "text",
        category: "COLORS",
        question: "What color is made when BLUE and RED are mixed?",
        answers: ["purple"]
    },
    {
        type: "text",
        category: "COLORS",
        question: "What color is made when RED and WHITE are mixed?",
        answers: ["pink"]
    },
    {
        type: "text",
        category: "COLORS",
        question: "What color is made when BLACK and WHITE are mixed?",
        answers: ["gray", "grey"]
    },

    /* VOCABULARY */
    {
        type: "text",
        category: "VOCABULARY",
        question: "What is the English word for GATO?",
        answers: ["cat"]
    },
    {
        type: "text",
        category: "VOCABULARY",
        question: "What is the English word for PERRO?",
        answers: ["dog"]
    },
    {
        type: "text",
        category: "VOCABULARY",
        question: "What is the English word for CASA?",
        answers: ["house"]
    },
    {
        type: "text",
        category: "VOCABULARY",
        question: "What is the English word for LIBRO?",
        answers: ["book"]
    },
    {
        type: "text",
        category: "VOCABULARY",
        question: "What is the English word for ESCUELA?",
        answers: ["school"]
    },

    /* EASY VERBS */
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "What is the past of GO?",
        answers: ["went"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "What is the past of EAT?",
        answers: ["ate"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "What is the past of PLAY?",
        answers: ["played"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "What is the past of WATCH?",
        answers: ["watched"]
    },

    /* TYPING */
    {
        type: "typing",
        category: "TYPING",
        question: "Type this sentence: I like cats.",
        answers: ["i like cats"]
    },
    {
        type: "typing",
        category: "TYPING",
        question: "Type this sentence: My dog is happy.",
        answers: ["my dog is happy"]
    },

    /* EASY GRAMMAR */
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "Complete: I ___ a student.",
        answers: ["am"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "Complete: She ___ my friend.",
        answers: ["is"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "Complete: They ___ happy.",
        answers: ["are"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "Complete: He ___ a dog.",
        answers: ["has"]
    },
    {
        type: "text",
        category: "EASY ENGLISH",
        question: "Complete: I ___ pizza.",
        answers: ["like"]
    },

    /* LISTENING */
    {
        type: "listening",
        category: "LISTENING",
        question: "Listen and write the sentence you hear.",
        sentence: "The cake is made.",
        answers: ["the cake is made"]
    },
    {
        type: "listening",
        category: "LISTENING",
        question: "Listen and write the sentence you hear.",
        sentence: "The door is opened.",
        answers: ["the door is opened"]
    },
    {
        type: "listening",
        category: "LISTENING",
        question: "Listen and write the sentence you hear.",
        sentence: "The room is cleaned.",
        answers: ["the room is cleaned"]
    },

    /* PASSIVE VERY EASY */
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "The car ___ washed.",
        answers: ["is"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "The toys ___ cleaned.",
        answers: ["are"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "The cake ___ made yesterday.",
        answers: ["was"]
    },
    {
        type: "text",
        category: "PASSIVE VOICE",
        question: "The books ___ read yesterday.",
        answers: ["were"]
    }
];

/* =========================================================
   SHOW SCREEN
========================================================= */

function showScreen(id) {
    document
        .querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    const screen = document.getElementById(id);

    if (screen) {
        screen.classList.add("active");
    }
}

/* =========================================================
   MENU
========================================================= */

function showMenu() {
    showScreen("menuScreen");
}

/* =========================================================
   INFO
========================================================= */

function showInfo() {
    showScreen("infoScreen");
}

/* =========================================================
   NAME
========================================================= */

function showNameScreen() {
    showScreen("nameScreen");

    setTimeout(() => {
        const input = document.getElementById("playerNameInput");
        if (input) {
            input.focus();
        }
    }, 300);
}

function continueToPets() {
    const input = document.getElementById("playerNameInput");
    const name = input.value.trim();

    if (name === "") {
        input.placeholder = "Write your name";
        input.focus();
        return;
    }

    playerName = name;
    showScreen("petScreen");
}

/* =========================================================
   SELECT PET
========================================================= */

function selectPet(name, image) {
    selectedPet = name;
    selectedPetImage = image;
    startNewGame();
}

/* =========================================================
   START GAME
========================================================= */

function startNewGame() {
    currentQuestion = 0;
    gameEnded = false;
    canAnswer = true;

    const shuffled = shuffle([...questionPool]);
    questions = shuffled.slice(0, Math.min(10, shuffled.length));

    showScreen("gameScreen");
    showQuestion();
}

/* =========================================================
   SHUFFLE
========================================================= */

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

/* =========================================================
   SHOW QUESTION
========================================================= */

function showQuestion() {
    if (gameEnded) return;

    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }

    canAnswer = true;

    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("questionCategory").textContent =
        question.category;

    document.getElementById("questionText").textContent =
        question.question;

    const imageContainer = document.getElementById("questionImageContainer");
    const image = document.getElementById("questionImage");
    const listenButton = document.getElementById("listenButton");
    const answerInput = document.getElementById("answerInput");
    const feedback = document.getElementById("feedback");

    if (imageContainer) imageContainer.classList.remove("show");
    if (image) image.src = "";
    if (listenButton) listenButton.classList.remove("show");

    feedback.textContent = "";
    answerInput.value = "";
    answerInput.disabled = false;

    if (question.type === "listening") {
        listenButton.classList.add("show");
        setTimeout(() => {
            playListening();
        }, 500);
    }

    answerInput.focus();
}

/* =========================================================
   SUBMIT ANSWER
========================================================= */

function submitAnswer() {
    if (!canAnswer || gameEnded) return;

    const input = document.getElementById("answerInput");
    const userAnswer = normalizeAnswer(input.value);

    if (userAnswer === "") return;

    const question = questions[currentQuestion];

    const isCorrect = question.answers.some(
        answer => normalizeAnswer(answer) === userAnswer
    );

    canAnswer = false;

    if (isCorrect) {
        correctAnswer();
    } else {
        wrongAnswer();
    }
}

/* =========================================================
   NORMALIZE
========================================================= */

function normalizeAnswer(answer) {
    return answer
        .toLowerCase()
        .trim()
        .replace(/[.!?,]/g, "")
        .replace(/\s+/g, " ");
}

/* =========================================================
   CORRECT
========================================================= */

function correctAnswer() {
    const feedback = document.getElementById("feedback");
    feedback.textContent = "CORRECT!";

    setTimeout(() => {
        if (gameEnded) return;
        currentQuestion++;
        showQuestion();
    }, 800);
}

/* =========================================================
   WRONG
========================================================= */

function wrongAnswer() {
    const feedback = document.getElementById("feedback");
    feedback.textContent = "TRY AGAIN!";

    setTimeout(() => {
        if (gameEnded) return;
        currentQuestion++;
        showQuestion();
    }, 900);
}

/* =========================================================
   LISTENING
========================================================= */

function playListening() {
    const question = questions[currentQuestion];

    if (!question || question.type !== "listening") return;

    if (!("speechSynthesis" in window)) {
        alert("Your browser does not support listening.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(question.sentence);
    speech.lang = "en-US";
    speech.rate = 0.75;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

/* =========================================================
   END GAME
========================================================= */

function endGame() {
    if (gameEnded) return;

    gameEnded = true;

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    const resultMessage = document.getElementById("resultMessage");
    resultMessage.textContent = "MISSION COMPLETE!";

    showScreen("resultScreen");
}

/* =========================================================
   ENTER = CHECK ANSWER
========================================================= */

document.addEventListener("keydown", event => {
    if (
        event.key === "Enter" &&
        document.getElementById("gameScreen").classList.contains("active")
    ) {
        submitAnswer();
    }
});

/* =========================================================
   PARTICLES
========================================================= */

function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${5 + Math.random() * 8}s`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        container.appendChild(particle);
    }
}

/* =========================================================
   START
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    createParticles();
});