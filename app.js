const wrapper = document.getElementById("wrapper");
const info = document.getElementById("info");
const liveCount = document.createElement("div");
info.append(liveCount);
const search = document.getElementById("search")
const sortSelect = document.getElementById("sortSelect");
let favCount = 0;
let data = [];

async function getTrucks (){
    const response = await fetch("https://joker-jonesy.github.io/n220-practical-2/trucks.json");
    data = await response.json();
    
    return data;
}

async function createTruck(type){
const card = document.createElement("div");
card.style.border = "2px solid black";
card.style.borderRadius = "10px";
card.style.padding = "0px";
card.style.margin = "10px";
card.style.width = "15%";
card.style.height = "150px";
wrapper.appendChild(card);
wrapper.style.display = "flex";
wrapper.style.justifyContent = "center";
wrapper.style.alignItems = "center";
wrapper.style.flexWrap = "wrap";
const emoji = document.createElement("h2");
emoji.innerHTML = type.emoji;
card.appendChild(emoji);

const header = document.createElement("h4");
header.innerHTML = type.name;
card.appendChild(header);

const cuisine = document.createElement("p");
cuisine.innerHTML = type.cuisine + " &#183; ";
cuisine.style.display = "inline"
card.appendChild(cuisine);

const price = document.createElement("p");
price.innerHTML = "$".repeat(type.price);
price.style.display = "inline"
card.appendChild(price);

const rating = document.createElement("p");
rating.innerHTML = "&#11088; " + type.rating;
card.appendChild(rating)

const button = document.createElement("button");
button.innerHTML = "☆ Favorite";
card.appendChild(button)

button.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        if (button.innerHTML === "☆ Favorite") {
            button.innerHTML = "★ Favorited";
            favCount++;
            document.getElementById("favCount").innerHTML = "Favorites: " + favCount;

        }
        else {
            button.innerHTML = "☆ Favorite";
            favCount--;
            document.getElementById("favCount").innerHTML = "Favorites: " + favCount;
        }
    }
})

}

async function renderTruckCards(){
    wrapper.innerHTML="";
    const trucks = await getTrucks();

    trucks.forEach(truck => {
        createTruck(truck);
    })

    liveCount.innerHTML = "Showing " + trucks.length + " of " + trucks.length + " trucks";
    
}

function convertString (str) {
    return str.toLowerCase().replaceAll(" ", "");
}

document.getElementById("search").addEventListener("input", () => {
    const searchValue = convertString(search.value);
    let results = data.filter(truck => {
        return convertString(truck.name).includes(searchValue);
    })

    wrapper.innerHTML = "";
    
    liveCount.innerHTML = "Showing " + results.length + " of " + data.length + " trucks";

    if (results.length === 0) {
      wrapper.innerHTML = "No results found.";
      return;
    }


    results.forEach(truck => {
        createTruck(truck)
    }
)
})

function sort() {
    const sortedType = sortSelect.value
    
    if (sortedType === "rating") {
        data.sort((a,b) => b.rating - a.rating);
    }
    else if (sortedType === "name") {
        data.sort((a,b) => a.name.localeCompare(b.name));
    }
    
    wrapper.innerHTML ="";

    data.forEach(truck => {
        createTruck(truck);
    })
}

sortSelect.addEventListener("change", () => {
    sort();
})

renderTruckCards();