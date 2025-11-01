const songs = [
  {
    title: "Energía Cósmica",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://i.postimg.cc/8Pn5M0LZ/cover1.jpg"
  },
  {
    title: "Ritmo Digital",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://i.postimg.cc/yN2HrrWc/cover2.jpg"
  },
  {
    title: "Beat del Futuro",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://i.postimg.cc/PJ2BG1Tx/cover3.jpg"
  }
];

let currentIndex = 0;
const audio = document.getElementById("audio-player");
const playPauseBtn = document.getElementById("play-pause");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("song-title");
const albumArt = document.getElementById("album-art");
const songList = document.getElementById("song-list");

function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  albumArt.src = song.cover;
  audio.src = song.src;
}

function playSong() {
  audio.play();
  playPauseBtn.textContent = "⏸️";
}

function pauseSong() {
  audio.pause();
  playPauseBtn.textContent = "▶️";
}

playPauseBtn.addEventListener("click", () => {
  if (audio.paused) playSong();
  else pauseSong();
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  playSong();
});

songs.forEach((song, i) => {
  const li = document.createElement("li");
  li.textContent = song.title;
  li.addEventListener("click", () => {
    currentIndex = i;
    loadSong(i);
    playSong();
  });
  songList.appendChild(li);
});

loadSong(0);

// Blog dinámico
const postsDiv = document.getElementById("posts");
const addBtn = document.getElementById("add-post-btn");

addBtn.addEventListener("click", () => {
  const title = document.getElementById("post-title").value;
  const content = document.getElementById("post-content").value;
  if (title && content) {
    const post = document.createElement("div");
    post.classList.add("post");
    post.innerHTML = `<h3>${title}</h3><p>${content}</p>`;
    postsDiv.prepend(post);
    document.getElementById("post-title").value = "";
    document.getElementById("post-content").value = "";
  } else {
    alert("Escribe título y contenido antes de publicar 🎵");
  }
});