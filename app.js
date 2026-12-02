document.getElementById("ckeys-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/Companion-Keys", "_blank");
});
document.getElementById("chro-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/Chronicles", "_blank");
});
document.getElementById("chro-si").addEventListener("click", () => {
    window.open("https://chronicles.dino.icu", "_blank");
});
document.getElementById("tninja-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/Tachi-Ninja", "_blank");
});
document.getElementById("apexffb-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/ApexDrive-FFB-Wheel", "_blank");
});
document.getElementById("ethere-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/Easy-There", "_blank");
});
document.getElementById("ethere-si").addEventListener("click", () => {
    window.open("https://easythere.dino.icu", "_blank");
});
document.getElementById("dpet-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/DeskPet", "_blank");
});
document.getElementById("ksymph-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/Keyboard-Symphony", "_blank");
});
document.getElementById("kos-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/Krypton-OS", "_blank");
});
document.getElementById("kos-de").addEventListener("click", () => {
    window.open("https://krypton-os.web.app", "_blank");
});
document.getElementById("fpet-gh").addEventListener("click", () => {
    window.open("https://github.com/CreatorPoints/FigPET", "_blank");
});
document.querySelectorAll(".unavailable").forEach(button => {
    button.disabled = true;
});

const cpSpan = document.querySelector(".cp");
const words = ["CreatorPoints", "Shrestangsu Dutta", "a Hacker", "a Game Developer", "a Tech Enthusiast", "The Mastermind"];
let wordIndex = 0;
let charIndex = words[0].length;
let isDeleting = true;

function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        charIndex--;
        cpSpan.textContent = currentWord.substring(0, charIndex);
    } else {
        charIndex++;
        cpSpan.textContent = currentWord.substring(0, charIndex);
    }
    let typeSpeed = isDeleting ? 60 : 110;
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400;
    }
    setTimeout(typeEffect, typeSpeed);
}

setTimeout(typeEffect, 1500);