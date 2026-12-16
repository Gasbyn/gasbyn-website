// ===== Databáze příkazů =====

const categoryLabels = {
    community: "Od komunity",
    social: "Sociální sítě",
    games: "Hry",
    stream: "Stream",
    stats: "Statistiky",
    support: "Podpora",
    shop: "Shop",
    secret: "Secret"
};

const COPY_ICON = '<img class="btn-icon" src="assets/icons/copy.svg" alt="">';
const HEART_EMPTY = '<img class="btn-icon" src="assets/icons/heart.svg" alt="">';
const HEART_FULL = '<img class="btn-icon" src="assets/icons/heart-fill.svg" alt="">';

const commands = [

{
    command: "!špenát",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!gasbyninfooživotě",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!mango",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!potkan",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!gasbyn",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!brex",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!fill",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!hahaha",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!mavoabrex",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!smoulove",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!telefon",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!token",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!w",
    category: "community",
    description: "Příkaz vytvořený komunitou.",
},

{
    command: "!1v1",
    category: "games",
    description: "Pošle hráči kód na moji 1v1 mapu.",
},

{
    command: "!discord",
    category: "social",
    description: "Pošle odkaz na Discord server.",
},

{
    command: "!goal",
    category: "stream",
    description: "Zobrazí aktuální cíl streamu.",
},

{
    command: "!nick",
    category: "games",
    description: "Pošle můj Fortnite nick.",
},

{
    command: "!petice",
    category: "support",
    description: "Pošle odkaz na petici.",
},

{
    command: "!pillars",
    category: "games",
    description: "Pošle kód na Pillars mapu.",
},

{
    command: "!pr",
    category: "games",
    description: "Ukáže Power Ranking (PR) ve Fortnite.",
},

{
    command: "!zonewars",
    category: "games",
    description: "Pošle kód na Zone Wars mapu.",
},

{
    command: "!schedule",
    category: "stream",
    description: "Ukáže přibližný čas streamů.",
},

{
    command: "!sub",
    category: "support",
    description: "Pošle odkaz na zakoupení Suba.",
},

{
    command: "!subvyhody",
    category: "support",
    description: "Ukáže výhody Suba na Kicku.",
},

{
    command: "!tiktok",
    category: "social",
    description: "Pošle odkaz na TikTok.",
},

{
    command: "!tip",
    category: "support",
    description: "Pošle odkaz na podporu přes Streamlabs.",
},

{
    command: "!youtube",
    category: "social",
    description: "Pošle odkaz na YouTube kanál.",
},

{
    command: "!instagram",
    category: "social",
    description: "Pošle odkaz na Instagram.",
},

{
    command: "!kick",
    category: "social",
    description: "Pošle odkaz na Kick.",
},

{
    command: "!followage",
    category: "stats",
    description: "Ukáže, jak dlouho má člověk follow.",
},

{
    command: "!level",
    category: "stats",
    description: "Ukáže level chatu.",
},

{
    command: "!granulky",
    category: "stats",
    description: "Ukáže počet bodů/granulek.",
},

{
    command: "!shop",
    category: "shop",
    description: "Otevře informace o Kick Shopu.",
},

{
    command: "!uptime",
    category: "stream",
    description: "Ukáže délku aktuálního streamu.",
},

{
    command: "!watchtime",
    category: "stats",
    description: "Ukáže watchtime uživatele.",
},

{
    command: "!top",
    category: "stats",
    description: "Ukáže top lidi podle watchtime a granulek.",
},

{
    command: "!xp",
    category: "stats",
    description: "Ukáže XP do dalšího levelu.",
},

{
    command: "!ping",
    category: "games",
    description: "Pošle video s návodem na menší ping.",
},

{
    command: "!soutěž",
    category: "stream",
    description: "Ukáže informace o soutěži.",
},

{
    command: "!Playlist",
    category: "stream",
    description: "Ukáže playlist, který hraje na streamu.",
},

{
    command: "!optimizer",
    category: "stream",
    description: "Pošle odkaz na Gasbyn Optimizer ke stažení.",
},

{
    command: "!setup",
    category: "stream",
    description: "Ukáže informace o mém setupu.",
},

{
    command: "!gpu",
    category: "stream",
    description: "Ukáže, jakou mám grafickou kartu.",
},

{
    command: "!cpu",
    category: "stream",
    description: "Ukáže, jaký mám procesor.",
},

{
    command: "!controller",
    category: "stream",
    description: "Ukáže, jaký používám ovladač.",
},

{
    command: "!settings",
    category: "stream",
    description: "Ukáže nastavení (her / streamu).",
},

{
    command: "!mic",
    category: "stream",
    description: "Ukáže, jaký mám mikrofon.",
},

{
    command: "!mobil",
    category: "stream",
    description: "Ukáže informace o mém mobilu.",
},

{
    command: "!headset",
    category: "stream",
    description: "Ukáže, jaká mám sluchátka.",
},

{
    command: "!keylight",
    category: "stream",
    description: "Ukáže info o key light (osvětlení).",
},

{
    command: "!monitor",
    category: "stream",
    description: "Ukáže, jaký mám monitor.",
},

{
    command: "!kamera",
    category: "stream",
    description: "Ukáže, jakou mám kameru.",
},

{
    command: "********",
    category: "secret",
    description: "Tento příkaz zůstává tajný.",
}

];

