let num1, num2;

function generateQuestion() {
    num1 = Math.floor(Math.random() * 20) + 1;
    num2 = Math.floor(Math.random() * 20) + 1;

    document.getElementById("question").innerText = `Berapa ${num1} + ${num2}?`;
    document.getElementById("result").innerText = "";
    document.getElementById("answer").value = "";
}

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById("answer").value);
    const correct = num1 + num2;

    if (userAnswer === correct) {
        document.getElementById("result").innerText = "Benar!";
        document.getElementById("result").style.color = "green";
    } else {
        document.getElementById("result").innerText = `Salah! Jawabannya: ${correct}`;
        document.getElementById("result").style.color = "red";
    }
}

generateQuestion();