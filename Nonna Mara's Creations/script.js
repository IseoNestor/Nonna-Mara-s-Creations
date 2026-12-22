
const translations = {

    it: {
        home: "Home",
        shop: "Creazioni",
        about: "Chi siamo",
        contact: "Contatti",
        welcome: "Fatto con amore",
        heading: "Un mondo pieno di creatività!",
        description: "Scopri il mondo di Nonna Mara's Creations.",
        explore: "Scopri le creazioni",
        collection: "Le nostre creazioni",
        collectionText: "Scopri tutte le nostre creazioni speciali.",
        search: "Cerca creazioni...",
        aboutSmall: "La nostra storia",
        aboutTitle: "Chi siamo",
        aboutText: "Benvenuti da Nonna Mara's Creations! Ogni creazione è realizzata con cura e amore.",
        contactTitle: "Contattaci",
        contactText: "Hai trovato la tua creazione preferita? Contattaci per maggiori informazioni.",
        email: "Scrivici",
        available: "Disponibile",
        unavailable: "Non disponibile",
        noResults: "Nessuna creazione trovata.",
        footer: "Realizzato con amore."
    },

    en: {
        home: "Home",
        shop: "Creations",
        about: "About Us",
        contact: "Contact",
        welcome: "Made with love",
        heading: "A World Full of Creativity!",
        description: "Discover the world of Nonna Mara's Creations.",
        explore: "Explore Creations",
        collection: "Our Creations",
        collectionText: "Discover all our special creations.",
        search: "Search creations...",
        aboutSmall: "Our Story",
        aboutTitle: "About Us",
        aboutText: "Welcome to Nonna Mara's Creations! Every creation is made with care and love.",
        contactTitle: "Contact Us",
        contactText: "Found your favourite creation? Contact us for more information.",
        email: "Email Us",
        available: "Available",
        unavailable: "Unavailable",
        noResults: "No creations found.",
        footer: "Made with love."
    },

    fr: {
        home: "Accueil",
        shop: "Créations",
        about: "À propos",
        contact: "Contact",
        welcome: "Fait avec amour",
        heading: "Un monde plein de créativité !",
        description: "Découvrez l'univers de Nonna Mara's Creations.",
        explore: "Découvrir les créations",
        collection: "Nos créations",
        collectionText: "Découvrez toutes nos créations spéciales.",
        search: "Rechercher des créations...",
        aboutSmall: "Notre histoire",
        aboutTitle: "À propos",
        aboutText: "Bienvenue chez Nonna Mara's Creations ! Chaque création est réalisée avec soin et amour.",
        contactTitle: "Contactez-nous",
        contactText: "Vous avez trouvé votre création préférée ? Contactez-nous pour plus d'informations.",
        email: "Écrivez-nous",
        available: "Disponible",
        unavailable: "Indisponible",
        noResults: "Aucune création trouvée.",
        footer: "Créé avec amour."
    },

    de: {
        home: "Startseite",
        shop: "Kreationen",
        about: "Über uns",
        contact: "Kontakt",
        welcome: "Mit Liebe gemacht",
        heading: "Eine Welt voller Kreativität!",
        description: "Entdecke die Welt von Nonna Mara's Creations.",
        explore: "Kreationen entdecken",
        collection: "Unsere Kreationen",
        collectionText: "Entdecke all unsere besonderen Kreationen.",
        search: "Kreationen suchen...",
        aboutSmall: "Unsere Geschichte",
        aboutTitle: "Über uns",
        aboutText: "Willkommen bei Nonna Mara's Creations! Jede Kreation wird mit Sorgfalt und Liebe gemacht.",
        contactTitle: "Kontaktiere uns",
        contactText: "Hast du deine Lieblingskreation gefunden? Kontaktiere uns für weitere Informationen.",
        email: "Schreib uns",
        available: "Verfügbar",
        unavailable: "Nicht verfügbar",
        noResults: "Keine Kreationen gefunden.",
        footer: "Mit Liebe gemacht."
    }

};


/* =================================
   PRODUCTS
================================= */

