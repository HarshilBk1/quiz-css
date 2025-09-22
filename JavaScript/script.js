
let data = [
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Creative Style System",
            "Computer Styled Sections",
            "Colorful Style Syntax"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which property is used to change the text color in CSS?",
        options: ["font-color", "color", "text-color", "background-color"],
        answer: "color"
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["text-size", "font-style", "font-size", "text-style"],
        answer: "font-size"
    },
    {
        question: "Which CSS property is used to change the background color?",
        options: ["bgcolor", "background-color", "color", "background"],
        answer: "background-color"
    },
    {
        question: "What is the correct CSS syntax to make all <p> elements bold?",
        options: [
            "p {font-weight: bold;}",
            "  p style='bold'  ",
            "p {text-style: bold;}",
            "p {style: bold;}"
        ],
        answer: "p {font-weight: bold;}"
    },
    {
        question: "How do you select an element with id 'header' in CSS?",
        options: ["#header", ".header", "header", "*header"],
        answer: "#header"
    },
    {
        question: "How do you select all elements with class 'container'?",
        options: [".container", "#container", "container", "*container"],
        answer: ".container"
    },
    {
        question: "Which property is used for spacing between letters?",
        options: ["line-height", "letter-spacing", "word-spacing", "spacing"],
        answer: "letter-spacing"
    },
    {
        question: "What is the default position value of an element in CSS?",
        options: ["fixed", "absolute", "static", "relative"],
        answer: "static"
    },
    {
        question: "Which CSS property is used to make text italic?",
        options: ["font-weight", "font-style", "text-decoration", "font-italic"],
        answer: "font-style"
    }
];




//this for start button click
const startBtn = document.getElementById("startbtn");
const startFrame = document.querySelector(".startFrame");
const quizFrame = document.querySelector(".quizeFrame");
const completePage = document.querySelector(".complitePage");
let score = document.getElementById('score').innerHTML = "1";



quizFrame.style.display = "none";
completePage.style.display = "none";


startBtn.addEventListener("click", function () {
    startFrame.style.display = "none";
    quizFrame.style.display = "block";
    completePage.style.display = "none";


    startTimer();

    //   let interval2 = setInterval(()=>{

    //      document.getElementById('timer').innerHTML = " "+secend;
    //      secend--;
    //      if(secend < 0){
    //         clearInterval(interval2);
    //         index++;
    //      }
    //     },1000);

});


let index = 0;
let timer;

// let timeLeft = 10;


function startQuestion(index) {

    let questions = document.getElementById('question').innerHTML = data[index].question;
    let opt1 = document.getElementById('option1').innerHTML = data[index].options[0];
    let opt2 = document.getElementById('option2').innerHTML = data[index].options[1];
    let opt3 = document.getElementById('option3').innerHTML = data[index].options[2];
    let opt4 = document.getElementById('option4').innerHTML = data[index].options[3];


    // index =0;
    // startQuestion(index);

    document.querySelectorAll(".quizeAnswer").forEach(opt => {
        opt.style.backgroundColor = "";   // remove green/red
        opt.style.pointerEvents = "auto"; // re-enable clicking
    });

}

let count = 0;
function checkAnswer(selectedOption) {
    let correctAnswer = data[index].answer;
    let userAnswer = selectedOption.querySelector("p").innerText;

    if (userAnswer === correctAnswer) {
        selectedOption.style.backgroundColor = "green";
        // score++;
        document.getElementById('score').innerText = score;
        count++;
    } else {
        selectedOption.style.backgroundColor = "red";


    }

    // disable all options until Next
    document.querySelectorAll(".quizeAnswer").forEach(opt => {
        opt.style.pointerEvents = "none";
    });

    clearInterval(timer); // stop timer after answer
}
function startTimer() {
    timeLeft = 15;
    document.getElementById('timer').innerText = timeLeft;

    clearInterval(timer); // clear old timer
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').innerText = timeLeft;

        if (timeLeft < 0) {
            clearInterval(timer);
            nextque();

        }
    }, 1000);
}

const nextBtn = document.querySelector(".nextBtn");

function nextque() {
    clearInterval(timer);
    index++;
    if (index < data.length) {
        score++;
        document.getElementById('score').innerHTML = score;
        startQuestion(index);

        startTimer();
    } else {
        showResult();

    }
}
nextBtn.addEventListener("click", () => {
    nextque();
});

document.querySelectorAll(".quizeAnswer").forEach(option => {
    option.addEventListener("click", () => checkAnswer(option));
});

function showResult() {
    quizFrame.style.display = "none";   // hide quiz
    completePage.style.display = "block"; // show result

    // Add results inside completePage
    completePage.innerHTML = `
        <div class="col-12 d-flex justify-content-center">
            <img src="./Images/confetti.png" alt="">
        </div>
        <h4 class="text-center mt-2"> Quiz Completed !</h4>
        <p class="text-center mt-3">You answered <b>${count}</b> out of <b>${data.length}</b> questions correctly.</p>
      
        <div class="col-12 d-flex justify-content-center mt-4">
            <button class="tryAgain btn btn-primary">Try Again</button>
        </div>
    `;

    // Restart handler
    document.querySelector(".tryAgain").addEventListener("click", () => {
        index = 0;
        score = 0;
        document.getElementById('score').innerText = score;
        completePage.style.display = "none";
        quizFrame.style.display = "block";
        startQuestion(index);
        startTimer();
    });
}



startQuestion(index);


