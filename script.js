// FEATURE 1: Dark and light theme toggle

const themeButton = document.createElement("button");
themeButton.textContent = "Change Theme";
themeButton.type = "button";
themeButton.style.padding = "10px";
themeButton.style.margin = "10px";

document.body.prepend(themeButton);

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
}

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    const theme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";

    localStorage.setItem("theme", theme);
});

// FEATURE 2: Contact form validation

const forms = document.querySelectorAll("form");

forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
        if (!form.checkValidity()) {
            event.preventDefault();
            form.reportValidity();
        }
        
    });
});