let score = 0;
let gameActive = true;

function playSound() {
    const audio = new Audio("./assets/smash.mp3");
    audio.play();
}

$(window).on("mousemove", function (e) {
    const hammer = $(".hammer");
    hammer.css({
        left: e.clientX - 75 + "px",
        top: e.clientY - 75 + "px"
    });
});

$(window).on("click", function (e) {
    const hammer = $(".hammer");
    hammer.css("trasform", "rouate(90deg)");
    setTimeout(function () {
        hammer.css("transform", "rotate(0deg)");
    }, 100);
});

$(".hole").on("click", function (e) {
    e.stopPropagation();
    const mole = $(this).find(".mole");
    const moleHit = $(this).find(".mole-hit");

    if (mole.hasClass("hidden") || !moleHit.hasClass("hidden")) {
        return;
    }

    playSound();

    mole.addClass("hidden");
    moleHit.removeClass("hidden");
    score++;

    setTimeout(function () {
        moleHit.addClass("hidden");
    }, 500);
});


function showRandomMole() {
    if (!gameActive) return;

    $(".mole").removeClass("hidden");
    $(".mole-hit").addClass("hidden");

    const holes = $(".hole");
    const randomHole = holes[Math.floor(Math.random() * holes.length)];
    const mole = $(randomHole).find(".mole");
    mole.addClass("hidden");
}

setInterval(showRandomMole, 1000);

showRandomMole();
