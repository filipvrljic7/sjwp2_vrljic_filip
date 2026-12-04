
const pitanja = [
    {
        pitanje: "Koji je glavni grad Hrvatske?",
        odgovori: ["Split", "Zagreb", "Rijeka"],
        tocno: 1
    },
    {
        pitanje: "Koliko planeta ima Sunčev sustav?",
        odgovori: ["7", "8", "9"],
        tocno: 1
    },
    {
        pitanje: "Koji je kemijski simbol za zlato?",
        odgovori: ["Ag", "Fe", "Au"],
        tocno: 2
    },
    {
        pitanje: "Koja je najveća životinja na svijetu?",
        odgovori: ["Slon", "Plavi kit", "Žirafa"],
        tocno: 1
    },
    {
        pitanje: "Koliko minuta ima jedan sat?",
        odgovori: ["30", "45", "60"],
        tocno: 2
    }
];

let trenutnoPitanje = 0;
let bodovi = 0;
let vrijeme = 10;
let timer;
let zakljucano = false;

function prikaziPitanje() {
    zakljucano = false;
    vrijeme = 10;

    document.getElementById("vrijeme").textContent = vrijeme;
    document.getElementById("poruka").textContent = "";

    const p = pitanja[trenutnoPitanje];

    document.getElementById("pitanje").textContent =
        p.pitanje;

    const odgovoriDiv = document.getElementById("odgovori");
    odgovoriDiv.innerHTML = "";

    p.odgovori.forEach((odgovor, index) => {
        const gumb = document.createElement("button");

        gumb.textContent = odgovor;

        gumb.onclick = () => provjeriOdgovor(index);

        odgovoriDiv.appendChild(gumb);
        odgovoriDiv.appendChild(document.createElement("br"));
    });

    pokreniTimer();
}

function pokreniTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        vrijeme--;

        document.getElementById("vrijeme").textContent =
            vrijeme;

        if (vrijeme <= 0) {
            clearInterval(timer);
            provjeriOdgovor(-1);
        }

    }, 1000);
}

function provjeriOdgovor(odabir) {
    if (zakljucano) return;

    zakljucano = true;
    clearInterval(timer);

    const tocno = pitanja[trenutnoPitanje].tocno;
    const poruka = document.getElementById("poruka");

    if (odabir === tocno) {
        poruka.textContent = "Točan odgovor!";
        bodovi++;
    } else if (odabir === -1) {
        poruka.textContent = "Vrijeme je isteklo!";
    } else {
        poruka.textContent = "Netočan odgovor!";
    }

    // Onemogući sve gumbe
    const gumbi = document.querySelectorAll("#odgovori button");

    gumbi.forEach(gumb => {
        gumb.disabled = true;
    });

    // Sljedeće pitanje nakon 2 sekunde
    setTimeout(() => {
        trenutnoPitanje++;

        if (trenutnoPitanje < pitanja.length) {
            prikaziPitanje();
        } else {
            zavrsiKviz();
        }

    }, 2000);
}

function zavrsiKviz() {
    document.getElementById("kviz").style.display = "none";
    document.getElementById("rezultat").style.display = "block";

    document.getElementById("bodovi").textContent =
        "Točni odgovori: " + bodovi + " / " + pitanja.length;
}

function novaIgra() {
    trenutnoPitanje = 0;
    bodovi = 0;

    document.getElementById("kviz").style.display = "block";
    document.getElementById("rezultat").style.display = "none";

    prikaziPitanje();
}

// Pokretanje kviza
prikaziPitanje();
