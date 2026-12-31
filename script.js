// Get the elements from HTML

const newYearMusic = document.getElementById("newYearMusic");
const enableMusicBtn = document.getElementById("enableMusicBtn");

let musicEnabled = false;

enableMusicBtn.addEventListener("click", function () {
    musicEnabled = true;
    newYearMusic.volume = 0.7;

    if (celebrationStarted) {
        newYearMusic.play().then(() => {
            enableMusicBtn.innerHTML = "♫ Music Playing";
            enableMusicBtn.style.display = "none";
        }).catch(() => {
            enableMusicBtn.innerHTML = "♫ Tap to Play Music";
        });
    } else {
        enableMusicBtn.innerHTML = "♫ Music Enabled!";
    }
});

const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");
const letterContainer = document.getElementById("letterContainer");
const clickInstruction = document.querySelector(".click-instruction");

// Track whether the envelope has already been opened
let isOpened = false;

// Open the envelope when the wax seal is clicked
waxSeal.addEventListener("click", function () {

    // Lock the envelope until midnight in the surprise version
    if (!testMode && Date.now() < newYearDate) {
        return;
    }

    if (isOpened) return;
    isOpened = true;

    letterOpened = true;

    if (celebrationReady) {
        setTimeout(showCelebrationButton, 4000);
    }

    // Start envelope opening animation
    envelope.classList.add("opened");
    createGlitterBurst();

    // Change the instruction
    clickInstruction.style.opacity = "0";

    // Show the letter after the envelope starts opening
    setTimeout(function () {

        letterContainer.classList.add("show-letter");

        // Scroll smoothly to the letter
        letterContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 3500);

});

// =====================================
// FIREWORKS AND CELEBRATION ENGINE
// =====================================

const canvas = document.getElementById("celebrationCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let rockets = [];

const fireworkColors = [
    "#ffd700",
    "#ff69b4",
    "#00e5ff",
    "#ff6347",
    "#b19cd9",
    "#ffffff",
    "#7fff00"
];

// Make canvas fit the screen

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// =====================================
// CREATE FIREWORK ROCKET
// =====================================

function launchFirework() {

    rockets.push({
        x: Math.random() * canvas.width,
        y: canvas.height,

        targetY: Math.random() * canvas.height * 0.45 + 40,

        speed: Math.random() * 4 + 7,

        color: fireworkColors[
            Math.floor(Math.random() * fireworkColors.length)
        ]
    });
}


// =====================================
// EXPLODE FIREWORK
// =====================================

function explodeFirework(x, y, color) {

    const numberOfParticles = 65;

    for (let i = 0; i < numberOfParticles; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 5 + 1.5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            size: Math.random() * 3 + 1,

            color: color,

            life: 100,

            gravity: 0.035

        });
    }
}


// =====================================
// GOLDEN GLITTER BURST
// =====================================

function createGlitterBurst() {

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const glitterColors = [
        "#f5d58a",
        "#ffffff",
        "#e8c477",
        "#d99b76",
        "#a7d9b5"
    ];

    for (let i = 0; i < 180; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 2;

        particles.push({

            x: centerX,
            y: centerY,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            size: Math.random() * 4 + 1,

            color: glitterColors[
                Math.floor(Math.random() * glitterColors.length)
            ],

            life: 100,

            gravity: 0.04

        });
    }
}


// =====================================
// ANIMATION LOOP
// =====================================

function animateCelebration() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Move rockets upwards

    rockets.forEach((rocket, index) => {

        rocket.y -= rocket.speed;

        ctx.beginPath();

        ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);

        ctx.fillStyle = rocket.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = rocket.color;

        ctx.fill();

        ctx.shadowBlur = 0;

        if (rocket.y <= rocket.targetY) {

            explodeFirework(
                rocket.x,
                rocket.y,
                rocket.color
            );

            rockets.splice(index, 1);
        }

    });


    // Animate explosion particles

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += particle.gravity;

        particle.vx *= 0.99;
        particle.vy *= 0.99;

        particle.life -= 1.2;

        ctx.globalAlpha = Math.max(0, particle.life / 100);

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = particle.color;

        ctx.fill();

        ctx.shadowBlur = 0;

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateCelebration);
}


// =====================================
// AUTOMATIC FIREWORKS
// =====================================

setInterval(() => {

    launchFirework();

}, 1100);


// Start animation

animateCelebration();

// =====================================
// NEW YEAR 2027 COUNTDOWN + GRAND REVEAL
// =====================================

const newYearDate = new Date(
    "2027-01-01T00:00:00+05:30"
).getTime();

const testMode =
    new URLSearchParams(window.location.search).get("test") === "1";

let celebrationStarted = false;
let letterOpened = false;
let celebrationReady = false;

function launchGrandCelebration() {

    if (celebrationStarted) return;

    celebrationStarted = true;

    // Hide the initial experience
    document.querySelector(".intro").style.display = "none";

    document.querySelector(".envelope-section").style.display = "none";

    document.querySelector(".countdown-container").style.display = "none";

    document.getElementById("letterContainer").style.display = "none";

    // Show the grand reveal
    const reveal = document.getElementById("newYearSection");

    reveal.classList.add("active");

    // Start the New Year music
    if (musicEnabled) {
        newYearMusic.currentTime = 0;
        newYearMusic.play().catch(() => {
            enableMusicBtn.innerHTML = "♫ Tap to Play Music";
            enableMusicBtn.style.display = "block";
        });
    } else {
        enableMusicBtn.innerHTML = "♫ Play New Year Music";
        enableMusicBtn.style.display = "block";
    }
    // Start New Year music at midnight
    const newYearMusic = document.getElementById("newYearMusic");

    newYearMusic.volume = 0.7;

    newYearMusic.play().catch(error => {
        console.log("Music playback requires user interaction:", error);
    });

    // Launch an initial glitter explosion
    createGlitterBurst();

    // Launch several fireworks together
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            launchFirework();
        }, i * 350);
    }

    // Keep celebrating with additional fireworks
    const finaleInterval = setInterval(() => {

        launchFirework();
        launchFirework();

    }, 700);

    // Stop the extra fireworks after 30 seconds
    setTimeout(() => {
        clearInterval(finaleInterval);
    }, 30000);

    // Bring the reveal into view
    reveal.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}



function updateCountdown() {

    // Testing mode: mark celebration as ready
    if (testMode) {
        celebrationReady = true;

        if (letterOpened) {
            showCelebrationButton();
        }


    }

    const now = Date.now();
    const difference = newYearDate - now;

    // New Year has arrived
    if (difference <= 0) {
        celebrationReady = true;

        // Don't interrupt the letter.
        // Wait until she has opened it.
        if (letterOpened) {
            showCelebrationButton();
        }

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

// Start countdown
updateCountdown();

setInterval(updateCountdown, 1000);

newYearMusic.addEventListener("playing", function () {
    enableMusicBtn.style.display = "none";
});

function showCelebrationButton() {

    const celebrationBtn = document.getElementById(
        "startCelebrationBtn"
    );

    if (!celebrationBtn || celebrationBtn.dataset.ready === "true") {
        return;
    }

    celebrationBtn.dataset.ready = "true";
    celebrationBtn.style.display = "block";

    celebrationBtn.addEventListener("click", function () {
        launchGrandCelebration();
    }, { once: true });
}