const btn1 = document.querySelector('.btnup');
const content = document.querySelector('.content');
const btn2 = document.querySelector('.reset');
const btn3 = document.querySelector('.btndown');
const timerEl = document.querySelector('.countdown');
const btn4 = document.querySelector('.btnstart');
const bestScoreEl = document.querySelector('.bstscore');
const click = document.querySelector('.click');
const vis = document.querySelector('.vis');
const cps = document.querySelector('.cps');
const conatiner = document.querySelector('.container');


let count = 0;
let clickCount = 0;
let calc = 0;
let tap = 0;

btn1.disabled = true;
btn2.disabled = true;
btn3.disabled = true;

let timeLeft = 30;
let intervalId = null;
let bestScore = Number(localStorage.getItem('bestScore')) || 0;

bestScoreEl.textContent = bestScore;

btn1.addEventListener('click', countup);
btn2.addEventListener('click', reset);
btn3.addEventListener('click', countDownClick);
btn4.addEventListener('click', startGame);



function countup() {

  tap++;
  // clickCount++;

  // calc = Math.ceil(clickCount/10);
  // cps.innerText = calc;



  // clickCount++;

  // setInterval(() => {
  //   cps.innerText = clickCount;
  //   clickCount = 0;
  // }, 3000);

  calc = Math.round(tap / 30);
  console.log(calc);
  cps.innerText = calc;


  content.textContent = Number(content.textContent || 0) + 1;
  count++;
  console.log(count);
  if (count > 20) {// Click Counter Turns Red When > 20
    content.style.color = "red";
  }
}

function reset() {
  content.textContent = 0;
  count = 0;
  content.style.color = "black";
  btn4.style.transform = "scale(1)";
}

function countDownClick() {
  tap++;
  // clickCount++;
  content.textContent = Number(content.textContent || 0) - 1;
  count--;
  console.log(count);
  if (count < 20) {
    content.style.color = "black";
  }
}

function startGame() {


  btn4.textContent = "start";


  btn4.disabled = true;
  btn1.disabled = false;
  btn2.disabled = false;
  btn3.disabled = false;

  // Button Grows When You Click
  btn4.style.transform = "scale(1.5)";

  // "Click Me!" Message Flashes on Start
  click.style.display = "block";
  setTimeout(() => {
    click.style.display = "none";
  }, 1000);

  count = 0;
  content.style.color = "black";
  // reset timer and content for a new round
  timeLeft = 30;
  content.textContent = 0;
  timerEl.textContent = timeLeft;

  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      endGame();
    }
  }, 1000);
}

function endGame() {
 
  btn4.textContent = "play again!";
  tap = 0;
  cps.innerText = 0;
  btn4.style.transform = "scale(1)";
  content.textContent = 0;
  // Disable game control buttons
  btn1.disabled = true;
  btn2.disabled = true;
  btn3.disabled = true;

  // Re-enable the start button
  btn4.disabled = false;

  content.style.color = "black";
  // read current score (do this before resetting)
  console.log(content);
  const currentScore = count;

  if (currentScore > bestScore) {
    conatiner.style.backgroundColor = "gold";

    // Confetti on New High Score
    setTimeout(() => {
      conatiner.style.backgroundColor = "white";
    },2000);
    bestScore = currentScore;
    localStorage.setItem('bestScore', bestScore);
    bestScoreEl.textContent = bestScore;
    // alert("🎉 New High Score: " + bestScore);
  } else {
    alert("Time's up! Final count: " + currentScore);
  } 
  count = 0;
}

