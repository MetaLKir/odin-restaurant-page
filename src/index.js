import { loadHomePage } from "./home-page.js";


//===== DOM elements =====//
const contentHolder = document.querySelector("#content");
const buttons = {
    home: document.querySelector("#home"),
    menu: document.querySelector("#menu"),
    about: document.querySelector("#about"),
}

//===== Event listeners =====//
for(const button in buttons) {
    buttons[button].addEventListener("click", clearContentHolder);
}
buttons.home.addEventListener("click", () => loadHomePage(contentHolder));

//===== funcitons =====//
function clearContentHolder() {
    const content = Array.from(contentHolder.childNodes);
    content.forEach(node => node.remove());
}

//===== SCRIPT =====//
loadHomePage(contentHolder);