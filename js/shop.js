const shopGrid = document.getElementById("shopGrid");

const COPY_ICON = '<img class="btn-icon" src="assets/icons/copy.svg" alt="">';
const INFO_ICON = '<img class="btn-icon" src="assets/icons/info.svg" alt="">';

const products = [

    {
        name: "Merch: Tričko Gasbyn 1",
        description: "Oversized tričko GASBYN 59. Ke každému tričku dostaneš 3 samolepky ZDARMA. Dostupné pouze ve velikosti M.",
        promo: "3 samolepky ZDARMA ke každému tričku",
        status: "Cena: 345 000 Granulek",
        image: "assets/images/merch-model-front.webp",
        imagePosition: "center 30%",
        images: [
            "assets/images/merch-model-front.webp",
            "assets/images/merch-model-back.webp",
            "assets/images/merch-front-flat.webp",
            "assets/images/merch-back-flat.webp"
        ],
        link: "merch.html",
        linkText: "Stránka Merch",
        details: [
            ["Materiál", "Single Jersey, 100 % bavlna"],
            ["Střih", "Moderní oversized"],
            ["Barva", "Černá"],
            ["Velikost", "Pouze M (model má 175 cm)"],
            ["Skladem", "8 ks, omezená první várka"],
            ["Bonus", "3 samolepky zdarma ke každému tričku"]
        ],
        rules: ["Ke každému tričku dostaneš 3 samolepky zdarma.", "Po nákupu mi napiš soukromou zprávu, domluvíme doručení."],
        code: "!buy merch"
    },

    {
        name: "200 V-Bucks Gift",
        description: "Dostaneš od Gasbyna 200 V-Bucks Gift ve Fortnite Shop",
        status: "Cena: 30 000 Granulek",
        image: "assets/images/200-Vbucks.png",
        code: "!buy 200vb"
    },

    {
        name: "Dostaneš Suba v chatu",
        description: "Gasbyn ti daruje Suba přímo na streamu (můžeš vybrat, jestli sobě, nebo někomu jinému)",
        status: "Cena: 21 500 Granulek",
        image: "assets/images/sub.png",
        code: "!buy sub"
    },
    
    {
        name: "Připomínka na SAC",
        description: "Gasbyn připomene na Streamu na SAC: Gasbyn59",
        status: "Cena: 125 Granulek",
        image: "assets/images/SAC.png",
        code: "!buy SAC"
    },

    {
        name: "Jedna rarita zbraní",
        description: "Gasbyn hraje jen s jednou raritou zbraní",
        status: "Cena: 350 Granulek",
        image: "assets/images/Rarita.png",
        code: "!buy rarita [Sem dej tvoji Raritu]",
        rules: ["Za [Sem dej tvoji Raritu] napiš raritu, kterou chceš."]
    },

    {
        name: "10 Dřepů na Streamu",
        description: "Gasbyn udělá 10 dřepů na Streamu",
        status: "Cena: 625 Granulek",
        image: "assets/images/10drepu.png",
        code: "!buy 10drepu"
    },

    {
        name: "Pouze jedna kategorie zbraní",
        description: "Gasbyn hraje jen s jednou kategorií zbraní",
        status: "Cena: 500 Granulek",
        image: "assets/images/kategorie.png",
        code: "!buy kategorie [Sem dej tvoji Kategorii]",
        rules: ["Za [Sem dej tvoji Kategorii] napiš kategorii zbraní, kterou chceš."]
    },

    {
        name: "TTS na Streamu",
        description: "AI řekne tvoji zprávu na Streamu (Sprostý/Nevhodný Slova = BAN)",
        status: "Cena: 750 Granulek",
        image: "assets/images/TTS.png",
        code: "!tts [Sem dej tvoji Zprávu]",
        rules: ["Sprostá a nevhodná slova = BAN."]
    },

    {
        name: "Mimoň / čipmánek hlas",
        description: "Gasbyn bude mluvit jak čipmánek / Mimoň (na 1 minutu)",
        status: "Cena: 1 250 Granulek",
        image: "assets/images/mimon.png",
        code: "!buy mimon"
    },

    {
        name: "Pouze krumpáč",
        description: "Gasbyn hraje jen s krumpáčem",
        status: "Cena: 1 000 Granulek",
        image: "assets/images/pickaxe.png",
        code: "!buy pickaxe"
    },

    {
        name: "Klávesnice a myš místo ovladače",
        description: "Gasbyn hraje na klávesnici a myši místo ovladače",
        status: "Cena: 1 500 Granulek",
        image: "assets/images/kbm.png",
        code: "!buy kbm"
    },

    {
        name: "Vlastní Příkaz",
        description: "Gasbyn vytvoří tvůj vlastní příkaz do Chatu",
        status: "Cena: 5 000 Granulek",
        image: "assets/images/prikaz.png",
        code: "!prikaz ![Tvůj příkaz], [Zpráva příkazu]"
    }

];

const COMMON_RULES = [
    "Nakupuj pouze při aktivním streamu. Mimo stream se granulky nejspíš strhnou a odměnu nedostaneš.",
    "Ceny a dostupnost se můžou měnit, aktuální stav je vždy na streamu."
];

