const shopGrid = document.getElementById("shopGrid");

const COPY_ICON = '<img class="btn-icon" src="assets/icons/copy.svg" alt="">';

const products = [

    {
        name: "Merch: Tričko Gasbyn 1",
        description: "Oversized tričko GASBYN 59. Klikni na fotku a uvidíš všechny fotky a velikosti. Velikost a doručení domluvíme v soukromé zprávě.",
        status: "Cena: 345 000 Granulek",
        image: "assets/images/merch-model-front.webp",
        imagePosition: "center 30%",
        link: "merch.html",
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
        code: "!buy sub",
        locked: true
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
        code: "!buy rarita [Sem dej tvoji Raritu]"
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
        code: "!buy kategorie [Sem dej tvoji Kategorii]"
    },

    {
        name: "TTS na Streamu",
        description: "AI řekne tvoji zprávu na Streamu (Sprostý/Nevhodný Slova = BAN)",
        status: "Cena: 750 Granulek",
        image: "assets/images/TTS.png",
        code: "!tts [Sem dej tvoji Zprávu]"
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

function displayProducts() {
    shopGrid.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = product.locked ? "product-card is-locked" : "product-card";

        const position = product.imagePosition ? ` style="object-position:${product.imagePosition}"` : "";
        const image = `<img src="${product.image}" alt="${product.name}"${position}>`;

        card.innerHTML = `
            <div class="product-image">
                ${product.link ? `<a href="${product.link}" aria-label="Otevřít stránku Merch">${image}</a>` : image}
            </div>
            <div class="product-content">
                <span class="product-status">${product.locked ? "🔒 Neaktivní" : product.status}</span>
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                ${product.locked ? `
                <div class="product-command">Tuhle odměnu teď nejde koupit.</div>
                <button class="locked-product" type="button" disabled>🔒 Zamčeno</button>` : `
                <div class="product-command">Příkaz: ${product.code}</div>
                <button class="copy-product" data-code="${product.code}">
                    ${COPY_ICON} Zkopírovat příkaz
                </button>`}
            </div>
        `;

        shopGrid.appendChild(card);
    });
}

displayProducts();

document.addEventListener("click", async (event) => {
    const button = event.target.closest(".copy-product");
    if (!button) return;

    const code = button.dataset.code;

    try {
        await navigator.clipboard.writeText(code);
        showShopToast("Příkaz zkopírován");
        button.innerHTML = "✓ Zkopírováno";
        setTimeout(() => {
            button.innerHTML = COPY_ICON + " Zkopírovat příkaz";
        }, 2000);
    } catch (error) {
        console.error("Nepodařilo se zkopírovat:", error);
    }
});

function showShopToast(message) {
    const toast = document.getElementById("shopToast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.shopToastTimer);
    window.shopToastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
