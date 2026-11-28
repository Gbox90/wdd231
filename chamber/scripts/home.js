console.log("HOME JS IS WORKING!");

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


/* Business Spotlights */

const memberURL = 'data/members.json';

const spotlightContainer = document.querySelector('#spotlight-container');

async function getSpotlightData() {
    try {
        const response = await fetch(memberURL);

        if (!response.ok) {
            throw new Error('Could not retrieve member data');
        }

        const data = await response.json();

        // Keep only Silver and Gold members
        const qualifiedMembers = data.members.filter((member) =>
            member.level === "2" || member.level === "3"
        );

        // Randomly select either 2 or 3 businesses
        const numberOfMembers = Math.floor(Math.random() * 2) + 2;

        // Create a copy so the original JSON array stays unchanged
        const shuffledMembers = [...qualifiedMembers];

        // Randomly rearrange the members
        for (let i = shuffledMembers.length - 1; i > 0; i--) {
            const randomIndex = Math.floor(Math.random() * (i + 1));

            [shuffledMembers[i], shuffledMembers[randomIndex]] =
                [shuffledMembers[randomIndex], shuffledMembers[i]];
        }

        // Select the number of members needed
        const selectedMembers = shuffledMembers.slice(0, numberOfMembers);

        displaySpotlights(selectedMembers);

    } catch (error) {
        console.error('Error loading business spotlights:', error);
        spotlightContainer.textContent =
            'Business spotlights are currently unavailable.';
    }
}

// Create the spotlight cards
function displaySpotlights(members) {

    members.forEach((member) => {

        const card = document.createElement('section');
        const businessName = document.createElement('h3');
        const img = document.createElement('img');
        const address = document.createElement('p');
        const phone = document.createElement('p');
        const website = document.createElement('a');
        const memberLevel = document.createElement('p');

        // Business name
        businessName.textContent = member.name;

        // Business logo
        img.setAttribute('src', member.img);
        img.setAttribute('alt', `${member.name} logo`);
        img.setAttribute('loading', 'lazy');
        img.setAttribute('width', '200');
        img.setAttribute('height', '150');

        // Business information
        address.textContent = `Address: ${member.address}`;
        phone.textContent = `Phone: ${member.phone}`;

        // Website link
        website.textContent = 'Visit Website';
        website.setAttribute('href', member.website);
        website.setAttribute('target', '_blank');
        website.setAttribute('rel', 'noopener noreferrer');

        // Membership level
        const levelName = member.level === "3" ? "Gold" : "Silver";
        memberLevel.textContent = `Membership: ${levelName}`;

        // Add everything to the card
        card.appendChild(businessName);
        card.appendChild(img);
        card.appendChild(address);
        card.appendChild(phone);
        card.appendChild(website);
        card.appendChild(memberLevel);

        // Add card to the page
        spotlightContainer.appendChild(card);
    });
}

// Run the function
getSpotlightData() ;


/* WEATHER SECTION */

const weatherURL =
    `https://api.openweathermap.org/data/2.5/weather?q=Kissimmee,US&units=imperial&appid=${API_KEY}`;

const forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?q=Kissimmee,US&units=imperial&appid=${API_KEY}`;

async function getWeather() {

    try {

        // Get current weather
        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error('Unable to retrieve current weather');
        }

        const data = await response.json();

        // Display current temperature
        document.querySelector('#temperature').textContent =
            `Temperature: ${Math.round(data.main.temp)}°F`;

        // Display weather description
        document.querySelector('#description').textContent =
            `Conditions: ${data.weather[0].description}`;

        // Get three-day forecast
        const forecastResponse = await fetch(forecastURL);

        if (!forecastResponse.ok) {
            throw new Error('Unable to retrieve weather forecast');
        }

        const forecastData = await forecastResponse.json();

        displayForecast(forecastData.list);

    } catch (error) {

        console.error('Weather error:', error);

        document.querySelector('#temperature').textContent =
            'Weather information is currently unavailable.';

    }
}

// Display three-day forecast
function displayForecast(forecasts) {

    const forecastContainer = document.querySelector('#forecast');

    forecastContainer.innerHTML = '';

    // Group forecasts by date
    const dailyForecasts = {};

    forecasts.forEach((forecast) => {

        const date = forecast.dt_txt.split(' ')[0];

        if (!dailyForecasts[date]) {
            dailyForecasts[date] = [];
        }

        dailyForecasts[date].push(forecast);

    });

    // Get the next three forecast days
    const dates = Object.keys(dailyForecasts).slice(1, 4);

    dates.forEach((date) => {

        const dayForecasts = dailyForecasts[date];

        // Find forecast closest to noon
        const middayForecast = dayForecasts.reduce((closest, current) => {

            const closestHour = Number(closest.dt_txt.split(' ')[1].slice(0, 2));
            const currentHour = Number(current.dt_txt.split(' ')[1].slice(0, 2));

            return Math.abs(currentHour - 12) <
                Math.abs(closestHour - 12) ? current : closest;

        });

        const day = new Date(`${date}T12:00:00`);

        const card = document.createElement('section');
        const heading = document.createElement('h3');
        const temperature = document.createElement('p');
        const description = document.createElement('p');

        heading.textContent = day.toLocaleDateString('en-US', {
            weekday: 'long'
        });

        temperature.textContent =
            `Temperature: ${Math.round(middayForecast.main.temp)}°F`;

        description.textContent =
            middayForecast.weather[0].description;

        card.appendChild(heading);
        card.appendChild(temperature);
        card.appendChild(description);

        forecastContainer.appendChild(card);

    });

}

// Run weather function
getWeather();

