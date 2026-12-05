
// Get website elements

const music = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");

const musicStatus = document.getElementById("musicStatus");

const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseMessage = document.getElementById("surpriseMessage");


// MUSIC PLAYER

musicToggle.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicToggle.textContent = "Ⅱ";

            musicStatus.textContent = "Now playing · Jhol ♫";

        } catch (error) {

            musicStatus.textContent =
                "Add jhol.mp3 beside index.html first";

        }

    } else {

        music.pause();

        musicToggle.textContent = "▶";

        musicStatus.textContent = "Paused · Jhol";

    }

});


// SURPRISE REVEAL

surpriseBtn.addEventListener("click", () => {

    surpriseMessage.classList.add("show");

    surpriseBtn.textContent = "Surprise unlocked ♡";

    surpriseBtn.disabled = true;

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    burstHearts(18);

});


// FLOATING HEARTS

function makeHeart() {

    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent = [
        "♡",
        "♥",
        "✧",
        "💕"
    ][Math.floor(Math.random() * 4)];

    heart.style.left = `${Math.random() * 100}vw`;

    heart.style.fontSize =
        `${12 + Math.random() * 20}px`;

    heart.style.animationDuration =
        `${7 + Math.random() * 7}s`;

    document
        .querySelector(".floating-hearts")
        .appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 15000);

}


// EXTRA HEARTS FOR SURPRISE

function burstHearts(amount) {

    for (let i = 0; i < amount; i++) {

        setTimeout(makeHeart, i * 90);

    }

}


// CREATE HEARTS AUTOMATICALLY

setInterval(makeHeart, 1250);
