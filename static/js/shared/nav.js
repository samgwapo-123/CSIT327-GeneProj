// Mobile navigation disclosure. The navigation stays in the page for
// no-JS users; only the toggle and the collapsed panel need JavaScript.
(function () {
    "use strict";

    var toggle = document.getElementById("navToggle");
    if (!toggle) {
        return;
    }

    var header = toggle.closest(".genrx-top");
    var nav = document.getElementById("mainNav");
    if (!header || !nav) {
        return;
    }

    function setOpen(open) {
        header.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
        setOpen(!header.classList.contains("nav-open"));
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && header.classList.contains("nav-open")) {
            setOpen(false);
            toggle.focus();
        }
    });

    // Returning to a desktop width should not leave the panel in a
    // half-open state when the viewport shrinks again.
    var desktop = window.matchMedia("(min-width: 641px)");
    function handleViewportChange(event) {
        if (event.matches) {
            setOpen(false);
        }
    }

    if (desktop.addEventListener) {
        desktop.addEventListener("change", handleViewportChange);
    } else {
        desktop.addListener(handleViewportChange);
    }
})();
