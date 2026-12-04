// Funkcija za reprodukciju zvuka
function playSound(zvuk) {
    let audio = document.getElementById(zvuk);

    audio.currentTime = 0;
    audio.play();
}

// Povezivanje tipki i zvukova
const tipke = {
    "a": "bubanj",
    "s": "zvono",
    "d": "pljesak",
    "f": "efekt"
};

// Klik na gumbe
document.getElementById("gumbA").addEventListener("click", function() {
    playSound("bubanj");
});

document.getElementById("gumbS").addEventListener("click", function() {
    playSound("zvono");
});

document.getElementById("gumbD").addEventListener("click", function() {
    playSound("pljesak");
});

document.getElementById("gumbF").addEventListener("click", function() {
    playSound("efekt");
});

// Pritisak tipke na tipkovnici
document.addEventListener("keydown", function(event) {

    let tipka = event.key.toLowerCase();

    document.getElementById("poruka").textContent =
        "Pritisnuta tipka: " + tipka.toUpperCase();

    if (tipke[tipka]) {
        playSound(tipke[tipka]);
    } else {
        document.getElementById("poruka").textContent =
            "Nema zvuka za tu tipku!";
    }

});
