let min = 1;
let max = 20;
let secret = random(min, max);
let score = 20;
let highscore = 0;

function random(min, max) {
    return Math.trunc(Math.random() * (max - min + 1)) + min;
}

document.querySelector(".setRange").addEventListener("click", function () {
    min = Number(document.getElementById("min").value);
    max = Number(document.getElementById("max").value);

    if (min >= max || min < 0) {
        alert("Invalid range!");
        return;
    }

    resetGame();
});

document.querySelector(".check").addEventListener("click", function () {
    const guess = Number(document.querySelector(".number").value);

    if (!guess) {
        msg("⛔ Please enter a number!");
        return;
    }

    if (guess === secret) {
        msg("🎉 Correct Number!");
        document.querySelector(".correctNumber h1").textContent = secret;
        document.body.style.backgroundColor = "green";

        if (score > highscore) {
            highscore = score;
            document.querySelector(".high").textContent = highscore;
        }
        return;
    }

    score--;
    document.querySelector(".score").textContent = score;

    let diff = Math.abs(guess - secret);

    if (score <= 0) {
        msg("💀 You lost!");
        document.querySelector(".score").textContent = 0;
        return;
    }

    if (diff <= 2) msg("🔥 Very Close!");
    else if (diff <= 5) msg("⚠️ Close...");
    else if (guess > secret) msg("📈 Too High!");
    else msg("📉 Too Low!");
});

document.querySelector(".playAgain").addEventListener("click", resetGame);

function resetGame() {
    secret = random(min, max);
    score = 20;

    document.querySelector(".score").textContent = score;
    document.querySelector(".correctNumber h1").textContent = "?";
    msg("Start guessing...");
    document.querySelector(".number").value = "";
}

function msg(text) {
    document.querySelector(".text").textContent = text;
}
