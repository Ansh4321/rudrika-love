// music.js

let bgMusic;

if (!localStorage.getItem("musicPlaying")) {
    bgMusic = new Audio("MUSIC/love_me_like_you_do.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.25; // soft volume
    bgMusic.play().catch(e => console.log("Music play blocked", e));
    localStorage.setItem("musicPlaying", "true");
    localStorage.setItem("musicCurrentTime", bgMusic.currentTime);
} else {
    bgMusic = new Audio("MUSIC/love_me_like_you_do.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.25;
    const currentTime = localStorage.getItem("musicCurrentTime");
    if (currentTime) bgMusic.currentTime = currentTime;
    bgMusic.play().catch(e => console.log("Music play blocked", e));
}

// Update currentTime in localStorage every second
setInterval(() => {
    if (bgMusic) localStorage.setItem("musicCurrentTime", bgMusic.currentTime);
}, 1000);

// Start music on user interaction (for mobile/autoplay restrictions)
function startMusic() {
    bgMusic.play().catch(e => console.log("Music play blocked", e));
    window.removeEventListener("click", startMusic);
    window.removeEventListener("touchstart", startMusic);
}
window.addEventListener("click", startMusic);
window.addEventListener("touchstart", startMusic);
