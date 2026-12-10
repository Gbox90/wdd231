import { getPlants } from "./plant-data.js";

const plantCards = document.querySelector("#plant-cards");
const plantStatus = document.querySelector("#plant-status");
const plantSearch = document.querySelector("#plant-search-input");
const plantDialog = document.querySelector("#plant-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDetails = document.querySelector("#dialog-details");
const closeDialogButton = document.querySelector("#close-dialog");

let allPlants = [];
let visiblePlants = [];

function showPlantDetails(plant) {
    dialogTitle.textContent = plant.common_name;
    dialogDetails.replaceChildren();

    const details = [
        ["Watering needs", plant.watering],
        ["Care tip", plant.care_tip],
        ["Another care tip", plant.care_tip_2],
        ["Pet safety", plant.pet_safety]
    ];

    details.forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;
        paragraph.append(strong, document.createTextNode(value));
        dialogDetails.append(paragraph);
    });

    plantDialog.showModal();
}

function buildPlantImage(plant) {
    if (!plant.image) {
        return "";
    }

    return `<img class="plant-image"
        src="${plant.image}"
        alt="${plant.common_name}"
        loading="lazy"
        width="320"
        height="240">`;
}

function renderPlants(plants) {
    visiblePlants = plants;

    if (plants.length === 0) {
        plantCards.replaceChildren();
        plantStatus.textContent = "No plants match your search. Try another term.";
        return;
    }

    plantCards.innerHTML = plants.map((plant, index) => `
        <article class="plant-card">
            ${buildPlantImage(plant)}
            <h2>${plant.common_name}</h2>
            <p><strong>Watering needs:</strong> ${plant.watering}</p>
            <p><strong>Care tip:</strong> ${plant.care_tip}</p>
            <p><strong>Another tip:</strong> ${plant.care_tip_2}</p>
            <p><strong>Pet safety:</strong> ${plant.pet_safety}</p>
            <button class="details-button" type="button"
                data-plant-index="${index}"
                aria-label="View care details for ${plant.common_name}">
                View care details
            </button>
        </article>
    `).join("");

    plantStatus.textContent = `Showing ${plants.length} of ${allPlants.length} plants.`;
}

plantSearch.addEventListener("input", () => {
    const searchTerm = plantSearch.value.trim().toLowerCase();

    const matchingPlants = allPlants.filter((plant) => {
        const searchableText = [
            plant.common_name,
            plant.watering,
            plant.care_tip,
            plant.care_tip_2,
            plant.pet_safety
        ];

        return searchableText.some((value) =>
            value.toLowerCase().includes(searchTerm)
        );
    });


    renderPlants(matchingPlants);
});

plantCards.addEventListener("click", (event) => {
    const button = event.target.closest(".details-button");

    if (button) {
        const plantIndex = Number(button.dataset.plantIndex);
        showPlantDetails(visiblePlants[plantIndex]);
    }
});

closeDialogButton.addEventListener("click", () => {
    plantDialog.close();
});

plantDialog.addEventListener("click", (event) => {
    if (event.target === plantDialog) {
        plantDialog.close();
    }
});

async function initializePlantGuide() {
    try {
        allPlants = await getPlants();
        renderPlants(allPlants);
    } catch (error) {
        console.error("Unable to load plant data:", error);
        plantStatus.textContent =
            "The plant guide could not load. Please try again later.";
    }
}

initializePlantGuide();