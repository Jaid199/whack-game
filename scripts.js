let score = 0;
let gameActive = true;

function playSound() {
    const audio = new Audio("./assets/smash.mp3");
    audio.play();
}

$(window).on("mousemove", function (e) {
    // have the hammer follow the cursor
    // use "e.originalEvent.offsetX" and "e.originalEvent.offsetY" for mouse position
    // using this alone will put the element on the bottom right so u might need to + 100 or - 100
    const hammer = $(".hammer");
    hammer.css({
        left: e.clientX - 75 + "px",
        top: e.clientY - 75 + "px"
    });
});

$(window).on("click", function (e) {
    // rotate the hammer and hit the mole
    // using setTimeout, rotate it back 100ms later
    const hammer = $(".hammer");
    hammer.css("transform", "rotate(45deg)");
    setTimeout(function () {
        hammer.css("transform", "rotate(0deg)");
    }, 100);
});

$(".hole").on("click", function (e) {
    e.stopPropagation();
    const mole = $(this).find(".mole");
    const moleHit = $(this).find(".mole-hit");

    // Do nothing if no mole or already hit
    if (mole.hasClass("hidden") || !moleHit.hasClass("hidden")) {
        return;
    }

    // play the hit sound
    playSound();

    // hide the mole, show the hit mole
    mole.addClass("hidden");
    moleHit.removeClass("hidden");
    score++;

    // 500ms later hide the hit mole
    setTimeout(function () {
        moleHit.addClass("hidden");
    }, 500);
});

// add a function that every second randomly shows a mole from the list of moles
function showRandomMole() {
    if (!gameActive) return;

    // Hide all moles first
    $(".mole").removeClass("hidden");
    $(".mole-hit").addClass("hidden");

    // Pick a random hole
    const holes = $(".hole");
    const randomIndex = Math.floor(Math.random() * holes.length);
    const randomHole = holes.eq(randomIndex);

    // Show the mole in that hole
    const mole = randomHole.find(".mole");
    mole.addClass("hidden");
}

// Start showing random moles every 1 second
setInterval(showRandomMole, 1000);

// Initialize
showRandomMole();