function displayProducts() {
    shopGrid.innerHTML = "";

    products.forEach((product, index) => {
        const card = document.createElement("article");
        card.className = product.locked ? "product-card is-locked" : "product-card";
        card.dataset.index = index;

        const position = product.imagePosition ? ` style="object-position:${product.imagePosition}"` : "";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}"${position}>
            </div>
            <div class="product-content">
                <span class="product-status">${product.locked ? "🔒 Neaktivní" : product.status}</span>
                ${product.promo ? `<div class="product-promo">${product.promo}</div>` : ""}
                <h2>${product.name}</h2>
                <p class="product-short">${product.description}</p>
                <button class="copy-product product-details-button" type="button" aria-haspopup="dialog" aria-controls="shopProductDialog">
                    ${INFO_ICON} Zobrazit podrobnosti
                </button>
            </div>
        `;

        shopGrid.appendChild(card);
    });
}

const modal = document.createElement("dialog");
modal.className = "shop-modal theme-kick";
modal.id = "shopProductDialog";
modal.setAttribute("aria-labelledby", "modalTitle");
document.body.appendChild(modal);

let photos = [];
let photoIndex = 0;

function showPhoto(index) {
    photoIndex = (index + photos.length) % photos.length;
    modal.querySelector(".modal-photo").src = photos[photoIndex];
    modal.querySelectorAll(".modal-thumb").forEach((thumb, i) => {
        thumb.classList.toggle("active", i === photoIndex);
        thumb.setAttribute("aria-pressed", String(i === photoIndex));
    });
}

function openProduct(product, ratio) {
    photos = product.images || [product.image];
    modal.style.setProperty("--ratio", ratio || 1);
    const many = photos.length > 1;
    modal.classList.toggle("has-thumbs", many);
    const rules = (product.rules || []).concat(COMMON_RULES);

    modal.innerHTML = `
        <button class="modal-close" type="button" aria-label="Zavřít">×</button>
        <div class="modal-body">
            <div class="modal-gallery">
                <div class="modal-stage">
                    <img class="modal-photo" alt="${product.name}">
                    ${many ? `
                    <button class="modal-arrow modal-prev" type="button" aria-label="Předchozí fotka">‹</button>
                    <button class="modal-arrow modal-next" type="button" aria-label="Další fotka">›</button>` : ""}
                </div>
                ${many ? `<div class="modal-thumbs">${photos.map((src, i) => `
                    <button class="modal-thumb" type="button" data-photo="${i}" aria-label="Fotka ${i + 1}"><img src="${src}" alt=""></button>`).join("")}
                </div>` : ""}
            </div>
            <div class="modal-info">
                <span class="product-status">${product.locked ? "🔒 Neaktivní" : product.status}</span>
                <h2 id="modalTitle">${product.name}</h2>
                <p>${product.description}</p>
                ${product.promo ? `<div class="product-promo modal-product-promo">${product.promo}</div>` : ""}
                ${product.details ? `<ul class="modal-details">${product.details.map(([label, value]) => `<li><span>${label}</span><b>${value}</b></li>`).join("")}</ul>` : ""}
                <h3>Pravidla</h3>
                <ul class="modal-rules">${rules.map(rule => `<li>${rule}</li>`).join("")}</ul>
                ${product.link ? `<a class="modal-link" href="${product.link}">${product.linkText} →</a>` : ""}
                ${product.locked ? `<button class="locked-product" type="button" disabled>🔒 Zamčeno</button>` : `
                <div class="product-command">Příkaz: <code>${product.code}</code></div>
                <button class="copy-product modal-copy" type="button" data-code="${product.code}">
                    ${COPY_ICON} Zkopírovat příkaz
                </button>`}
            </div>
        </div>
    `;

    const photo = modal.querySelector(".modal-photo");
    // okno se velikostně přizpůsobí poměru stran fotky
    photo.onload = () => modal.style.setProperty("--ratio", photo.naturalWidth / photo.naturalHeight);
    photo.src = photos[0];
    if (many) showPhoto(0);
    modal.showModal();
    modal.scrollTop = 0;
    document.documentElement.classList.add("modal-open");
}

displayProducts();

modal.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));

shopGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest(".product-details-button");
    if (!trigger) return;
    const card = trigger.closest(".product-card");
    if (!card) return;
    const image = card.querySelector(".product-image img");
    openProduct(products[card.dataset.index], image.naturalWidth / image.naturalHeight || 1);
});

modal.addEventListener("click", async (event) => {
    // klik na ztmavené pozadí nebo křížek okno zavře
    if (event.target === modal || event.target.closest(".modal-close")) return modal.close();
    if (event.target.closest(".modal-prev")) return showPhoto(photoIndex - 1);
    if (event.target.closest(".modal-next")) return showPhoto(photoIndex + 1);
    const thumb = event.target.closest(".modal-thumb");
    if (thumb) return showPhoto(Number(thumb.dataset.photo));

    const button = event.target.closest(".modal-copy");
    if (!button) return;

    try {
        await navigator.clipboard.writeText(button.dataset.code);
        button.innerHTML = "✓ Zkopírováno";
    } catch (error) {
        console.error("Nepodařilo se zkopírovat:", error);
        button.innerHTML = "Nejde zkopírovat, opiš příkaz ručně";
    }
    setTimeout(() => {
        button.innerHTML = COPY_ICON + " Zkopírovat příkaz";
    }, 2000);
});

modal.addEventListener("keydown", (event) => {
    if (photos.length < 2) return;
    if (event.key === "ArrowLeft") showPhoto(photoIndex - 1);
    if (event.key === "ArrowRight") showPhoto(photoIndex + 1);
});
