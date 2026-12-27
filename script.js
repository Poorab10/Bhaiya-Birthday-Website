
// =====================================
// 1. GIFT SURPRISE
// =====================================

const giftButton = document.getElementById("giftButton");
const surprise = document.getElementById("surprise");

giftButton.addEventListener("click", function () {

    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {

        giftButton.innerHTML = "❤️ Close Surprise";

        showSlide(currentSlide);
        startSlideshow();

        createConfetti();
        createBalloons();

    } else {

        giftButton.innerHTML = "🎁 Open Your Gift";

        clearInterval(slideInterval);

        stopMusic();
    }

});


// =====================================
// 2. CONFETTI
// =====================================

const confettiContainer =
    document.getElementById("confettiContainer");

function createConfetti() {

    const colors = [
        "#ff4d6d",
        "#ffd700",
        "#4e64db",
        "#00cc99",
        "#ff9900"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        confettiContainer.appendChild(confetti);

        confetti.addEventListener("animationend", function () {
            confetti.remove();
        });
    }
}


// =====================================
// 3. FLOATING BALLOONS
// =====================================

const floatingBalloons =
    document.getElementById("floatingBalloons");

function createBalloons() {

    const balloons = ["🎈", "💖", "🎈", "❤️", "🎉"];

    for (let i = 0; i < 15; i++) {

        const balloon = document.createElement("div");

        balloon.classList.add("floating-balloon");

        balloon.innerHTML =
            balloons[Math.floor(Math.random() * balloons.length)];

        balloon.style.left =
            Math.random() * 90 + "%";

        balloon.style.animationDuration =
            (4 + Math.random() * 4) + "s";

        balloon.style.animationDelay =
            Math.random() * 2 + "s";

        floatingBalloons.appendChild(balloon);

        balloon.addEventListener("animationend", function () {
            balloon.remove();
        });
    }
}



// =====================================
// 4. PHOTO SLIDESHOW
// =====================================

const slides = document.querySelectorAll(".slide");

const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const photoCounter = document.getElementById("photoCounter");

const yearButtons = document.querySelectorAll(".year-btn");

let currentSlide = 0;
let slideInterval;

function showSlide(index) {

    if (slides.length === 0) {
        return;
    }

    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");

    yearButtons.forEach(function (button) {
        button.classList.remove("active");
    });

    if (yearButtons[currentSlide]) {
        yearButtons[currentSlide].classList.add("active");
    }

    if (photoCounter) {
        photoCounter.innerHTML =
            "Memory " + (currentSlide + 1) +
            " of " + slides.length;
    }
}

function startSlideshow() {

    clearInterval(slideInterval);

    slideInterval = setInterval(function () {
        showSlide(currentSlide + 1);
    }, 4000);
}

if (nextButton) {
    nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1);
        startSlideshow();
    });
}

if (prevButton) {
    prevButton.addEventListener("click", function () {
        showSlide(currentSlide - 1);
        startSlideshow();
    });
}

yearButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const yearIndex = Number(button.dataset.year);

        showSlide(yearIndex);
        startSlideshow();

    });

});

// Display the first photo
showSlide(0);



// =====================================
// 5. BLOW OUT BIRTHDAY CANDLES
// =====================================

const blowButton = document.getElementById("blowButton");

const flames = document.querySelectorAll(".flame");

const candleMessage =
    document.getElementById("candleMessage");

blowButton.addEventListener("click", function () {

    flames.forEach(function (flame) {
        flame.classList.add("off");
    });

    candleMessage.innerHTML =
        "Your wish has been made! 🎉❤️";

    blowButton.innerHTML = "🎂 Candles Blown!";

    blowButton.disabled = true;

    createConfetti();
    createBalloons();

});


// =====================================
// 6. SECRET BIRTHDAY LETTER
// =====================================

const letterButton =
    document.getElementById("letterButton");

const secretLetter =
    document.getElementById("secretLetter");

const letterText =
    document.getElementById("letterText");

const envelope =
    document.getElementById("envelope");

