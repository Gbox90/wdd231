
const menuButton = document.querySelector("#ham-button");
const navigation = document.querySelector("#nav-bar");

menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("open", !isExpanded);
});