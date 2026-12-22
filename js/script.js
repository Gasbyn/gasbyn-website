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

// Nejnovější vydání přímo z GitHubu: tlačítko je aktuální hned po vydání nové verze.
async function fetchLatestRelease() {
    const response = await fetch("https://api.github.com/repos/Gasbyn/GasbynOptimizer/releases/latest", {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
    });
    if (!response.ok) {
        throw new Error("GitHub unavailable");
    }
    const release = await response.json();
    const assets = release.assets || [];
    const setup = assets.find(a => /setup.*\.exe$/i.test(a.name));
    if (!setup) {
        throw new Error("No installer");
    }
    const sums = assets.find(a => a.name === "SHA256SUMS.txt");
    return {
        version: release.tag_name,
        downloadUrl: setup.browser_download_url,
        size: setup.size,
        sumsUrl: sums ? sums.browser_download_url : null
    };
}

// Záloha, když GitHub API neodpoví (třeba při překročení limitu): data.json ze stejného webu.
async function fetchStoredRelease() {
    const response = await fetch("data.json?cache=" + Date.now(), {
        cache: "no-store"
    });
    if (!response.ok) {
        throw new Error("Data unavailable");
    }
    const data = await response.json();
    const opt = data.optimizer || {};
    if (!opt.downloadUrl) {
        throw new Error("No stored release");
    }
    return opt;
}

async function loadOptimizerDownload() {
    const downloadBtn = document.getElementById("optimizerDownload");
    if (!downloadBtn) {
        return;
    }

    let release = null;
    try {
        release = await fetchLatestRelease();
    } catch (error) {
        try {
            release = await fetchStoredRelease();
        } catch (fallbackError) {
            release = null;
        }
    }

    downloadBtn.href = release ? release.downloadUrl : OPTIMIZER_FALLBACK_URL;

    const version = document.getElementById("optimizerVersion");
    if (version && release && release.version) {
        const size = release.size ? " · " + Math.round(release.size / 1048576) + " MB" : "";
        version.textContent = "Verze " + release.version.replace(/^v/, "") + size;
    }

    const sums = document.getElementById("optimizerSums");
    if (sums && release && release.sumsUrl) {
        sums.href = release.sumsUrl;
    }
}



async function loadKickLive() {
    const followersEl = document.getElementById("kickFollowers");
    const liveBox = document.getElementById("kickLive");
    const frame = document.getElementById("kickLiveFrame");
    const titleEl = document.getElementById("kickLiveTitle");
    if (!followersEl && !liveBox) {
        return;
    }

    try {
        const response = await fetch("https://kick.com/api/v2/channels/gasbyn", {
            cache: "no-store",
            headers: { "Accept": "application/json" }
        });
        if (!response.ok) {
            throw new Error("Kick unavailable");
        }
        const channel = await response.json();

        if (followersEl && channel.followers_count != null) {
            window.kickFollowersFromApi = true;
            followersEl.textContent = formatRoundedCount(channel.followers_count);
        }

        const live = channel.livestream;
        const isLive = !!live && live.is_live !== false;
        if (!liveBox) {
            return;
        }
        if (isLive) {
            liveBox.hidden = false;
            liveBox.classList.add("is-on");
            if (titleEl) {
                titleEl.textContent = live.session_title || "Stream běží";
            }
            if (frame && !frame.getAttribute("src")) {
                frame.src = "https://player.kick.com/gasbyn";
            }
        } else {
            liveBox.hidden = true;
            liveBox.classList.remove("is-on");
            if (frame) {
                frame.removeAttribute("src");
            }
        }
    } catch (error) {
        // Kick API z prohlížeče nevyšlo, zůstane číslo z data.json.
    }
}

loadHomeData();
loadKickLive();
loadOptimizerDownload();
setInterval(loadHomeData, 6 * 60 * 60 * 1000);
setInterval(loadKickLive, 5 * 60 * 1000);
setInterval(loadOptimizerDownload, 6 * 60 * 60 * 1000);


document.querySelectorAll(".hero-avatar, .hero-right img").forEach(function (img) {
    var unlock = function () { img.classList.add("anim-done"); };
    img.addEventListener("animationend", unlock, { once: true });
    setTimeout(unlock, 2200);
});
