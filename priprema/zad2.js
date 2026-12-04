
const pokreni = document.getElementById("pokreni");
const pravokutnik = document.getElementById("pravokutnik");
const poruka = document.getElementById("poruka");
const najbolje = document.getElementById("najbolje");

let aktivnaIgra = false;
let promijenjenaBoja = false;
let vrijemePocetka;
let timer;

let najboljeVrijeme = Infinity;

pokreni.addEventListener("click", function() {

    // Sprječava pokretanje više igara istovremeno
    if (aktivnaIgra) {
        return;
    }

    aktivnaIgra = true;
    promijenjenaBoja = false;

    pravokutnik.style.backgroundColor = "gray";
    poruka.textContent = "Pričekaj promjenu boje...";

    // Nasumično čekanje od 2 do 5 sekundi
    let cekanje = Math.floor(Math.random() * 3000) + 2000;

    timer = setTimeout(function() {

        pravokutnik.style.backgroundColor = "green";

        vrijemePocetka = Date.now();
        promijenjenaBoja = true;

        poruka.textContent = "KLIKNI SADA!";

    }, cekanje);
});

pravokutnik.addEventListener("click", function() {

    if (!aktivnaIgra) {
        return;
    }

    // Klik prije promjene boje
    if (!promijenjenaBoja) {

        clearTimeout(timer);

        poruka.textContent = "Prerano! Pokušaj ponovno.";

        pravokutnik.style.backgroundColor = "red";

        aktivnaIgra = false;

        return;
    }

    // Izračun vremena reakcije
    let vrijemeReakcije = Date.now() - vrijemePocetka;

    poruka.textContent = "Tvoje vrijeme reakcije: "
        + vrijemeReakcije + " ms";

    pravokutnik.style.backgroundColor = "blue";

    // Provjera najboljeg vremena
    if (vrijemeReakcije < najboljeVrijeme) {

        najboljeVrijeme = vrijemeReakcije;

        najbolje.textContent = najboljeVrijeme;
    }

    aktivnaIgra = false;
});
