const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Array of quiz questions
const questions = [
    {
        question: "1. Which language runs in a web browser?",
        options: ["A. Java", "B. C", "C. JavaScript", "D. Python"],
        answer: "C"
    },
    {
        question: "2. Which company developed JavaScript?",
        options: ["A. Microsoft", "B. Netscape", "C. Apple", "D. Google"],
        answer: "B"
    },
    {
        question: "3. Which keyword declares a constant?",
        options: ["A. let", "B. var", "C. const", "D. static"],
        answer: "C"
    },
    {
        question: "4. Which symbol is used for comments in JavaScript?",
        options: ["A. //", "B. ##", "C. <!-- -->", "D. **"],
        answer: "A"
    },
    {
        question: "5. Which array method creates a new array?",
        options: ["A. push()", "B. map()", "C. pop()", "D. shift()"],
        answer: "B"
    }
];

let score = 0;
let currentQuestion = 0;
const totalTime = 60000;

// Display welcome message
function welcome() {
    console.log("=================================");
    console.log("      JavaScript CLI Trivia");
    console.log("=================================");
    console.log(`You have ${totalTime / 1000} seconds.`);
    console.log("Type A, B, C, or D.");
    console.log("");
}

// Ask questions one by one
function askQuestion() {
    if (currentQuestion >= questions.length) {
        endQuiz();
        return;
    }

    const q = questions[currentQuestion];

    console.log(q.question);

    q.options.forEach(option => console.log(option));

    rl.question("Your answer: ", answer => {

        if (answer.trim().toUpperCase() === q.answer) {
            console.log("✅ Correct!\n");
            score++;
        } else {
            console.log(`❌ Incorrect! Correct answer: ${q.answer}\n`);
        }

        currentQuestion++;
        askQuestion();
    });
}

// End quiz
function endQuiz() {

    console.log("=================================");
    console.log("Quiz Complete!");
    console.log(`Score: ${score}/${questions.length}`);

    const percentage = (score / questions.length) * 100;

    console.log(`Percentage: ${percentage}%`);

    if (percentage >= 80) {
        console.log("Excellent!");
    } else if (percentage >= 60) {
        console.log("Good Job!");
    } else {
        console.log("Keep Practicing!");
    }

    // Array iteration method
    console.log("\nQuestions Answered:");

    questions
        .map((q, index) => `${index + 1}. ${q.question}`)
        .forEach(item => console.log(item));

    rl.close();
}

// Timer
const timer = setTimeout(() => {
    console.log("\n⏰ Time is up!");
    endQuiz();
}, totalTime);

// Start game
welcome();

rl.question("Press Enter to begin...", () => {
    askQuestion();
});

rl.on("close", () => {
    clearTimeout(timer);
    process.exit(0);
});