// ===== Elementy stránky =====

const grid = document.getElementById("commandsGrid");
const search = document.getElementById("search");
const commandCount = document.getElementById("commandCount");
const favoriteCount = document.getElementById("favoriteCount");
const toast = document.getElementById("toast");

let favorites = JSON.parse(
    localStorage.getItem("gasbynFavorites")
) || [];

function favoriteLabel(isFav) {
    return isFav
        ? HEART_FULL + " Uloženo"
        : HEART_EMPTY + " Uložit";
}

function displayCommands(list) {
    const sortedList = [...list].sort((a, b) => {
        const aFavorite = favorites.includes(a.command);
        const bFavorite = favorites.includes(b.command);
        if (aFavorite && !bFavorite) return -1;
        if (!aFavorite && bFavorite) return 1;
        return 0;
    });

    grid.innerHTML = "";

    sortedList.forEach(cmd => {
        const card = document.createElement("div");
        card.className = "command-card";

        if (cmd.category === "secret") {
            card.classList.add("secret-card");
        }

        const tagLabel = categoryLabels[cmd.category] || cmd.category;
        const isFav = favorites.includes(cmd.command);

        card.innerHTML = `
        <h3>${cmd.command}</h3>
        <p>${cmd.description}</p>
        <span class="tag">${tagLabel}</span>
        <div class="buttons">
            <button class="copy" data-copy="${cmd.command}">
                ${COPY_ICON} Kopírovat
            </button>
            <button class="favorite">
                ${favoriteLabel(isFav)}
            </button>
        </div>
        `;

        grid.appendChild(card);

        const favoriteButton = card.querySelector(".favorite");
        favoriteButton.addEventListener("click", () => {
            if (favorites.includes(cmd.command)) {
                favorites = favorites.filter(favorite => favorite !== cmd.command);
                favoriteButton.innerHTML = favoriteLabel(false);
            } else {
                favorites.push(cmd.command);
                favoriteButton.innerHTML = favoriteLabel(true);
            }
            localStorage.setItem("gasbynFavorites", JSON.stringify(favorites));
            favoriteCount.textContent = favorites.length;
        });

        const copyButton = card.querySelector(".copy");
        copyButton.addEventListener("click", async () => {
            await navigator.clipboard.writeText(cmd.command);
            copyButton.innerHTML = "✓ Zkopírováno";
            toast.textContent = `Příkaz ${cmd.command} byl zkopírován.`;
            toast.classList.add("show");
            setTimeout(() => {
                toast.classList.remove("show");
            }, 2000);
            setTimeout(() => {
                copyButton.innerHTML = COPY_ICON + " Kopírovat";
            }, 2000);
        });
    });
}

displayCommands(commands);

commandCount.textContent = commands.length;
favoriteCount.textContent = favorites.length;

search.addEventListener("input", filterCommands);

const categoryButtons = document.querySelectorAll(".category");
let currentCategory = "all";

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        currentCategory = button.dataset.category;
        filterCommands();
    });
});

function filterCommands() {
    const text = search.value.toLowerCase();
    const filtered = commands.filter(cmd => {
        const matchSearch =
            cmd.command.toLowerCase().includes(text) ||
            cmd.description.toLowerCase().includes(text);
        const matchCategory =
            currentCategory === "all" ||
            cmd.category === currentCategory;
        return matchSearch && matchCategory;
    });
    displayCommands(filtered);
    commandCount.textContent = filtered.length;
}
