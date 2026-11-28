

const navbutton = document.querySelector('#ham-menu');
const navlinks = document.querySelector('#nav-bar');

navbutton.addEventListener('click', () => {
    const isOpen = navlinks.classList.toggle('show');
    navbutton.setAttribute('aria-expanded', isOpen);
});


// Open membership dialogs
document.querySelector("#np-benefits").addEventListener("click", () => {
    document.querySelector("#np-dialog").showModal();
});

document.querySelector("#bronze-benefits").addEventListener("click", () => {
    document.querySelector("#bronze-dialog").showModal();
});

document.querySelector("#silver-benefits").addEventListener("click", () => {
    document.querySelector("#silver-dialog").showModal();
});

document.querySelector("#gold-benefits").addEventListener("click", () => {
    document.querySelector("#gold-dialog").showModal();
});

// Close membership dialogs
document.querySelectorAll(".close-dialog").forEach(button => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});


document.querySelector('#currentyear').textContent =
    new Date().getFullYear();

document.querySelector('#lastModified').textContent =
    `Last Modified: ${document.lastModified}`;

document.querySelector("#timestamp").value = new Date().toISOString();
