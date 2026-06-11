import "/src/page-styles/menu.css";

class Dish {
    #name;
    #description;
    #price;

    constructor(name, price, description) {
        this.#name = name;
        this.#price = price;
        this.#description = description;
    }

    get name() {
        return this.#name;
    }

    get description() {
        return this.#description;
    }

    get price() {
        return this.#price;
    }
}

const dishes = [
    new Dish("Chef's Golden Crumb Claws", 3, "A favorite specialty of the Mouse Wife. These are crispy, golden-fried cheese croquettes seasoned with wild herbs. They are perfectly bite-sized, deceptively filling, and served with a side of sweet berry compote."),
    new Dish("Whiskers' Triple-Tossed Greens", 4, "A fresh salad of forest greens, toasted nuts, and shaved roots. It is tossed so vigorously by your chaotic waiter that the ingredients are practically bruised, but the tangy honey-mustard dressing makes up for the presentation."),
    new Dish("The Hibernation Stew", 10, "A massive, slow-simmered bowl of tender root vegetables and rich, savory meat, served inside a hollowed-out loaf of crusty black bread. It is dense, incredibly filling, and personally approved by the Bear Owner for guaranteed winter warmth."),
    new Dish("Iron-Whisk Roast Poultry", 15, "A perfectly roasted game hen glazed in a sticky, savory honey-garlic sauce. The meat falls off the bone, cooked to the exact second according to the Chef's uncompromising kitchen timers."),
    new Dish("Bruin's Honeyed Ale", 5, "Brewed in the cellar by the owner himself. This smooth, dark ale carries a heavy undertone of local wildflower honey. It goes down easy and is guaranteed to put a smile on even the grumpiest adventurer's face."),
    new Dish("The Zoomies Espresso Elixir", 6, "A chaotic concoction brewed from dark, roasted mountain beans and spiked with a secret blend of spices. It is served in a tiny clay cup, smells faintly of cinnamon, and gives you enough energy to match the waiter's frantic pace for an hour."),

]

function loadMenuPage(contentElement) {
    const menuContainer = createMenuContainer();
    const header = createHeader();
    contentElement.appendChild(header);

    const cards = dishes.map(dish => buildDishCard(dish));
    cards.forEach(card => menuContainer.appendChild(card));

    contentElement.appendChild(menuContainer);
}

function createHeader() {
    const header = document.createElement("h1");
    header.textContent = "Menu";
    return header;
}

function createMenuContainer() {
    const menuContainer = document.createElement("div");
    menuContainer.id = "menu-list";
    return menuContainer;
}

function buildDishCard(dish) {
    const card = document.createElement("article");
    card.classList.add("dish");

    const name = document.createElement("h3");
    name.classList.add("name");
    name.textContent = dish.name;

    const description = document.createElement("p");
    description.classList.add("description");
    description.textContent = dish.description;

    const price = document.createElement("p");
    price.classList.add("price");
    price.textContent = `${dish.price} coins`;

    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(price);

    return card;
}

export {loadMenuPage};