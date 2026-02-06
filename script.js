const text = "Will you be my Valentine, Babeeee? 💕";
let index = 0;
const typing = document.getElementById("typing");

function typeText() {
  if (index < text.length) {
    typing.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeText, 80);
  }
}

typeText();
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const phrases = [
  "pls 😭",
  "don’t do this 💔",
  "are you sure? 🥺",
  "I’m scared 😭",
  "last chance 😢"
];

noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
  const y = Math.random() * (window.innerHeight - noBtn.clientHeight);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
  noBtn.innerText = randomPhrase;
});
yesBtn.addEventListener("click", () => {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "confetti";
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDelay = Math.random() + "s";
    document.body.appendChild(heart);
  }

  setTimeout(() => {
    document.body.innerHTML = `
      <div class="final">
        <h1>I KNEW IT 😭💖</h1>
        <p>
          Thank you babeee😭i promise to love you and cherish you,<br>
          my one and only, the love of my lifee,<br>
          my Valentine forever 💐
        </p>
        <span>💘 💕 💖 💞 💓</span>
      </div>
    `;
  }, 1500);
});
const valentine = new Date("Feb 14, 2026 00:00:00").getTime();
const countdown = document.getElementById("countdown");

setInterval(() => {
  const now = new Date().getTime();
  const diff = valentine - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  countdown.innerText = `⏳ ${days} days until Valentine’s Day 💖`;
}, 1000);

