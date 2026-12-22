
/* =====================================
   1. GET HTML ELEMENTS
===================================== */

const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelope-screen");
const letterScreen = document.getElementById("letter-screen");
const snowContainer = document.getElementById("snow");


/* =====================================
   2. OPEN THE ENVELOPE
===================================== */

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    // Start the envelope-opening animation
    envelope.classList.add("open");

    // Reveal the Christmas letter after the flap opens
    setTimeout(function () {

        envelopeScreen.classList.add("hidden");
        letterScreen.classList.remove("hidden");

    }, 1500);

}


// Open when clicked
envelope.addEventListener("click", openLetter);


// Open with Enter or Space on the keyboard
envelope.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();
        openLetter();

    }

});


/* =====================================
   3. CREATE FALLING SNOW
===================================== */

const snowflakeSymbols = ["❄", "❅", "❆", "✧", "·"];

for (let i = 0; i < 55; i++) {

    const flake = document.createElement("span");

    // Pick a random snowflake
    flake.textContent =
        snowflakeSymbols[
            Math.floor(Math.random() * snowflakeSymbols.length)
        ];

    flake.classList.add("snowflake");

    // Random horizontal position
    flake.style.left = Math.random() * 100 + "%";

    // Random falling speed
    flake.style.animationDuration =
        (7 + Math.random() * 11) + "s";

    // Random starting delay
    flake.style.animationDelay =
        (Math.random() * 12) + "s";

    // Random size
    flake.style.fontSize =
        (9 + Math.random() * 16) + "px";

    // Random transparency
    flake.style.opacity =
        (0.35 + Math.random() * 0.6).toString();

    snowContainer.appendChild(flake);

}
