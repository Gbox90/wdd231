export async function getPlants() {
    const response = await fetch("data/plants.json");

    if (!response.ok) {
        throw new Error(`Plant data request failed: ${response.status}`);
    }

    return response.json();
}