const birthdayLetter =
    "Happy Birthday Bhaiya! ❤️\n\n" +
    "Every year brings new memories, and I am so " +
    "happy that we have shared so many beautiful moments.\n\n" +
    "From 2023 to 2026, every picture tells a story " +
    "of happiness, laughter, and unforgettable memories.\n\n" +
    "May your life always be filled with success, " +
    "good health, happiness, and lots of love.\n\n" +
    "Keep smiling and keep shining! 🎂🎉";

let letterIndex = 0;
let letterTimer;

letterButton.addEventListener("click", function () {

    if (secretLetter.classList.contains("show")) {

        secretLetter.classList.remove("show");

        letterButton.innerHTML = "💌 Open Secret Letter";

        envelope.innerHTML = "💌";

        clearInterval(letterTimer);

    } else {

        secretLetter.classList.add("show");

        letterButton.innerHTML = "❤️ Close Letter";

        envelope.innerHTML = "💖";

        letterText.textContent = "";

        letterIndex = 0;

        clearInterval(letterTimer);

        letterTimer = setInterval(function () {

            if (letterIndex < birthdayLetter.length) {

                letterText.textContent +=
                    birthdayLetter.charAt(letterIndex);

                letterIndex++;

            } else {

                clearInterval(letterTimer);

            }

        }, 35);

    }

});


// =====================================
// 7. BIRTHDAY MUSIC
// =====================================

const musicButton =
    document.getElementById("musicButton");

let audioContext;
let musicTimer;
let isMusicPlaying = false;
let noteIndex = 0;

// Happy Birthday melody frequencies

const melody = [
    [392, 0.3],
    [392, 0.2],
    [440, 0.5],
    [392, 0.5],
    [523, 0.5],
    [494, 0.9],

    [392, 0.3],
    [392, 0.2],
    [440, 0.5],
    [392, 0.5],
    [587, 0.5],
    [523, 0.9],

    [392, 0.3],
    [392, 0.2],
    [784, 0.5],
    [659, 0.5],
    [523, 0.5],
    [494, 0.5],
    [440, 0.9],

    [698, 0.3],
    [698, 0.2],
    [659, 0.5],
    [523, 0.5],
    [587, 0.5],
    [523, 0.9]
];

