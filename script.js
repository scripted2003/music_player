const fileInput = document.getElementById("fileInput");
const playlist = document.getElementById("playlist");
const audioPlayer = document.getElementById("audioPlayer");

let tracks = [];
let currentTrackIndex = 0;

fileInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files).filter(
    (file) =>
      file.name.toLowerCase().endsWith(".mp3") ||
      file.name.toLowerCase().endsWith(".m4a")
  );

  tracks = files.map((file, index) => ({
    name: file.name,
    url: URL.createObjectURL(file),
  }));

  renderPlaylist();
  if (tracks.length > 0) {
    playTrack(0);
  }
});

function renderPlaylist() {
  playlist.innerHTML = "";
  tracks.forEach((track, index) => {
    const trackElement = document.createElement("div");
    trackElement.classList.add("track");
    trackElement.textContent = track.name;
    trackElement.addEventListener("click", () => playTrack(index));
    playlist.appendChild(trackElement);
  });
}

function playTrack(index) {
  currentTrackIndex = index;
  audioPlayer.src = tracks[index].url;
  audioPlayer.play();

  // Highlight active track
  document.querySelectorAll(".track").forEach((el, i) => {
    el.classList.toggle("active", i === index);
  });
}

// Play next when current track ends
audioPlayer.addEventListener("ended", () => {
  currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
  playTrack(currentTrackIndex);
});
