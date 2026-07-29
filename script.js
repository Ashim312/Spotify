console.log("Welcome to Spotify");

// Initialize variables
let songIndex = 0;
let audioElement = new Audio();
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");
let songItems = Array.from(document.getElementsByClassName("songItemPlay"));
let songItem = Array.from(document.getElementsByClassName("songItem"));

let songs = [
    { songName: "Saiyaara", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "Mitwa", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "O Bedardeya", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "Tumhare Hi Rahenge Hum", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "Tum Kya Mile", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songName: "Ve Kamleya", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Har Kisi Ko Nahi Milta Yahan Pyaar Zindagi", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songName: "Mahiye Jinna Sohna", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songName: "Gazab Ka Hai Din", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" },
    { songName: "Pehle Bhi Main", filePath: "songs/10.mp3", coverPath: "covers/10.jpg" },
    { songName: "Dil Jhoom", filePath: "songs/11.mp3", coverPath: "covers/11.jpg" },
    { songName: "Hawayein", filePath: "songs/12.mp3", coverPath: "covers/12.jpg" },
    { songName: "Mast Magan", filePath: "songs/13.mp3", coverPath: "covers/13.jpg" },
    { songName: "Gilehriyaan", filePath: "songs/14.mp3", coverPath: "covers/14.jpg" },
    { songName: "Woh Din", filePath: "songs/15.mp3", coverPath: "covers/15.jpg" },
    { songName: "Zara Zara Behekta Hai", filePath: "songs/16.mp3", coverPath: "covers/16.jpg" },
    { songName: "Bol Na Halke Halke", filePath: "songs/17.mp3", coverPath: "covers/17.jpg" },
    { songName: "Aap Ki Nazro Ne Samjha", filePath: "songs/18.mp3", coverPath: "covers/18.jpg" },
    { songName: "Kesariya", filePath: "songs/19.mp3", coverPath: "covers/19.jpg" },
    { songName: "Baarish Mein Tum", filePath: "songs/20.mp3", coverPath: "covers/20.jpg" }
];

songItem.forEach((element,i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
})

// Load song
function loadSong(index) {
    audioElement.src = songs[index].filePath;
    masterSongName.innerText = songs[index].songName;
    audioElement.currentTime = 0;
}

// Reset all song icons
function resetSongIcons() {
    songItems.forEach((el)=> {
        el.classList.remove("fa-pause-circle");
        el.classList.add("fa-play-circle");
    });
}

// Play song
function playSong(index) {
    loadSong(index);
    audioElement.play();

    resetSongIcons();
    songItems[index].classList.remove("fa-play-circle");
    songItems[index].classList.add("fa-pause-circle");

    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
}

// Pause song
function pauseSong() {
    audioElement.pause();
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
    gif.style.opacity = 0;
    resetSongIcons();
}

// MASTER PLAY BUTTON
masterPlay.addEventListener("click", () => {
    if (audioElement.paused || audioElement.currentTime === 0) {
        playSong(songIndex);
    } else {
        pauseSong();
    }
});

// SONG LIST PLAY BUTTONS
songItems.forEach((element) => {
    element.addEventListener("click", (e) => {
        const clickedIndex = parseInt(e.target.id);

        if (songIndex === clickedIndex && !audioElement.paused) {
            pauseSong();
        } else {
            songIndex = clickedIndex;
            playSong(songIndex);
        }
    });
});

// PROGRESS BAR UPDATE
audioElement.addEventListener("timeupdate", () => {
    let progress = (audioElement.currentTime / audioElement.duration) * 100;
    myProgressBar.value = progress || 0;
});

// SEEK
myProgressBar.addEventListener("change", () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

// NEXT BUTTON
document.getElementById("next").addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong(songIndex);
});

// PREVIOUS BUTTON
document.getElementById("previous").addEventListener("click", () => {
    songIndex = songIndex === 0 ? songs.length - 1 : songIndex - 1;
    playSong(songIndex);
});

// AUTO PLAY NEXT SONG
audioElement.addEventListener("ended", () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong(songIndex);
});

const volumeControl = document.getElementById("volumeControl");

// ---------------- VOLUME ----------------
volumeControl.oninput = () => {
    audioElement.volume = volumeControl.value / 100;
};

// ---------------- SEARCH SYSTEM ----------------
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// Live search (typing)
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    filterSongs(query);
});

// Search icon click
searchBtn.addEventListener("click", () => {
    searchInput.focus();
    filterSongs(searchInput.value.toLowerCase());
});

function filterSongs(query) {
    let matchFound = false;

    songItem.forEach((item, index) => {
        const songName = songs[index].songName.toLowerCase();

        if (songName.includes(query)) {
            item.style.display = "flex";
            matchFound = true;
        } else {
            item.style.display = "none";
        }
    });

    // Show message if no result
    if (!matchFound && query !== "") {
        console.log("No songs found");
    }
}

// Better UX – Press ENTER to play first result

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        for (let i = 0; i < songs.length; i++) {
            if (songs[i].songName.toLowerCase().includes(searchInput.value.toLowerCase())) {
                songIndex = i;
                playSong(songIndex);
                break;
            }
        }
    }
});