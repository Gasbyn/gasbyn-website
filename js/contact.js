/* Kontakt: zkopírování e-mailu */
document.addEventListener("click", async (event) => {
    // klik kamkoliv na kartu = klik na její hlavní tlačítko
    const card = event.target.closest(".contact-card-item");
    if (card && !event.target.closest("a, button")) {
        card.querySelector(".copy-product").click();
        return;
    }

    const button = event.target.closest("[data-email]");
    if (!button) return;
    const toast = document.getElementById("shopToast");
    try {
        await navigator.clipboard.writeText(button.dataset.email);
        toast.textContent = "E-mail zkopírován";
    } catch (error) {
        toast.textContent = "E-mail se nepodařilo zkopírovat";
    }
    toast.classList.add("show");
    clearTimeout(window.contactToastTimer);
    window.contactToastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
});