const products = [

    {
        id: 1,
        image: "",
        price: 15,
        available: true,
        name: {
            it: "Orsetto",
            en: "Classic Teddy Bear",
            fr: "Ours en peluche classique",
            de: "Klassischer Teddybär"
        },
        description: {
            it: "Un morbido orsetto da coccolare.",
            en: "A soft teddy bear to cuddle.",
            fr: "Un ours doux à câliner.",
            de: "Ein weicher Teddybär zum Kuscheln."
        }
    },

    {
        id: 2,
        image: "",
        price: 18,
        available: true,
        name: {
            it: "Coniglietto",
            en: "Little Bunny",
            fr: "Petit lapin",
            de: "Kleines Häschen"
        },
        description: {
            it: "Un piccolo coniglietto adorabile.",
            en: "An adorable little bunny.",
            fr: "Un adorable petit lapin.",
            de: "Ein bezauberndes kleines Häschen."
        }
    },

    {
        id: 3,
        image: "",
        price: 20,
        available: true,
        name: {
            it: "Cucciolo",
            en: "Little Puppy",
            fr: "Petit chiot",
            de: "Kleiner Welpe"
        },
        description: {
            it: "Un tenero cucciolo da amare.",
            en: "A lovely little puppy.",
            fr: "Un adorable petit chiot.",
            de: "Ein süßer kleiner Welpe."
        }
    },

    {
        id: 4,
        image: "",
        price: 17,
        available: true,
        name: {
            it: "Agnellino",
            en: "Little Lamb",
            fr: "Petit agneau",
            de: "Kleines Lamm"
        },
        description: {
            it: "Un agnellino soffice e dolce.",
            en: "A soft and sweet little lamb.",
            fr: "Un petit agneau doux et moelleux.",
            de: "Ein weiches und süßes kleines Lamm."
        }
    },

    {
        id: 5,
        image: "",
        price: 22,
        available: false,
        name: {
            it: "Orsetto Viola",
            en: "Purple Teddy Bear",
            fr: "Ours en peluche violet",
            de: "Lila Teddybär"
        },
        description: {
            it: "Un orsetto speciale color viola.",
            en: "A special purple teddy bear.",
            fr: "Un ours spécial de couleur violette.",
            de: "Ein besonderer lila Teddybär."
        }
    },

    {
        id: 6,
        image: "",
        price: 19,
        available: true,
        name: {
            it: "Volpino",
            en: "Little Fox",
            fr: "Petit renard",
            de: "Kleiner Fuchs"
        },
        description: {
            it: "Una piccola volpe molto carina.",
            en: "A very cute little fox.",
            fr: "Un petit renard très mignon.",
            de: "Ein sehr niedlicher kleiner Fuchs."
        }
    },

    /* NEW CREATION 7 */

    {
        id: 7,
        image: "",
        price: 0,
        available: true,
        name: {
            it: "Creazione 7",
            en: "Creation 7",
            fr: "Création 7",
            de: "Kreation 7"
        },
        description: {
            it: "Nuova creazione in arrivo.",
            en: "New creation coming soon.",
            fr: "Nouvelle création bientôt disponible.",
            de: "Neue Kreation kommt bald."
        }
    },

    /* NEW CREATION 8 */

    {
        id: 8,
        image: "",
        price: 0,
        available: true,
        name: {
            it: "Creazione 8",
            en: "Creation 8",
            fr: "Création 8",
            de: "Kreation 8"
        },
        description: {
            it: "Nuova creazione in arrivo.",
            en: "New creation coming soon.",
            fr: "Nouvelle création bientôt disponible.",
            de: "Neue Kreation kommt bald."
        }
    }

];


/* =================================
   DISPLAY PRODUCTS
================================= */

function displayProducts(searchTerm = "") {

    const container = document.getElementById("products");
    const language = document.documentElement.lang || "it";
    const text = translations[language];

    container.innerHTML = "";

    const filteredProducts = products.filter(product =>
        product.name[language]
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    if (filteredProducts.length === 0) {

        container.innerHTML =
            `<p class="no-results">${text.noResults}</p>`;

        return;

    }

    filteredProducts.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        if (product.image) {

            const image = document.createElement("img");

            image.src = product.image;
            image.alt = product.name[language];

            card.appendChild(image);

        } else {

            const placeholder = document.createElement("div");

            placeholder.className = "product-image-empty";

            card.appendChild(placeholder);

        }

        const name = document.createElement("h3");
        name.textContent = product.name[language];

        const description = document.createElement("p");
        description.textContent = product.description[language];

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = "€" + product.price;

        const availability = document.createElement("p");

        availability.textContent = product.available
            ? text.available
            : text.unavailable;

        availability.className = product.available
            ? "available"
            : "unavailable";

        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(price);
        card.appendChild(availability);

        container.appendChild(card);

    });

}


/* =================================
   CHANGE LANGUAGE
================================= */

function changeLanguage(language) {

    if (!translations[language]) {
        language = "it";
    }

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.getAttribute("data-i18n-placeholder");

        if (translations[language][key]) {
            element.placeholder = translations[language][key];
        }

    });

    document.getElementById("languageSelect").value = language;

    localStorage.setItem("selectedLanguage", language);

    displayProducts(document.getElementById("search").value);

}


/* =================================
   LANGUAGE SELECTOR
================================= */

document.getElementById("languageSelect").addEventListener("change", function () {

    changeLanguage(this.value);

});


/* =================================
   SEARCH
================================= */

document.getElementById("search").addEventListener("input", function () {

    displayProducts(this.value);

});


/* =================================
   START WEBSITE
================================= */

const savedLanguage =
    localStorage.getItem("selectedLanguage") || "it";

changeLanguage(savedLanguage);
