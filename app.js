let gameSeq = [];
let userSeq = [];

let num = ["one", "two", "three", "four"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (!started) {
    started = true;
    levelUp();
  }
});

function flashbtn(btn) {
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 200);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;

  let randIdx = Math.floor(Math.random() * num.length);
  let randColor = num[randIdx];
  let randBtn = document.querySelector(`#${randColor}`);

  gameSeq.push(randColor);
  console.log("gameSeq:", gameSeq);

  flashbtn(randBtn);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
   h2.innerHTML = `Game Over! Your score is ${level}. Press any key to restart.`;

    resetGame();
  }
}

function btnPress() {
  let btn = this;

  flashbtn(btn);

  let userColor = btn.id;
  userSeq.push(userColor);

  console.log("userSeq:", userSeq);

  checkAns(userSeq.length - 1);
}

function resetGame() {
  started = false;
  level = 0;
  gameSeq = [];
}

let allbtns = document.querySelectorAll(".btn");
allbtns.forEach(btn => btn.addEventListener("click", btnPress));
