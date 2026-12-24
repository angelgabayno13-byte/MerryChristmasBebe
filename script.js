
function showPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage) return;

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    window.scrollTo(0, 0);
}

// FALLING SNOW
const snowContainer = document.getElementById("snow");

function createSnowflake() {
    const snow = document.createElement("div");

    snow.className = "snowflake";
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (Math.random() * 12 + 7) + "px";
    snow.style.animationDuration = (Math.random() * 5 + 5) + "s";
    snow.style.opacity = Math.random() * 0.7 + 0.3;

    snowContainer.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 10000);
}

setInterval(createSnowflake, 250);

// VINYL MUSIC PLAYER
const song = document.getElementById("mySong");
const vinyl = document.getElementById("vinylButton");

function playSong() {
    if (song.paused) {
        song.play()
            .then(() => vinyl.classList.add("playing"))
            .catch(error => console.log("Music error:", error));
    } else {
        song.pause();
        vinyl.classList.remove("playing");
    }
}

song.addEventListener("ended", function() {
    vinyl.classList.remove("playing");
});
