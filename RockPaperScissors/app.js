let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};


const drawGame = () => {
    msg.innerText = "🤝 It's a Tie!";
    msg.style.background = "rgba(255, 255, 255, 0.5)";
    msg.style.color = "#30204F";
};


const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `🎉 You Won! 🏆 Your ${userChoice} beats ${compChoice}`;
        msg.style.background = "#059669";
        msg.style.color = "white";

    } else {
        compScore++;
        compScorePara.innerText = compScore;

        msg.innerText = `😭 You Lost! 💔 ${compChoice} beats your ${userChoice}`;
        msg.style.background = "#E11D48";
        msg.style.color = "white";
    }
};


const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        
        showWinner(userWin, userChoice, compChoice);
    }
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


















































































// Development checks
console.log("✅ Rock Paper Scissors JavaScript loaded successfully!");
console.log("Game buttons detected:", choices.length);
console.log("User score element:", userScorePara ? "Connected" : "Not found");
console.log("Computer score element:", compScorePara ? "Connected" : "Not found");
console.log("Result message element:", msg ? "Connected" : "Not found");

