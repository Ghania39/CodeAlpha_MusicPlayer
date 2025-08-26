// Music Player Script

const playlist = [
    {
        title: "Acoustic Breeze",
        artist: "Benjamin Tissot",
        src: "https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3",
        cover: "https://cdn-icons-png.flaticon.com/512/727/727245.png"
    },
    {
        title: "Creative Minds",
        artist: "Benjamin Tissot",
        src: "https://www.bensound.com/bensound-music/bensound-creativeminds.mp3",
        cover: "https://cdn-icons-png.flaticon.com/512/727/727245.png"
    },
    {
        title: "Once Again",
        artist: "Benjamin Tissot",
        src: "https://www.bensound.com/bensound-music/bensound-onceagain.mp3",
        cover: "https://cdn-icons-png.flaticon.com/512/727/727245.png"
    }
];

let currentTrack = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");

// Load the first song
function loadTrack(trackIndex) {
    const track = playlist[trackIndex];
    title.textContent = track.title;
    artist.textContent = track.artist;
    cover.src = track.cover;
    audio.src = track.src;
}

// Play song
function playTrack() {
    audio.play();
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

// Pause song
function pauseTrack() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
}

// Previous song
function prevTrack() {
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrack);
    playTrack();
}

// Next song
function nextTrack() {
    currentTrack = (currentTrack + 1) % playlist.length;
    loadTrack(currentTrack);
    playTrack();
}

// Update progress bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // Time display
    const currentMinutes = Math.floor(currentTime / 60);
    const currentSeconds = Math.floor(currentTime % 60);
    const durationMinutes = Math.floor(duration / 60);
    const durationSeconds = Math.floor(duration % 60);

    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' : ''}${currentSeconds}`;
    if (duration) {
        durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? '0' : ''}${durationSeconds}`;
    }
}

// Set progress bar
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

// Volume control
function setVolume() {
    audio.volume = volumeSlider.value / 100;
}

// Event listeners
playBtn.addEventListener("click", () => {
    isPlaying ? pauseTrack() : playTrack();
});

prevBtn.addEventListener("click", prevTrack);
nextBtn.addEventListener("click", nextTrack);
audio.addEventListener("timeupdate", updateProgress);
progressContainer.addEventListener("click", setProgress);
audio.addEventListener("ended", nextTrack);
volumeSlider.addEventListener("input", setVolume);

// Initialize
loadTrack(currentTrack);
