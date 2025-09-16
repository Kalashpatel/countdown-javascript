// ====================== Countdown Timer ======================
let countdownInterval;
let isRunning = true;

const targetDate = new Date("Jan 1, 2026 00:00:00").getTime();
const timerEl = document.getElementById("timer");
const toggleBtn = document.getElementById("toggleBtn");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0){
    clearInterval(countdownInterval);
    timerEl.textContent = "Time's up! The event has started ";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  timerEl.textContent = `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}

function startCountdown() {
  countdownInterval = setInterval(updateCountdown, 1000);
}

function toggleCountdown() {
  if (isRunning) {
    clearInterval(countdownInterval);
    isRunning = false;
    toggleBtn.textContent = " Resume";
  } else {
    startCountdown();
    isRunning = true;
    toggleBtn.textContent = " Pause";
  }
}

toggleBtn.addEventListener("click", toggleCountdown);
startCountdown(); 

// ====================== Quotes Slider ======================
const quotes = [
  "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  "Believe you can and you're halfway there.",
  "The best way to get started is to quit talking and begin doing.",
  "Your limitation—it's only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones."
];

let quoteIndex = 0;
const quoteEl = document.getElementById("quote");
const prevQuoteBtn = document.getElementById("prevQuote");
const nextQuoteBtn = document.getElementById("nextQuote");

function showQuote(index) {
  quoteEl.textContent = `" ${quotes[index]} "`;
}

function nextQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  showQuote(quoteIndex);
}

function prevQuote() {
  quoteIndex = (quoteIndex - 1 + quotes.length) % quotes.length;
  showQuote(quoteIndex);
}

let quoteInterval = setInterval(nextQuote, 4000);

nextQuoteBtn.addEventListener("click", () => {
  nextQuote();
  resetQuoteInterval();
});

prevQuoteBtn.addEventListener("click", () => {
  prevQuote();
  resetQuoteInterval(); 
});

function resetQuoteInterval() {
  clearInterval(quoteInterval);
  quoteInterval = setInterval(nextQuote, 4000);
}

showQuote(quoteIndex);

// ====================== Modal Popup ======================
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");

setTimeout(() => {
  modal.style.display = "block";
}, 5000);

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
