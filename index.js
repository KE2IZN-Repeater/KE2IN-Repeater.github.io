const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll("[data-page]");
const navigation = document.getElementById("mainNav");
const menuButton = document.getElementById("menuButton");

function showPage(pageName, updateURL = true) {
	const target = document.getElementById(pageName);
    if (!target) {pageName = "home";}
    pages.forEach(page => {page.classList.toggle("active", page.id === pageName);});
    document.querySelectorAll(".nav-button").forEach(button => {
        const active = button.dataset.page === pageName;
        button.classList.toggle("active", active);
        button.setAttribute("aria-current", active ? "page" : "false");
    });
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    if (updateURL) {history.replaceState(null, "", "#" + pageName);}
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
navButtons.forEach(button => {button.addEventListener("click", () => {showPage(button.dataset.page);});});
function showPage(pageName, updateURL = true) {
    const target = document.getElementById(pageName);
    if (!target) {pageName = "home";}
    pages.forEach(page => {page.classList.toggle("active", page.id === pageName);});
    document.querySelectorAll(".nav-button").forEach(button => {
        const active = button.dataset.page === pageName;
        button.classList.toggle("active", active);
        button.setAttribute("aria-current", active ? "page" : "false");
    });
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    
    if (updateURL) {history.replaceState(null, "", "#" + pageName);}
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
navButtons.forEach(button => {button.addEventListener("click", () => {showPage(button.dataset.page);});

            });
            function loadPageFromHash() {
                const requestedPage = location.hash.replace("#", "");
                const allowedPages = [
                    "home",
                    "maintenance",
                    "info",
                    "frequency"
                ];
                if (allowedPages.includes(requestedPage)) {
                    showPage(requestedPage, false);
                } else {
                    showPage("home", false);
                }

            }
            window.addEventListener("hashchange", loadPageFromHash);
            menuButton.addEventListener("click", () => {
                const isOpen = navigation.classList.toggle("open");
                menuButton.setAttribute("aria-expanded", String(isOpen));
            });
            document.querySelectorAll(".faq-question").forEach(button => {
                button.addEventListener("click", () => {
                    const item = button.closest(".faq-item");
                    item.classList.toggle("open");
                });
            });
            document.getElementById("year").textContent = new Date().getFullYear();
            loadPageFromHash();
