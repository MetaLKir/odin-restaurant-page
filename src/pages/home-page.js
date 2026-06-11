import "/src/page-styles/home.css";
import mouseImg from "/src/images/mouse.svg";

class WorkDay {
    day;
    start;
    end;

    constructor(day, start, end) {
        this.day = day;
        this.start = start;
        this.end = end;
    }

    toString() {
        return `${this.day}: ${this.start} - ${this.end}`;
    }
};

const schedule = [
    new WorkDay("Monday", 8, 21),
    new WorkDay("Tuesday", 8, 21),
    new WorkDay("Wednesday", 8, 21),
    new WorkDay("Thursday", 8, 21),
    new WorkDay("Friday", 8, 18),
    new WorkDay("Saturday", 8, 18),
    new WorkDay("Sunday", 8, 16),
];

function loadHomePage(contentElement) {
    const homePageElements = [
        createHeader(),
        createDescription(),
        createSchedule(),
        createContacts(),
    ]
    homePageElements.forEach(element => contentElement.appendChild(element));
}

function createHeader() {
    const header = document.createElement("h1");
    header.textContent = "The Great Awawa";
    return header;
}

function createSchedule() {
    const schedule = document.createElement("div");
    schedule.classList.add("schedule-wrapper");
    const img = createImage();
    const workHours = createWorkHours();
    schedule.appendChild(img);
    schedule.appendChild(workHours);
    return schedule;
}

function createImage() {
    const img = document.createElement("img");
    img.src = mouseImg;
    img.id = "mouse";
    return img;
}

function createDescription() {
    const description = document.createElement("p");
    description.id = "home-description";
    description.textContent = "The best dishes from traditional mice kitchen. Dive into the magnificent atmosphere of a cozy mouse tawern and enjoy all kinds of grains, cheese, crumbs and honey!";
    return description;
}

function createWorkHours() {
    const container = document.createElement("div");
    container.id = "schedule";
    container.classList.add("centered");
    const header = document.createElement("h2");
    header.textContent = "Hours";
    const list = document.createElement("ul");
    schedule.map(workDay => {
        const listItem = document.createElement("li");
        listItem.textContent = workDay.toString();
        list.appendChild(listItem);
    })

    container.appendChild(header);
    container.appendChild(list);
    return container;
}

function createContacts() {
    const contacts = document.createElement("address");
    contacts.textContent = "Mousville, Awawa alley 7";
    return contacts;
}

export {loadHomePage};