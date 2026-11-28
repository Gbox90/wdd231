

const navbutton = document.querySelector('#ham-menu');
const navlinks = document.querySelector('#nav-bar');

navbutton.addEventListener('click', () => {
    const isOpen = navlinks.classList.toggle('show');
    navbutton.setAttribute('aria-expanded', isOpen);
});


document.querySelector('#currentyear').textContent =
    new Date().getFullYear();

document.querySelector('#lastModified').textContent =
    `Last Modified: ${document.lastModified}`;

document.querySelector("#timestamp").value = new Date().toISOString();
