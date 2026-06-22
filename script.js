/* ==========================================
   COSMIC AUDIO PLAYER V3
   LOCAL MP3 VERSION
   Folder:
   songs/song1.mp3
   songs/song2.mp3
   ...
   songs/song10.mp3
========================================== */

const songs = [
{
title:"Song 1",
artist:"Your Music",
src:"songs/song1.mp3"
},
{
title:"Song 2",
artist:"Your Music",
src:"songs/song2.mp3"
},
{
title:"Song 3",
artist:"Your Music",
src:"songs/song3.mp3"
},
{
title:"Song 4",
artist:"Your Music",
src:"songs/song4.mp3"
},
{
title:"Song 5",
artist:"Your Music",
src:"songs/song5.mp3"
},
{
title:"Song 6",
artist:"Your Music",
src:"songs/song6.mp3"
},
{
title:"Song 7",
artist:"Your Music",
src:"songs/song7.mp3"
},
{
title:"Song 8",
artist:"Your Music",
src:"songs/song8.mp3"
},
{
title:"Song 9",
artist:"Your Music",
src:"songs/song9.mp3"
},
{
title:"Song 10",
artist:"Your Music",
src:"songs/song10.mp3"
}
];

/* ==========================
   ELEMENTS
========================== */

const audio = new Audio();

audio.preload = "metadata";

const songTitle =
document.getElementById("songTitle");

const songArtist =
document.getElementById("songArtist");

const currentTimeEl =
document.getElementById("currentTime");

const durationEl =
document.getElementById("duration");

const progress =
document.getElementById("progress");

const progressContainer =
document.getElementById("progressContainer");

const playBtn =
document.getElementById("playBtn");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const volume =
document.getElementById("volume");

const playlistContainer =
document.getElementById("playlistContainer");

const searchInput =
document.getElementById("searchInput");

const vinyl =
document.getElementById("vinyl");

const equalizer =
document.getElementById("equalizer");

const themeToggle =
document.getElementById("themeToggle");

/* ==========================
   VARIABLES
========================== */

let currentSong = 0;
let isPlaying = false;

/* ==========================
   TIME FORMAT
========================== */

function formatTime(seconds){

if(isNaN(seconds))
return "00:00";

const mins =
Math.floor(seconds / 60);

const secs =
Math.floor(seconds % 60);

return (
String(mins).padStart(2,"0")
+
":"
+
String(secs).padStart(2,"0")
);

}

/* ==========================
   LOAD SONG
========================== */

function loadSong(index){

const song = songs[index];

audio.src = song.src;

songTitle.textContent =
song.title;

songArtist.textContent =
song.artist;

}

/* ==========================
   PLAY
========================== */

function playSong(){

audio.play()
.then(()=>{

isPlaying = true;

playBtn.textContent = "❚❚";

vinyl.classList.add(
"playing"
);

equalizer.classList.add(
"playing"
);

})
.catch(error=>{

console.log(error);

});

}

/* ==========================
   PAUSE
========================== */

function pauseSong(){

audio.pause();

isPlaying = false;

playBtn.textContent = "▶";

vinyl.classList.remove(
"playing"
);

equalizer.classList.remove(
"playing"
);

}

/* ==========================
   TOGGLE PLAY
========================== */

function togglePlay(){

if(isPlaying){

pauseSong();

}else{

playSong();

}

}

/* ==========================
   NEXT
========================== */

function nextSong(){

currentSong++;

if(currentSong >= songs.length){

currentSong = 0;

}

loadSong(currentSong);

playSong();

renderPlaylist();

}

/* ==========================
   PREVIOUS
========================== */

function prevSong(){

currentSong--;

if(currentSong < 0){

currentSong =
songs.length - 1;

}

loadSong(currentSong);

playSong();

renderPlaylist();

}

/* ==========================
   AUDIO EVENTS
========================== */

audio.addEventListener(
"loadedmetadata",
()=>{

durationEl.textContent =
formatTime(audio.duration);

}
);

audio.addEventListener(
"ended",
()=>{

nextSong();

}
);

audio.addEventListener(
"error",
()=>{

console.log(
"Song Missing:",
songs[currentSong].src
);

nextSong();

}
);

/* ==========================
   PROGRESS UPDATE
========================== */

setInterval(()=>{

if(!audio.duration)
return;

currentTimeEl.textContent =
formatTime(audio.currentTime);

durationEl.textContent =
formatTime(audio.duration);

const percent =
(audio.currentTime /
audio.duration) * 100;

progress.style.width =
percent + "%";

},1000);

/* ==========================
   SEEK
========================== */

progressContainer
.addEventListener(
"click",
e=>{

if(!audio.duration)
return;

const width =
progressContainer.clientWidth;

const clickX =
e.offsetX;

audio.currentTime =
(clickX / width)
*
audio.duration;

}
);

/* ==========================
   VOLUME
========================== */

audio.volume = 0.8;

volume.addEventListener(
"input",
()=>{

audio.volume =
volume.value;

}
);

/* ==========================
   PLAYLIST
========================== */

function renderPlaylist(){

playlistContainer.innerHTML = "";

songs.forEach((song,index)=>{

const item =
document.createElement("div");

item.className =
"playlist-item";

if(index === currentSong){

item.classList.add(
"active"
);

}

item.innerHTML = `
<strong>
${index + 1}.
${song.title}
</strong>
<br>
<small>
${song.artist}
</small>
`;

item.addEventListener(
"click",
()=>{

currentSong = index;

loadSong(index);

playSong();

renderPlaylist();

}
);

playlistContainer
.appendChild(item);

});

}

/* ==========================
   SEARCH
========================== */

searchInput.addEventListener(
"input",
()=>{

const value =
searchInput.value
.toLowerCase();

const filtered =
songs.filter(song=>
song.title
.toLowerCase()
.includes(value)
);

playlistContainer.innerHTML = "";

filtered.forEach(song=>{

const realIndex =
songs.indexOf(song);

const item =
document.createElement("div");

item.className =
"playlist-item";

item.innerHTML = `
<strong>
${song.title}
</strong>
<br>
<small>
${song.artist}
</small>
`;

item.addEventListener(
"click",
()=>{

currentSong =
realIndex;

loadSong(realIndex);

playSong();

renderPlaylist();

}
);

playlistContainer
.appendChild(item);

});

});

/* ==========================
   THEME
========================== */

themeToggle.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light-mode"
);

}
);

/* ==========================
   BUTTON EVENTS
========================== */

playBtn.addEventListener(
"click",
togglePlay
);

nextBtn.addEventListener(
"click",
nextSong
);

prevBtn.addEventListener(
"click",
prevSong
);

/* ==========================
   KEYBOARD SHORTCUTS
========================== */

document.addEventListener(
"keydown",
e=>{

if(
e.target.tagName === "INPUT"
)
return;

switch(e.key){

case " ":

e.preventDefault();

togglePlay();

break;

case "ArrowRight":

nextSong();

break;

case "ArrowLeft":

prevSong();

break;

case "m":

case "M":

audio.muted =
!audio.muted;

break;

case "ArrowUp":

audio.volume =
Math.min(
1,
audio.volume + 0.1
);

volume.value =
audio.volume;

break;

case "ArrowDown":

audio.volume =
Math.max(
0,
audio.volume - 0.1
);

volume.value =
audio.volume;

break;

}

}
);

/* ==========================
   INIT
========================== */

loadSong(currentSong);

renderPlaylist();

console.log(
"Cosmic Audio Player V3 Ready"
);