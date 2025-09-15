// === Select Elements ===
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const progressContainer = document.querySelector(".progress-container");
const progress = document.querySelector(".progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const playlistEl = document.querySelector(".playlist");
const themeToggleBtn = document.getElementById("toggleTheme");


themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  
  // Change button icon depending on theme
  if (document.body.classList.contains("light-theme")) {
    themeToggleBtn.textContent = "🌑 Toggle Theme";
  } else {
    themeToggleBtn.textContent = "🌙 Toggle Theme";
  }
});


// === Songs ===
const songs = [
  { title: "Song One", file: "song1.mp3" },
  { title: "Song Two", file: "song2.mp3" },
  { title: "Song Three", file: "song3.mp3" }
];

let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// === Load Song ===
function loadSong(song) {
  audio.src = song.file;
  highlightActiveSong();
}
loadSong(songs[songIndex]);

// === Play Song ===
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸"; // pause symbol
}

// === Pause Song ===
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️"; // play symbol
}

// === Toggle Play/Pause ===
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// === Previous Song ===
prevBtn.addEventListener("click", prevSong);
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// === Next Song ===
nextBtn.addEventListener("click", nextSong);
function nextSong() {
  if (isShuffle) {
    songIndex = Math.floor(Math.random() * songs.length);
  } else {
    songIndex = (songIndex + 1) % songs.length;
  }
  loadSong(songs[songIndex]);
  playSong();
}

// === Shuffle Toggle ===
shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.color = isShuffle ? "#00ffff" : "";
});

// === Repeat Toggle ===
repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.style.color = isRepeat ? "#ff007c" : "";
});

// === Song End ===
audio.addEventListener("ended", () => {
  if (isRepeat) {
    playSong();
  } else {
    nextSong();
  }
});

// === Progress Bar ===
audio.addEventListener("timeupdate", updateProgress);

function updateProgress(e) {
  if (audio.duration) {
    const { currentTime, duration } = audio;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // time display
    const curMin = Math.floor(currentTime / 60);
    const curSec = Math.floor(currentTime % 60).toString().padStart(2, "0");
    const durMin = Math.floor(duration / 60);
    const durSec = Math.floor(duration % 60).toString().padStart(2, "0");

    currentTimeEl.textContent = `${curMin}:${curSec}`;
    durationEl.textContent = `${durMin}:${durSec}`;
  }
}

// Seek when clicking progress bar
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// === Playlist Rendering ===
songs.forEach((song, index) => {
  const item = document.createElement("div");
  item.classList.add("playlist-item");
  item.textContent = song.title;
  item.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    playSong();
  });
  playlistEl.appendChild(item);
});

function highlightActiveSong() {
  const items = document.querySelectorAll(".playlist-item");
  items.forEach((el, idx) => {
    el.classList.toggle("active", idx === songIndex);
  });
}

// === Theme Toggle ===
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});
