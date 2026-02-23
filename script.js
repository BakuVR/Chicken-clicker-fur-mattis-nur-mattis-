let nuggets = 0;
let autoKlicker = 0;
let autoKosten = 50;

let klickMultiplikator = 1;
let multiKosten = 100;

let streak = 0; // Click Streak
let lastClick = Date.now();

const nuggetAnzeige = document.getElementById("nuggetAnzahl");
const klickBild = document.getElementById("klickBild");
const autoButton = document.getElementById("autoKlicker");
const autoKostenAnzeige = document.getElementById("autoKosten");
const autoAnzahlAnzeige = document.getElementById("autoAnzahl");
const multiButton = document.getElementById("multiUpgrade");
const multiKostenAnzeige = document.getElementById("multiKosten");
const multiWertAnzeige = document.getElementById("multiWert");
const klickSound = document.getElementById("klickSound");
const achieveListe = document.getElementById("achieveListe");
const memeText = document.getElementById("memeText");
const goldenNugget = document.getElementById("goldenNugget");

let achievements = [
    { name: "Erster Klick!", check: () => nuggets >= 1, unlocked: false },
    { name: "10 Nuggets gesammelt", check: () => nuggets >= 10, unlocked: false },
    { name: "50 Nuggets gesammelt", check: () => nuggets >= 50, unlocked: false },
    { name: "Erster Multiplikator", check: () => klickMultiplikator > 1, unlocked: false },
    { name: "Nugget Glückspilz 🍀", check: () => nuggets >= 777, unlocked: false },
];

let memes = [
    "6 Nuggets bitte! 😎",
    "7 Nuggets incoming 🍗",
    "Mattis liebt Nuggets ❤️",
    "Tobi sagt: Mehr Klicks! 💥",
    "Glückspilz aktiv! 🍀",
    "Nugget Overload! 🤯",
    "Noch ein Klick, Bro! 🔥"
];

// 🔹 Klick auf Chicken
klickBild.addEventListener("click", () => {
    let jetzt = Date.now();

    // Click Streak Bonus
    if (jetzt - lastClick < 1000) streak++;
    else streak = 1;
    lastClick = jetzt;

    let bonus = Math.floor(Math.random() * 3); // Random Bonus 0-2
    let total = klickMultiplikator + bonus + Math.floor(streak / 5);
    nuggets += total;

    klickSound.currentTime = 0;
    klickSound.play();

    updateMeme();
    aktualisieren();
});

// 🔹 Meme Update
function updateMeme() {
    const randomIndex = Math.floor(Math.random() * memes.length);
    memeText.textContent = memes[randomIndex];
}

// 🔹 Auto-Klicker kaufen
autoButton.addEventListener("click", () => {
    if (nuggets >= autoKosten) {
        nuggets -= autoKosten;
        autoKlicker++;
        autoKosten = Math.floor(autoKosten * 1.5);
        aktualisieren();
    }
});

// 🔹 Multiplikator kaufen
multiButton.addEventListener("click", () => {
    if (nuggets >= multiKosten) {
        nuggets -= multiKosten;
        klickMultiplikator = +(klickMultiplikator * 1.25).toFixed(2);
        multiKosten = Math.floor(multiKosten * 2);
        aktualisieren();
    }
});

// 🔹 Auto-Klicker jede Sekunde
setInterval(() => {
    nuggets += autoKlicker * klickMultiplikator;
    aktualisieren();
}, 1000);

// 🔹 Update Anzeige + Achievements
function aktualisieren() {
    nuggetAnzeige.textContent = "Nuggets: " + Math.floor(nuggets);
    autoKostenAnzeige.textContent = autoKosten;
    autoAnzahlAnzeige.textContent = autoKlicker;
    multiKostenAnzeige.textContent = multiKosten;
    multiWertAnzeige.textContent = klickMultiplikator;

    achievements.forEach(a => {
        if (!a.unlocked && a.check()) {
            a.unlocked = true;
            const li = document.createElement("li");
            li.textContent = a.name + " ✅";
            achieveListe.appendChild(li);
        }
    });
}

// 🔹 Golden Nugget Event
function spawnGoldenNugget() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    goldenNugget.style.left = x + "px";
    goldenNugget.style.top = y + "px";
    goldenNugget.style.display = "block";
    goldenNugget.style.opacity = "1";

    setTimeout(() => {
        goldenNugget.style.opacity = "0";
        setTimeout(() => { goldenNugget.style.display = "none"; }, 200);
    }, 20000); // 20 Sekunden sichtbar
}

goldenNugget.addEventListener("click", () => {
    const megaBonus = 50 + Math.floor(Math.random() * 50);
    nuggets += megaBonus;

    const li = document.createElement("li");
    li.textContent = "Golden Nugget gefangen! 💰 +" + megaBonus;
    achieveListe.appendChild(li);

    goldenNugget.style.transform = "scale(1.5)";
    setTimeout(() => {
        goldenNugget.style.display = "none";
        goldenNugget.style.transform = "scale(1)";
    }, 300);

    aktualisieren();
});

function goldenNuggetSpawner() {
    const delay = 15000 + Math.random() * 5000; // 15–20 Sekunden
    setTimeout(() => {
        spawnGoldenNugget();
        goldenNuggetSpawner();
    }, delay);
}

goldenNuggetSpawner();