// Simple Quiz Game
// - Multiple choice
// - Score tracking
// - Single countdown timer for whole quiz
// - High score saved to localStorage

document.addEventListener("DOMContentLoaded", () => {
    // CONFIG
    const QUIZ_TIME = 60; // seconds for whole quiz
    const AUTO_ADVANCE = true; // after selection, auto move to next Q after short delay
  
    // ELEMENTS
    const startScreen = document.getElementById("start-screen");
    const startBtn = document.getElementById("start-btn");
    const quizScreen = document.getElementById("quiz-screen");
    const endScreen = document.getElementById("end-screen");
  
    const timerEl = document.getElementById("timer");
    const scoreEl = document.getElementById("score");
    const questionEl = document.getElementById("question");
    const choicesEl = document.getElementById("choices");
    const nextBtn = document.getElementById("next-btn");
  
    const finalScoreEl = document.getElementById("final-score");
    const totalQEl = document.getElementById("total-q");
    const highScoreEl = document.getElementById("high-score");
    const restartBtn = document.getElementById("restart-btn");
    const quizTimeDisplay = document.getElementById("quiz-time");
  
    // QUESTIONS - example set (replace or expand)
    const questions = [
      {
        q: "Which language runs in a web browser?",
        choices: ["Python", "C#", "JavaScript", "Java"],
        answer: 2
      },
      {
        q: "What does CSS stand for?",
        choices: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        answer: 0
      },
      {
        q: "Which HTML tag is used to include JavaScript?",
        choices: ["<script>", "<js>", "<javascript>", "<code>"],
        answer: 0
      },
      {
        q: "Which built-in method sorts the elements of an array?",
        choices: ["changeOrder()", "order()", "sort()", "arrSort()"],
        answer: 2
      },
      {
        q: "Which company developed the React library?",
        choices: ["Google", "Facebook (Meta)", "Microsoft", "Twitter"],
        answer: 1
      }
    ];
  
    // state
    let currentIndex = 0;
    let score = 0;
    let timeLeft = QUIZ_TIME;
    let timerId = null;
    let acceptingAnswers = false;
  
    // initialize display values
    quizTimeDisplay.textContent = QUIZ_TIME;
    totalQEl.textContent = questions.length;
    highScoreEl.textContent = localStorage.getItem("quiz_highscore") || 0;
  
    // start quiz
    startBtn.addEventListener("click", startQuiz);
    restartBtn.addEventListener("click", resetToStart);
    nextBtn.addEventListener("click", () => setQuestion(currentIndex + 1));
  
    function startQuiz(){
      startScreen.classList.add("hidden");
      endScreen.classList.add("hidden");
      quizScreen.classList.remove("hidden");
  
      currentIndex = 0;
      score = 0;
      timeLeft = QUIZ_TIME;
      scoreEl.textContent = score;
      timerEl.textContent = timeLeft;
  
      setQuestion(currentIndex);
      startTimer();
    }
  
    function resetToStart(){
      endScreen.classList.add("hidden");
      startScreen.classList.remove("hidden");
    }
  
    function startTimer(){
      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0){
          clearInterval(timerId);
          finishQuiz();
        }
      }, 1000);
    }
  
    function finishQuiz(){
      clearInterval(timerId);
      quizScreen.classList.add("hidden");
      endScreen.classList.remove("hidden");
  
      finalScoreEl.textContent = score;
      totalQEl.textContent = questions.length;
  
      // update high score
      const prevHigh = Number(localStorage.getItem("quiz_highscore") || 0);
      if (score > prevHigh){
        localStorage.setItem("quiz_highscore", score);
        highScoreEl.textContent = score;
      } else {
        highScoreEl.textContent = prevHigh;
      }
    }
  
    function setQuestion(index){
      // if beyond last question, finish
      if (index >= questions.length){
        finishQuiz();
        return;
      }
      currentIndex = index;
      nextBtn.disabled = true;
  
      // show question
      const item = questions[currentIndex];
      questionEl.textContent = `${currentIndex + 1}. ${item.q}`;
  
      // build choices
      choicesEl.innerHTML = "";
      item.choices.forEach((choiceText, i) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = choiceText;
        btn.dataset.index = i;
        btn.addEventListener("click", onChoice);
        choicesEl.appendChild(btn);
      });
  
      acceptingAnswers = true;
    }
  
    function onChoice(e){
      if (!acceptingAnswers) return;
      acceptingAnswers = false;
  
      const btn = e.currentTarget;
      const selected = Number(btn.dataset.index);
      const correctIndex = questions[currentIndex].answer;
  
      // disable all choices
      document.querySelectorAll(".choice-btn").forEach(b => {
        b.classList.add("disabled");
        b.disabled = true;
      });
  
      // show correct/wrong
      if (selected === correctIndex){
        btn.classList.add("correct");
        score++;
        scoreEl.textContent = score;
      } else {
        btn.classList.add("wrong");
        // highlight the correct one
        const correctBtn = Array.from(document.querySelectorAll(".choice-btn"))
          .find(b => Number(b.dataset.index) === correctIndex);
        if (correctBtn) correctBtn.classList.add("correct");
      }
  
      // enable next
      nextBtn.disabled = false;
  
      // optionally auto advance
      if (AUTO_ADVANCE){
        setTimeout(() => {
          setQuestion(currentIndex + 1);
        }, 900);
      }
    }
  });
  