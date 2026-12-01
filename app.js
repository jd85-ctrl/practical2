const pokemon = [
    {
        name: "Pikachu",
        type: "electric",
        rarity: 1,
        price: 7

    },
    {
        name: "Infernape",
        type: "fire",
        rarity: 3,
        price: 25
    },
    {
        name: "Greninja",
        type: "water",
        rarity: 4,
        price: 18
    },
    {
        name: "Lucario",
        type: "steel",
        rarity: 4,
        price: 18,
    },
    {
        name: "Charizard",
        type: "fire",
        rarity: 5,
        price: 45,
    },
    {
        name: "Blastoise",
        type: "water",
        rarity: 4,
        price: 18,

    },

];

const cardContainer = document.getElementById("cardContainer");
const cardTotal = document.getElementById("cardTotal");

const typeSelector = document.getElementById("typeSelector");

const randomPack = document.getElementById("randomPack");
const clearBinder = document.getElementById("clearBinder");

const binderContainer = document.getElementById("binderContainer");
const binderTotal = document.getElementById("binderTotal");

let binder =[];

function displayCards(cards) {
    cardContainer.innerHTML = "";

    let total = 0;

    cards.forEach((pokemon) => {
        total += pokemon.price;
        let stars = "★".repeat(pokemon.rarity);

        cardContainer.innerHTML +=
            "<div class='pokemon-card " + pokemon.type + "'>" +

            "<h3>" + pokemon.name + "</h3>" +

            "<span class='type'>" + pokemon.type + "</span>" +

            "<p class='rarity'>" + stars + "</p>" +

            "<p class='price'>$" + pokemon.price + "</p>" +

            "</div>";


    });
    cardTotal.textContent =
        "Showing " + cards.length + " cards worth $" + total + " total.";

}

function displayBinder() {
    binderContainer.innerHTML = "";
    binderTotal.textContent = "";

    let total = 0;


    binder.forEach((pokemon) => {
        total += pokemon.price;
        let stars = "★".repeat(pokemon.rarity);
        binderContainer.innerHTML +=
            "<div class='pokemon-card " + pokemon.type + "'>" +

            "<h3>" + pokemon.name + "</h3>" +

            "<span class='type'>" + pokemon.type + "</span>" +

            "<p class='rarity'>" + stars + "</p>" +

            "<p class='price'>$" + pokemon.price + "</p>" +

            "</div>";

    });

    if (binder.length > 0) {
        binderTotal.textContent =
            "Showing " + binder.length + " cards worth $" + total + " total.";


    }


}


typeSelector.addEventListener("change", function() {
    let selectedType = typeSelector.value;
    if (selectedType === "all") {
        displayCards(pokemon);
    } else {
        let filteredCards = pokemon.filter((pokemon) => {
            return pokemon.type === selectedType;
        });
        displayCards(filteredCards);
    }
});

randomPack.addEventListener("click", function() {
    let randomIndex = Math.floor(Math.random() * pokemon.length);

    let randomPokemon = pokemon[randomIndex];

    binder.push(randomPokemon);

    displayBinder();
});

clearBinder.addEventListener("click", function() {
    binder = [];

    displayBinder();
});


displayCards(pokemon);
displayBinder();

