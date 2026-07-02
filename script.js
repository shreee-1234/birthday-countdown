// ==========================
// Countdown Timer
// ==========================

const birthday = new Date("August 3, 2026 00:00:00");

function updateCountdown() {

    const countdown = document.getElementById("countdown");
    if (!countdown) return;

    const now = new Date();
    const difference = birthday - now;

    if (difference <= 0) {
        countdown.innerHTML = "🎉 Happy Birthday My Love ❤️";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    countdown.innerHTML =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds ❤️`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================
// Envelope
// ==========================

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

function openEnvelope() {

    if (envelope) {
        envelope.classList.add("open");
    }

    setTimeout(() => {
        window.location.href = "letter.html";
    }, 1200);

}

if (envelope) {
    envelope.addEventListener("click", openEnvelope);
}

if (openBtn) {
    openBtn.addEventListener("click", openEnvelope);
}


// ==========================
// Load Letter
// ==========================

function loadLetter() {

    if (typeof letters === "undefined") return;

    const title = document.getElementById("dayTitle");
    const image = document.getElementById("dayImage");
    const text = document.getElementById("letterText");

    if (!title || !image || !text) return;

    // For testing, always show Day 1
    const letter = letters[0];

    title.innerHTML = letter.title;
    image.src = letter.image;
    image.style.display = "block";
    text.innerHTML = letter.message.replace(/\n/g, "<br>");
}

// ==========================
// Letter Navigation
// ==========================

// Start from Day 1
let currentIndex = 0;

// Load Letter
function loadLetter(index) {

    if (typeof letters === "undefined") return;

    const title = document.getElementById("dayTitle");
    const image = document.getElementById("dayImage");
    const text = document.getElementById("letterText");

    if (!title || !image || !text) return;

    const letter = letters[index];

    title.innerHTML = letter.title;
    image.src = letter.image;
    image.style.display = "block";
    text.innerHTML = letter.message.replace(/\n/g, "<br>");

}

// Load first letter
loadLetter(currentIndex);

// Next Button
function nextLetter() {

    if (currentIndex < letters.length - 1) {

        currentIndex++;
        loadLetter(currentIndex);

    }

}

// Previous Button
function previousLetter() {

    if (currentIndex > 0) {

        currentIndex--;
        loadLetter(currentIndex);

    }

}

// Home Button
function goHome() {

    window.location.href = "index.html";

}