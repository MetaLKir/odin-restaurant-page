import { loadHomePage } from "./home-page.js";


const contentHolder = document.querySelector("#content");


function clearContentHolder() {
    const content = Array.from(contentHolder.childNodes);
    content.forEach(node => node.remove());
}

loadHomePage(contentHolder);