function playNote(frequency, duration) {

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.value = frequency;

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    gain.gain.setValueAtTime(
        0.12,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.start();

    oscillator.stop(
        audioContext.currentTime + duration
    );
}

function playNextNote() {

    if (!isMusicPlaying) {
        return;
    }

    const note = melody[noteIndex];

    playNote(note[0], note[1]);

    noteIndex = (noteIndex + 1) % melody.length;

    musicTimer = setTimeout(function () {
        playNextNote();
    }, note[1] * 1000 + 100);
}

async function startMusic() {

    if (!audioContext) {

        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();
    }

    await audioContext.resume();

    isMusicPlaying = true;

    noteIndex = 0;

    musicButton.innerHTML = "⏸ Stop Birthday Music";

    playNextNote();
}

function stopMusic() {

    isMusicPlaying = false;

    clearTimeout(musicTimer);

    musicButton.innerHTML = "🎵 Play Birthday Music";
}

musicButton.addEventListener("click", function () {

    if (isMusicPlaying) {
        stopMusic();
    } else {
        startMusic();
    }

});


// =====================================
// 8. FUNNY MOVING NO BUTTON
// =====================================

const yesButton = document.getElementById("yesButton");

const noButton = document.getElementById("noButton");

const answerMessage =
    document.getElementById("answerMessage");

const answerButtons =
    document.querySelector(".answer-buttons");

let answeredYes = false;
let lastMoveTime = 0;
let noMoveCount = 0;

const funnyMessages = [
    "NO 🙈",
    "Pakad ke dikhao 😂",
    "Not Allowed 😜",
    "Sirf YES chalega ❤️",
    "Nice Try! 🤣",
    "Bhaiya Please 😂",
    "YES bolo na! 😎"
];

// YES Button

yesButton.addEventListener("click", function () {

    answeredYes = true;

    answerMessage.innerHTML =
        "Mujhe pata tha Bhaiya! 😂❤️";

    noButton.style.display = "none";

    yesButton.innerHTML = "YES ❤️";

    createConfetti();
    createBalloons();

});


// Move NO Button

function moveNoButton(pointerX, pointerY) {

    if (answeredYes) {
        return;
    }

    const now = Date.now();

    if (now - lastMoveTime < 130) {
        return;
    }

    lastMoveTime = now;

    const area = answerButtons.getBoundingClientRect();

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = Math.max(
        0,
        area.width - buttonWidth
    );

    const maxY = Math.max(
        0,
        area.height - buttonHeight
    );

    const yesRect = yesButton.getBoundingClientRect();

    let safePositions = [];

    for (let i = 0; i < 50; i++) {

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        const centerX =
            area.left + x + buttonWidth / 2;

        const centerY =
            area.top + y + buttonHeight / 2;

        const distance = Math.hypot(
            centerX - pointerX,
            centerY - pointerY
        );

        const overlapsYes =
            area.left + x < yesRect.right + 10 &&
            area.left + x + buttonWidth >
                yesRect.left - 10 &&
            area.top + y < yesRect.bottom + 10 &&
            area.top + y + buttonHeight >
                yesRect.top - 10;

        if (!overlapsYes && distance > 100) {

            safePositions.push({ x, y });

        }
    }

    if (safePositions.length > 0) {

        const position =
            safePositions[Math.floor(
                Math.random() * safePositions.length
            )];

        noButton.style.right = "auto";

        noButton.style.left = position.x + "px";

        noButton.style.top = position.y + "px";
    }

    noMoveCount++;

    noButton.textContent =
        funnyMessages[noMoveCount % funnyMessages.length];
}


// Mouse Approaching NO

document.addEventListener("pointermove", function (event) {

    if (answeredYes ||
        !surprise.classList.contains("show")) {
        return;
    }

    if (event.pointerType === "touch") {
        return;
    }

    const rect = noButton.getBoundingClientRect();

    const closestX = Math.max(
        rect.left,
        Math.min(event.clientX, rect.right)
    );

    const closestY = Math.max(
        rect.top,
        Math.min(event.clientY, rect.bottom)
    );

    const distance = Math.hypot(
        event.clientX - closestX,
        event.clientY - closestY
    );

    if (distance < 100) {

        moveNoButton(
            event.clientX,
            event.clientY
        );
    }

});


// Mouse Enter Protection

noButton.addEventListener("pointerenter", function (event) {

    if (event.pointerType !== "touch") {

        moveNoButton(
            event.clientX,
            event.clientY
        );
    }

});


// Mobile Touch Protection

answerButtons.addEventListener("touchstart", function (event) {

    if (answeredYes) {
        return;
    }

    const touch = event.touches[0];

    const rect = noButton.getBoundingClientRect();

    const distance = Math.hypot(
        touch.clientX - (rect.left + rect.width / 2),
        touch.clientY - (rect.top + rect.height / 2)
    );

    if (distance < 110) {

        event.preventDefault();

        moveNoButton(
            touch.clientX,
            touch.clientY
        );
    }

}, { passive: false });


// Touch Move Protection

answerButtons.addEventListener("touchmove", function (event) {

    if (answeredYes) {
        return;
    }

    const touch = event.touches[0];

    const rect = noButton.getBoundingClientRect();

    const distance = Math.hypot(
        touch.clientX - (rect.left + rect.width / 2),
        touch.clientY - (rect.top + rect.height / 2)
    );

    if (distance < 110) {

        event.preventDefault();

        moveNoButton(
            touch.clientX,
            touch.clientY
        );
    }

}, { passive: false });


// Prevent NO Selection

noButton.addEventListener("pointerdown", function (event) {

    event.preventDefault();

    moveNoButton(
        event.clientX,
        event.clientY
    );

});

noButton.addEventListener("click", function (event) {

    event.preventDefault();
    event.stopPropagation();

    moveNoButton(
        event.clientX,
        event.clientY
    );

});
