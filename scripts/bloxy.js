/* Victor Blanco
   11/11/2026
   Final Project - Bloxy Cola easter egg button for the Roblox Rewind site. */

const bloxy = document.getElementById("bloxy");
const sound = document.getElementById("bloxy-sound");
let drinking = false;

window.addEventListener("scroll", () => {
    bloxy.classList.toggle("show", window.scrollY > 200);
});

function finishDrink() {
    drinking = false;
    bloxy.classList.remove("drinking");
}

bloxy.addEventListener("click", () => {
    if (drinking) {
        return;
    }
    drinking = true;
    bloxy.classList.add("drinking");
    sound.currentTime = 0;
    sound.play().catch(finishDrink);
});

sound.addEventListener("ended", finishDrink);
