const audio = document.querySelector("audio")
const h2 = document.querySelector("h2")
const cover = document.querySelector("#cover")

const playBtn = document.getElementById("play")
const pauseBtn = document.getElementById("pause")
const forwardBtn = document.getElementById("forward")
const backwardBtn = document.getElementById("backward")
const stopBtn = document.getElementById("stop")
const muteBtn = document.getElementById("mute")
const speedSelect = document.getElementById("speedSelect");
const speedBtn = document.getElementById("speed")

const currentValue = document.getElementById("currentTime")
const audioDuration = document.getElementById("audioDuration")

const volumeValue = document.getElementById("volumeValue")
const volumeRange = document.getElementById("volume")
const durationRange = document.getElementById("duration")

let counter = 0
let audios = [
    {
        image: "images/2.jpg",
        audio: "audio/spring-forest-nature-332842.mp3",
        title: "Song 1"
    },
    {
        image: "images/17.jpg",
        audio: "audio/preview.mp3",
        title: "Song 2"
    },
    {
        image: "images/3.jpg",
        audio: "audio/jungle-nature-229896.mp3",
        title: "Song 3"
    },
    {
        image: "images/14.jpg",
        audio: "audio/sleep-water-nature-317559.mp3",
        title: "Song 4"
    }
];

function loadAudio(i) {
    audio.src = audios[i].audio
    cover.src = audios[i].image
    h2.innerHTML = audios[i].title
}
loadAudio(counter);
//console.dir(audio);

playBtn.addEventListener("click", function () {
    audio.play();
})

pauseBtn.addEventListener("click", function () {
    audio.pause()
})

stopBtn.addEventListener("click", function () {
    audio.currentTime = 0
    audio.pause()
})

speedBtn.addEventListener("click", function () {
audio.playbackRate = 4
})

// Select speed from dropdown
speedSelect.addEventListener("change", function () {
    audio.playbackRate = Number(this.value);
});

forwardBtn.addEventListener("click", function () {
    counter = (counter + 1) % audios.length;
    loadAudio(counter);
    //audio.play();

})

backwardBtn.addEventListener("click", function () {
    counter = (counter - 1 + audios.length) % audios.length;
    loadAudio(counter);
    //audio.play();
})

muteBtn.addEventListener("click", function () {
    audio.muted = !audio.muted
    volumeValue.innerHTML = audio.volume
    if (audio.muted) {
        muteBtn.className = `fa-solid fa-volume-mute`
        audio.volume = 0
        volumeRange.value = 0
    } else {
        muteBtn.className = `fa-solid fa-volume-high`
        audio.volume = 1
        volumeRange.value = audio.volume
    }
})

audio.addEventListener("loadedmetadata", function () {
    durationRange.max = audio.duration
    volumeValue.innerHTML = Math.floor(audio.volume * 100)
    let minutes = Math.floor(audio.duration / 60)
    let seconds = Math.floor(audio.duration % 60)
    audioDuration.innerHTML = `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
})

audio.addEventListener("timeupdate", function () {
    let minutes = Math.floor(audio.currentTime / 60)
    let seconds = Math.floor(audio.currentTime % 60)
    currentValue.innerHTML = `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    durationRange.value = audio.currentTime
})

durationRange.addEventListener("change", function () {
    audio.currentTime = durationRange.value
})

audio.addEventListener("volumechange", function () {
    volumeValue.innerHTML = Math.floor(audio.volume * 100)
    volumeRange.value = audio.volume
})

volumeRange.addEventListener("input", function () {
    volumeValue.innerHTML = Math.floor(audio.volume * 100)
    audio.volume = volumeRange.value
    if (audio.volume == 0) {
        muteBtn.className = `fa-solid fa-volume-mute`
    } else {
        muteBtn.className = `fa-solid fa-volume-high`
    }
})


