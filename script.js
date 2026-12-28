const API_URL = "https://6b1940ea024dcaf4a4c203ca.mockapi.io/planet-explorer"

const form = document.getElementById("form");
const allElements = document.getElementById("allElements");

let editId = null;

async function getPlanets(){
    const res = await fetch(API_URL);
    const data = await res.json();

    allElements.innerHTML = "";

    for (let item of data) {
        allElements.innerHTML += `
            <div class="card">
                <h2>${item.name}</h2>
                <img src="${item.image}">
                <p>Type: ${item.type}</p>
                <p>Distance: ${item.distance}</p>
                <p>Temperature: ${item.temperature}</p>
                <p>Diameter: ${item.diameter} km</p>
                <button onclick="editPlanet('${item.id}')">Edit</button>
                <button onclick="deletePlanet('${item.id}')">Delete</button>
            </div>
        `;
    }
}
form.addEventListener("submit", async function(e){
    e.preventDefault();

    const newPlanet = {
        name: document.getElementById("name").value,
        image: document.getElementById("image").value,
        type: document.getElementById("type").value,
        distance: document.getElementById("distance").value,
        temperature: document.getElementById("temperature").value,
        diameter: document.getElementById("diameter").value,
    };

    if (editId === null){
        await fetch(API_URL,{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPlanet)
        });
    } else{
        await fetch(API_URL + "/" + editId,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPlanet)
        });

        editId = null;
    }

    form.reset();
    getPlanets();
});
async function deletePlanet(id) {
    await fetch(API_URL + "/" + id, {
        method: "DELETE"
    });

    getPlanets();
}

async function editPlanet(id) {
    const res = await fetch(API_URL + "/" + id);
    const data = await res.json();

    document.getElementById("name").value = data.name;
    document.getElementById("image").value = data.image;
    document.getElementById("type").value = data.type;
    document.getElementById("distance").value = data.distance;
    document.getElementById("temperature").value = data.temperature;
    document.getElementById("diameter").value = data.diameter;
    editId = id;
}

getPlanets();