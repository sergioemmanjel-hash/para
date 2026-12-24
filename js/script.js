
/* =========================
   SORPRESAS PARA ABI
========================= */

// Aquí podrás escribir y modificar
// los cuatro mensajes independientes.

const surprises = [
    {
        title: "Una flor para ti",
        message:  `Eres hermosa, Abi. Y aunque pudiera regalarte cualquier campo de flores, siento que ninguna sería suficiente para representar lo bonita que eres.

Hay algo en ti que hace que hasta los días más sencillos se sientan especiales. Ojalá pudieras verte alguna vez con mis ojos, para que entendieras lo maravillosa que eres para mí.`
},

    {
        title: "Un pequeño secreto",
        message:  `Quisiera contarte un secreto, pero creo que ya conoces tantos de mí que probablemente terminarías adivinándolo antes de que pudiera decirlo.

Conoces mis pensamientos, mis ocurrencias y hasta esas pequeñas partes de mí que no siempre sé cómo explicar.

Y, aun así, sigues aquí. Eso también es algo que atesoro muchísimo.`
    },

    {
        title: "Algo especial",
        message: `Estar contigo me hace sentir como si estuviera entre las estrellas.

Es difícil explicar cómo alguien puede hacer que el mundo se sienta tan bonito sin siquiera intentarlo.

A veces basta con hablar contigo, compartir un momento o simplemente saber que estás ahí para hacerme sentir afortunado.`
    },

    {
        title: "Para recordar",
        message: `Llegaste a mi vida y encontré algo que no sabía cuánto me hacía falta.

No eres simplemente alguien especial para mí. Eres esa personita que ha conseguido llenar de alegría espacios que antes no sabía que estaban vacíos.

Y si hay algo que quiero que recuerdes, es que me hace muy feliz tenerte en mi vida, mi hermosa Abi.`
    }
];


/* =========================
   ELEMENTOS DE LA PÁGINA
========================= */

const flowers = document.querySelectorAll(".flower-spot");

const overlay = document.getElementById("surpriseOverlay");
const closeButton = document.getElementById("closeSurprise");

const surpriseTitle = document.getElementById("surpriseTitle");
const surpriseMessage = document.getElementById("surpriseMessage");


/* =========================
   ABRIR LAS SORPRESAS
========================= */

flowers.forEach((flower, index) => {

    flower.addEventListener("click", () => {

        const surprise = surprises[index];

        if (!surprise) return;

        surpriseTitle.textContent = surprise.title;
        surpriseMessage.textContent = surprise.message;

        overlay.hidden = false;

        closeButton.focus();

    });

});


/* =========================
   CERRAR LAS SORPRESAS
========================= */

function closeSurprise() {
    overlay.hidden = true;
}

closeButton.addEventListener("click", closeSurprise);

overlay.addEventListener("click", (event) => {

    if (event.target === overlay) {
        closeSurprise();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !overlay.hidden) {
        closeSurprise();
    }

});



const openLetter = document.getElementById("openLetter");
const fullLetterOverlay = document.getElementById("fullLetterOverlay");
const closeLetter = document.getElementById("closeLetter");

openLetter.addEventListener("click", () => {

    if (!openLetter.classList.contains("open")) {
        openLetter.classList.add("open");
    } else {
        fullLetterOverlay.hidden = false;
        closeLetter.focus();
    }

});

function closeFullLetter() {
    fullLetterOverlay.hidden = true;
    openLetter.focus();
}

closeLetter.addEventListener("click", closeFullLetter);

fullLetterOverlay.addEventListener("click", (event) => {
    if (event.target === fullLetterOverlay) {
        closeFullLetter();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !fullLetterOverlay.hidden) {
        closeFullLetter();
    }
});


// ===== ÁLBUM MUSICAL PARA ABI =====

const songs = [
    {
        title: "Treasure",
        artist: "Bruno Mars",
        id: "VAWNLYGORew"
    },
    {
        title: "Die For You",
        artist: "The Weeknd",
        id: "SvizVoNjv7A"
    },
    {
        title: "I Feel It Coming",
        artist: "The Weeknd ft. Daft Punk",
        id: "q62d2-Ctz7g"
    },
    {
        title: "Seguro Te Pierdo",
        artist: "Serge y KID FLEX",
        id: "PijtKKDElFw"
    },
    {
        title: "Por Ti",
        artist: "3AM",
        id: "tKzIltxndOs"
    },
    {
        title: "Baby Queen",
        artist: "Gorillaz",
        id: "jJe7EeE9SD0"
    },
    {
        title: "Smell Like Cherry",
        artist: "Alex Vas",
        id: "xZ8F5OAMcaM"
    },
    {
        title: "Angel",
        artist: "Damiano David",
        id: "2NLep_N-J8M"
    },
    {
        title: "Too Sweet",
        artist: "Hozier",
        id: "CIuyuK349Lw"
    },
    {
        title: "The First Time",
        artist: "Damiano David",
        id: "W_4u-ewcvSA"
    },
    {
        title: "Birds",
        artist: "Imagine Dragons",
        id: "bNS2NmBQ4Gc"
    },
    {
        title: "Circles",
        artist: "Post Malone",
        id: "sD9UX5_GiUc"
    }
];

const songList = document.getElementById("songList");
const youtubePlayer = document.getElementById("youtubePlayer");
const currentSong = document.getElementById("currentSong");
const currentArtist = document.getElementById("currentArtist");


function loadSong(index) {
    const song = songs[index];

    youtubePlayer.src =
        `https://www.youtube.com/embed/${song.id}?autoplay=1&controls=1`;

    currentSong.textContent = song.title;
    currentArtist.textContent = song.artist;

    document.querySelectorAll(".song-item").forEach((item, i) => {
        item.classList.toggle("active", i === index);

        const number = item.querySelector(".song-number");

        number.textContent = i === index
            ? "♫"
            : String(i + 1).padStart(2, "0");
    });
}


songs.forEach((song, index) => {
    const button = document.createElement("button");

    button.className = "song-item";
    button.type = "button";

    button.innerHTML = `
        <span class="song-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="song-info">
            <strong>${song.title}</strong>
            <small>${song.artist}</small>
        </span>
    `;

    button.addEventListener("click", () => loadSong(index));

    songList.appendChild(button);
});

// Mostrar la primera canción sin reproducirla automáticamente.
currentSong.textContent = songs[0].title;
currentArtist.textContent = songs[0].artist;

const firstSong = document.querySelector(".song-item");

if (firstSong) {
    firstSong.classList.add("active");
    firstSong.querySelector(".song-number").textContent = "♫";
}