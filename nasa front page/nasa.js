const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const header = document.querySelector(".header");

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const doSearch = document.getElementById("doSearch");

// MOBILE MENU
if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
        menuBtn.textContent = nav.classList.contains("active") ? "✕" : "☰";
        menuBtn.setAttribute(
            "aria-label",
            nav.classList.contains("active") ? "Close menu" : "Open menu"
        );
    });
}

// CLOSE MENU ON LINK CLICK
if (nav && menuBtn) {
    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Open menu");
        });
    });
}

// HEADER SCROLL EFFECT
if (header) {
    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 50);
    });
}

// SEARCH PANEL
if (searchBtn && searchPanel && searchInput) {
    searchBtn.addEventListener("click", () => {
        searchPanel.classList.toggle("active");

        if (searchPanel.classList.contains("active")) {
            searchInput.focus();
        }
    });
}

// SEARCH FUNCTION
function performSearch() {
    if (!searchInput) {
        return;
    }

    const query = searchInput.value.trim();

    if (!query) {
        searchInput.focus();
        return;
    }

    window.open(
        "https://www.google.com/search?q=" +
        encodeURIComponent(query + " space science"),
        "_blank",
        "noopener,noreferrer"
    );
}

if (doSearch) {
    doSearch.addEventListener("click", performSearch);
}

if (searchInput) {
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            performSearch();
        }
    });
}

// SCROLL REVEAL
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll(
        ".section-top, .story, .news-feature, .news-item, " +
        ".mission-content, .mission-image, .media-card, " +
        ".universe-card, .image-day-content, .image-day-photo, " +
        ".gallery-grid img"
    ).forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

// IMAGE GALLERY LIGHTBOX
document.querySelectorAll(".gallery-grid img").forEach(img => {
    img.addEventListener("click", () => {
        const lightbox = document.createElement("div");
        lightbox.className = "lightbox";

        const image = document.createElement("img");
        image.src = img.src;
        image.alt = img.alt;

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.textContent = "✕";
        closeBtn.setAttribute("aria-label", "Close image");

        lightbox.appendChild(image);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);

        function closeLightbox() {
            lightbox.remove();
            document.removeEventListener("keydown", escapeKey);
        }

        function escapeKey(event) {
            if (event.key === "Escape") {
                closeLightbox();
            }
        }

        closeBtn.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", escapeKey);
    });
});

// ESC KEY CLOSES SEARCH AND MENU
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (searchPanel) {
            searchPanel.classList.remove("active");
        }
        if (nav) {
            nav.classList.remove("active");
        }
        if (menuBtn) {
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Open menu");
        }
    }
});
