/* Settings: apply dark mode immediately and save each switch as it changes.
   The Save changes button stays as a no-JavaScript fallback. */
(function () {
    "use strict";

    var form = document.querySelector(".settings-sheet");
    if (!form) {
        return;
    }

    var toggle = document.getElementById("darkMode");
    var status = document.getElementById("themeStatus");
    var saveStatus = document.getElementById("saveStatus");

    function applyTheme(isDark) {
        document.documentElement.classList.toggle("dark-mode", isDark);
        document.body.classList.toggle("dark-mode", isDark);

        if (status) {
            status.textContent = isDark ? "Saved theme: dark." : "Saved theme: light.";
        }
    }

    function setSaveStatus(message, isError) {
        if (!saveStatus) {
            return;
        }

        saveStatus.textContent = message;
        saveStatus.hidden = !message;
        saveStatus.classList.toggle("is-error", Boolean(isError));
    }

    function saveSettings() {
        fetch(window.location.href, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "X-Requested-With": "XMLHttpRequest"
            }
        }).then(function (response) {
            if (!response.ok) {
                throw new Error("Settings save failed");
            }

            setSaveStatus("Saved.", false);
        }).catch(function () {
            // Keep the on-screen change, but tell the user the save did not land.
            setSaveStatus("Could not save. Use Save changes below.", true);
        });
    }

    if (toggle) {
        toggle.addEventListener("change", function () {
            applyTheme(toggle.checked);
            saveSettings();
        });
    }

    // Every other switch in the form saves the same way.
    form.querySelectorAll('input[type="checkbox"]').forEach(function (input) {
        if (input === toggle) {
            return;
        }
        input.addEventListener("change", saveSettings);
    });
}());
