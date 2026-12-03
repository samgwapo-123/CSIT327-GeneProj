/* Scan page: block a second submit while OCR reads the upload. */
(function () {
    "use strict";

    var form = document.querySelector(".intake-panel");
    if (!form) {
        return;
    }

    var button = form.querySelector('button[type="submit"]');
    var fileInput = form.querySelector('input[type="file"]');
    var submitting = false;

    function resetButton() {
        submitting = false;

        if (!button) {
            return;
        }

        button.disabled = false;
        button.textContent = "Check medicine";
        form.removeAttribute("aria-busy");
    }

    form.addEventListener("submit", function (event) {
        if (submitting) {
            event.preventDefault();
            return;
        }

        submitting = true;

        if (!button) {
            return;
        }

        var hasImage = fileInput && fileInput.files && fileInput.files.length > 0;
        button.disabled = true;
        button.textContent = hasImage ? "Reading image..." : "Checking medicine...";
        form.setAttribute("aria-busy", "true");
    });

    // If the browser restores the page from the back/forward cache, the
    // disabled button would otherwise stay disabled.
    window.addEventListener("pageshow", resetButton);
}());
