import { getPlants } from "./plant-data.js";

const storageKey = "plants-at-home-garden";
const gardenForm = document.querySelector("#garden-form");
const plantSelect = document.querySelector("#plant-type");
const plantLoadStatus = document.querySelector("#plant-load-status");
const gardenStatus = document.querySelector("#garden-status");
const gardenItems = document.querySelector("#garden-items");

let garden = [];

function loadGarden() {
    try {
        const savedGarden = localStorage.getItem(storageKey);
        garden = savedGarden ? JSON.parse(savedGarden) : [];

        if (!Array.isArray(garden)) {
            garden = [];
        }
    } catch (error) {
        console.error("Could not read the saved garden:", error);
        garden = [];
    }
}

function saveGarden() {
    localStorage.setItem(storageKey, JSON.stringify(garden));
}

function populatePlantOptions(plants) {
    plants.forEach((plant) => {
        const option = document.createElement("option");
        option.value = plant.common_name;
        option.textContent = plant.common_name;
        plantSelect.append(option);
    });
}

function addDetail(card, label, value) {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${label}:`;
    paragraph.append(strong, document.createTextNode(` ${value}`));
    card.append(paragraph);
}

function displayGarden() {
    gardenItems.replaceChildren();

    if (garden.length === 0) {
        gardenStatus.textContent = "Your garden is empty. Add a plant to get started.";
        return;
    }

    gardenStatus.textContent = `${garden.length} plants saved in your garden.`;

    garden.forEach((plant) => {
        const card = document.createElement("article");
        const heading = document.createElement("h3");
        const removeButton = document.createElement("button");

        card.classList.add("garden-card");
        heading.textContent = plant.nickname || plant.common_name;
        card.append(heading);

        addDetail(card, "Plant type", plant.common_name);
        addDetail(card, "Last watered", plant.last_watered);
        addDetail(card, "Watering interval", `${plant.watering_days} days`);

        if (plant.notes) {
            addDetail(card, "Notes", plant.notes);
        }

        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.dataset.removeId = plant.id;
        removeButton.setAttribute(
            "aria-label",
            `Remove ${plant.nickname || plant.common_name} from your garden`
        );

        card.append(removeButton);
        gardenItems.append(card);
    });
}

gardenForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(gardenForm);

    const newPlant = {
        id: Date.now(),
        common_name: formData.get("common_name"),
        nickname: formData.get("nickname").trim(),
        last_watered: formData.get("last_watered"),
        watering_days: Number(formData.get("watering_days")),
        notes: formData.get("notes").trim()
    };

    garden.push(newPlant);
    saveGarden();
    displayGarden();
    gardenStatus.textContent = `${newPlant.nickname} was added to your garden.`;
    gardenForm.reset();
});

gardenItems.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-id]");

    if (!removeButton) {
        return;
    }

    const plantId = Number(removeButton.dataset.removeId);
    garden = garden.filter((plant) => plant.id !== plantId);

    saveGarden();
    displayGarden();
});

async function initializeGarden() {
    loadGarden();
    displayGarden();

    try {
        const plants = await getPlants();
        populatePlantOptions(plants);
    } catch (error) {
        console.error("Unable to load plant choices:", error);
        plantLoadStatus.textContent =
            "Plant choices could not load. Please refresh and try again.";
    }
}

initializeGarden();