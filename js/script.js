const hiddenElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.05,
    rootMargin: "0px 0px -20px 0px"
});

hiddenElements.forEach((el) => observer.observe(el));

setTimeout(() => {
    document.querySelectorAll(".reveal:not(.show)").forEach((el) => {
        el.classList.add("show");
    });
}, 1000);

requestAnimationFrame(() => {
    hiddenElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add("show");
            observer.unobserve(el);
        }
    });
});


function formatRoundedCount(value) {
    const number = Number(value);
    if (!Number.isFinite(number) || number < 0) {
        return "—";
    }
    // Zaokrouhlení dolů na desítky: 2147 → 2140, 783 → 780
    const rounded = Math.floor(number / 10) * 10;
    if (rounded >= 1000) {
        const str = String(rounded);
        const withSpace = str.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        return withSpace + "+";
    }
    return rounded + "+";
}


function escapeHtml(value) {
    const map = {
        "&": "&" + "amp;",
        "<": "&" + "lt;",
        ">": "&" + "gt;",
        '"': "&" + "quot;",
        "'": "&#039;"
    };
    return String(value ?? "").replace(/[&<>"']/g, (ch) => map[ch]);
}


async function loadHomeData() {
    const youtubeSubscribers = document.getElementById("youtubeSubscribers");
    const kickFollowers = document.getElementById("kickFollowers");
    const latestVideoCard = document.getElementById("latestVideoCard");

    if (!youtubeSubscribers && !kickFollowers && !latestVideoCard) {
        return;
    }

    try {
        const response = await fetch("data.json?cache=" + Date.now(), {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Data unavailable");
        }

        const data = await response.json();

        if (youtubeSubscribers && data.youtube && data.youtube.subscribers != null) {
            const subs = Number(data.youtube.subscribers);
            // Rozbité čtení (2 místo 2.4 tisíc) by po zaokrouhlení ukázalo 0+.
            if (Number.isFinite(subs) && subs >= 100) {
                youtubeSubscribers.textContent = formatRoundedCount(subs);
            }
        }

        if (kickFollowers && data.kick && data.kick.followers != null && !window.kickFollowersFromApi) {
            kickFollowers.textContent = formatRoundedCount(data.kick.followers);
        }

        if (latestVideoCard && data.youtube && data.youtube.latestVideo && data.youtube.latestVideo.id) {
            const video = data.youtube.latestVideo;
            const safeTitle = escapeHtml(video.title);
            const safeThumbnail = escapeHtml(video.thumbnail);
            const videoUrl = "https://www.youtube.com/watch?v=" + encodeURIComponent(video.id);

            latestVideoCard.innerHTML =
                '<a class="latest-video-link" href="' + videoUrl + '" target="_blank" rel="noopener noreferrer">' +
                    '<div class="latest-video-thumb-wrap">' +
                        '<img class="latest-video-thumb" src="' + safeThumbnail + '" alt="Miniatura videa: ' + safeTitle + '" loading="lazy">' +
                        '<span class="latest-video-play">▶</span>' +
                    '</div>' +
                    '<div class="latest-video-info">' +
                        '<span class="latest-video-label">NEJNOVĚJŠÍ VIDEO</span>' +
                        '<h3>' + safeTitle + '</h3>' +
                        '<span class="latest-video-open">▶ Otevřít na YouTube</span>' +
                    '</div>' +
                '</a>';
        } else if (latestVideoCard) {
            latestVideoCard.innerHTML =
                '<h3>Nejnovější video</h3>' +
                '<p>Nejnovější video se momentálně nepodařilo načíst.</p>' +
                '<a href="https://www.youtube.com/@Gasbyn" target="_blank" rel="noopener noreferrer">Přejít na YouTube</a>';
        }
    } catch (error) {
        if (latestVideoCard) {
            latestVideoCard.innerHTML =
                '<h3>Nejnovější video</h3>' +
                '<p>Nejnovější video se momentálně nepodařilo načíst.</p>' +
                '<a href="https://www.youtube.com/@Gasbyn" target="_blank" rel="noopener noreferrer">Přejít na YouTube</a>';
        }
    }
}


const OPTIMIZER_FALLBACK_URL =
    "https://github.com/Gasbyn/GasbynOptimizer/releases/latest";

// Verzi načítáme z místního data.json, který aktualizuje GitHub Actions.
// Prohlížeč návštěvníka proto nemusí volat GitHub API.
async function fetchStoredRelease() {
    const response = await fetch("data.json?cache=" + Date.now(), { cache: "no-store" });
    if (!response.ok) throw new Error("Data unavailable");
    const data = await response.json();
    const opt = data.optimizer || {};
    if (!opt.downloadUrl) throw new Error("No stored release");
    return opt;
}

async function loadOptimizerDownload() {
    const downloadBtn = document.getElementById("optimizerDownload");
    if (!downloadBtn) return;

    let release = null;
    try {
        release = await fetchStoredRelease();
    } catch (error) {
        release = null;
    }

    downloadBtn.href = release ? release.downloadUrl : OPTIMIZER_FALLBACK_URL;

    const version = document.getElementById("optimizerVersion");
    if (version && release && release.version) {
        const size = release.size ? " · " + Math.round(release.size / 1048576) + " MB" : "";
        version.textContent = "Verze " + release.version.replace(/^v/, "") + size;
    }

    const sums = document.getElementById("optimizerSums");
    if (sums && release && release.sumsUrl) sums.href = release.sumsUrl;
}

// Externí přehrávač Kick se nenačítá automaticky.
// Návštěvník jej otevře až po výslovném kliknutí na tlačítko.
function setupKickPlayer() {
    const consent = document.getElementById("kickPlayerConsent");
    const button = document.getElementById("loadKickPlayer");
    const disconnect = document.getElementById("unloadKickPlayer");
    const frame = document.getElementById("kickLiveFrame");
    const notice = document.getElementById("kickPlayerNotice");
    const consentLabel = document.querySelector(".kick-player-consent");
    if (!button || !frame || !consent || !disconnect) return;

    button.disabled = !consent.checked;
    consent.addEventListener("change", () => {
        button.disabled = !consent.checked;
    });
    button.addEventListener("click", () => {
        if (!consent.checked) return;
        frame.src = "https://player.kick.com/gasbyn";
        frame.hidden = false;
        button.hidden = true;
        consent.disabled = true;
        if (consentLabel) consentLabel.hidden = true;
        if (disconnect) disconnect.hidden = false;
        if (notice) notice.hidden = true;
    });
    disconnect.addEventListener("click", () => {
        frame.removeAttribute("src");
        frame.hidden = true;
        disconnect.hidden = true;
        button.hidden = false;
        consent.disabled = false;
        consent.checked = false;
        button.disabled = true;
        if (consentLabel) consentLabel.hidden = false;
        if (notice) notice.hidden = false;
    });
}

setupKickPlayer();

loadHomeData();
loadOptimizerDownload();
setInterval(loadHomeData, 6 * 60 * 60 * 1000);
setInterval(loadOptimizerDownload, 6 * 60 * 60 * 1000);


document.querySelectorAll(".hero-avatar, .hero-right img").forEach(function (img) {
    var unlock = function () { img.classList.add("anim-done"); };
    img.addEventListener("animationend", unlock, { once: true });
    setTimeout(unlock, 2200);
});
