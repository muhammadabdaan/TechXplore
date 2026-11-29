const text = "Welcome to TechXplore";
let index = 0;

function typeWelcome() {
    if (index < text.length) {
        document.querySelector(".welcome-text").textContent +=
            text.charAt(index);

        index++;
        setTimeout(typeWelcome, 120);
    }
}

window.addEventListener("load", typeWelcome);