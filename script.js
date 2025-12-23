const recepten = [
    {
        titel: "Pasta met tomaat en olijfolie",
        foto: "https://via.placeholder.com/400x200?text=Pasta",
        tekst: "Kook pasta. Meng met tomaat, olijfolie, peper en zout."
    },
    {
        titel: "Groentesoep met linzen",
        foto: "https://via.placeholder.com/400x200?text=Soep",
        tekst: "Bak groenten. Voeg linzen en bouillon toe. Kook tot gaar."
    },
    {
        titel: "Omelet met spinazie",
        foto: "https://via.placeholder.com/400x200?text=Omelet",
        tekst: "Klop eieren. Voeg spinazie toe. Bak in pan."
    },
    {
        titel: "Rijst met geroosterde groenten",
        foto: "https://via.placeholder.com/400x200?text=Rijst",
        tekst: "Rooster groenten. Kook rijst. Meng samen."
    },
    {
        titel: "Salade met avocado en citroen",
        foto: "https://via.placeholder.com/400x200?text=Salade",
        tekst: "Snijd avocado en groenten. Besprenkel met citroen en olijfolie."
    }
];

let huidigeIndex = Math.floor(Math.random() * recepten.length);

function toonHuidigRecept() {
    document.getElementById("recept-foto").src = recepten[huidigeIndex].foto;
    document.getElementById("recept-titel").textContent = recepten[huidigeIndex].titel;
    document.getElementById("recept-tekst").textContent = recepten[huidigeIndex].tekst;
}

function volgendeRecept() {
    huidigeIndex++;
    if (huidigeIndex >= recepten.length) {
        huidigeIndex = 0;
    }
    toonHuidigRecept();
}

function vorigeRecept() {
    huidigeIndex--;
    if (huidigeIndex < 0) {
        huidigeIndex = recepten.length - 1;
    }
    toonHuidigRecept();
}

function receptVanDeDag() {
    huidigeIndex = Math.floor(Math.random() * recepten.length);
    toonHuidigRecept();
}

// Knoppen koppelen
document.getElementById("volgende").addEventListener("click", volgendeRecept);
document.getElementById("vorige").addEventListener("click", vorigeRecept);
document.getElementById("dag").addEventListener("click", receptVanDeDag);

// Start met een recept
toonHuidigRecept();

// Registreer service worker voor PWA
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js');
}