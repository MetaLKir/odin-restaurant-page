import "/src/page-styles/about.css";

class Employee {
    #role;
    #name;
    #info;

    constructor(role, name, info) {
        this.#role = role;
        this.#name = name;
        this.#info = info;
    }

    get title() {
        return `${this.#role}: ${this.#name}`;
    }

    get info() {
        return this.#info;
    }
}

const employees = [
    new Employee("Chef", "Mousu-Wifu", "Don't let her size fool you; she rules the kitchen with an iron whisk and an unmatched palate. Precise, maternal, and fiercely organized, she can whip up a feast that satisfies an ogre's appetite while keeping the workspace spotlessly clean. She has a zero-tolerance policy for muddy boots in her kitchen, and rumor has it she once chased a rowdy orc out the door with nothing but a rolling pin and a stern lecture."),
    new Employee("Owner", "Lord-Bear", "A gentle giant with a booming laugh, he is the warm, steady heart of the tavern. While his wife commands the kitchen, he manages the floor, lifting massive ale kegs with one arm and greeting regulars by name. He's an expert listener who prefers diffusing bar fights with a heavy hand on a shoulder and a free round of drinks rather than flying into a rage, though he's fiercely protective of his tiny wife and their chaotic staff."),
    new Employee("Waiter", "Seva the Crazy Cat", "A whirlwind of twitching whiskers, mismatched socks, and chaotic energy, this feline waiter turns serving drinks into an extreme sport. He darts between tables with impossible speed, occasionally balancing a tray of hot stews on his head while singing sea shanties. He's easily distracted by shiny coins or a fluttering moth, which occasionally leads to spilled drinks, but his unpredictable charm and relentless enthusiasm make him an absolute favorite among the patrons."),
]

function loadAboutPage(contentElement) {
    const header = document.createElement("h1");
    header.textContent = "About us";
    contentElement.appendChild(header);

    const employeeCards = employees.map(employee => buildEmployeeCard(employee));
    employeeCards.forEach(card => contentElement.appendChild(card));
}

function buildEmployeeCard(employee) {
    const card = document.createElement("div");
    card.classList.add("employee");
    const title = document.createElement("h3");
    title.classList.add("title");
    title.textContent = employee.title;
    const info = document.createElement("p");
    info.classList.add("info");
    info.textContent = employee.info;

    card.appendChild(title);
    card.appendChild(info);
    return card;
}

export {loadAboutPage};