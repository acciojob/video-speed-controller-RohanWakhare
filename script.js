const player = document.querySelector(".player");
const video = player.querySelector(".viewer");
const progress = player.querySelector(".progress");
const progressFilled = player.querySelector(".progress__filled");
const toggle = player.querySelector(".toggle");
const sliders = player.querySelectorAll(".player__slider");
const skipButtons = player.querySelectorAll("[data-skip]");

// Play and pause video
function togglePlay() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

// Update play/pause button
function updateButton() {
    toggle.textContent = video.paused ? "►" : "❚ ❚";
}

// Control volume and playback speed
function handleRangeUpdate() {
    video[this.name] = Number(this.value);
}

// Rewind or skip video
function skip() {
    video.currentTime += Number(this.dataset.skip);
}

// Update progress bar
function handleProgress() {
    if (!video.duration) return;

    const percent = (video.currentTime / video.duration) * 100;
    progressFilled.style.flexBasis = `${percent}%`;
}

// Seek video when clicking progress bar
function scrub(event) {
    const scrubTime =
        (event.offsetX / progress.offsetWidth) * video.duration;

    if (Number.isFinite(scrubTime)) {
        video.currentTime = scrubTime;
    }
}

// Event listeners
video.addEventListener("click", togglePlay);
toggle.addEventListener("click", togglePlay);

video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
video.addEventListener("ended", updateButton);

video.addEventListener("timeupdate", handleProgress);

sliders.forEach(slider => {
    slider.addEventListener("input", handleRangeUpdate);
});

skipButtons.forEach(button => {
    button.addEventListener("click", skip);
});

progress.addEventListener("click", scrub);