// Temple data supplied in the WDD 131 Week 04 assignment.
const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },

    // Three additional temples from your previous album.
    {
        templeName: "Buenos Aires Argentina",
        location: "Ciudad Evita, Buenos Aires, Argentina",
        dedicated: "1986, January, 17",
        area: 116642,
        imageUrl: "images/buenos-aires-argentina-temple-4087-main.jpg"
    },
    {
        templeName: "Córdoba Argentina",
        location: "Córdoba, Argentina",
        dedicated: "2015, May, 17",
        area: 22000,
        imageUrl: "images/cordoba-argentina-temple-11093-main.jpg"
    },
    {
        templeName: "Salt Lake Utah",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 253015,
        imageUrl: "images/salt-lake-temple-75244-main.jpg"
    },

    {
        templeName: "Billings Montana",
        location: "Billings, Montana, United States",
        dedicated: "1999, November, 20",
        area: 33800,
        imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/LDS_Temple,_Billings,_Montana.jpg"
    },
    {
        templeName: "Newport Beach California",
        location: "Newport Beach, California, United States",
        dedicated: "2005, August, 28",
        area: 17800,
        imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Newport_beach_temple.jpg"
    }
];

// Footer: current year and document last-modified date.
const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");
currentYear.textContent = new Date().getFullYear();
lastModified.textContent = `Last Modification: ${document.lastModified}`;

// Hamburger menu.
const menuButton = document.querySelector("#menu");
const navList = document.querySelector("#nav-list");

menuButton.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
});

// Build and display the temple cards.
const albumList = document.querySelector(".album-list");
const albumTitle = document.querySelector(".album-title");

function createTempleCard(temple) {
    return `
        <figure class="album-item">
            <img src="${temple.imageUrl}" alt="${temple.templeName}" loading="lazy" width="400" height="250">
            <figcaption>
                ${temple.templeName}
                <span>${temple.location}</span>
                <span>Dedicated: ${temple.dedicated}</span>
                <span>Area: ${temple.area.toLocaleString()} sq ft</span>
            </figcaption>
        </figure>
    `;
}

function displayTemples(templeList) {
    albumList.innerHTML = templeList.map(createTempleCard).join("");
}

function filterTemples(filter) {
    let filteredTemples = temples;

    if (filter === "old") {
        filteredTemples = temples.filter(temple =>
            Number(temple.dedicated.split(",")[0]) < 1900
        );
    } else if (filter === "new") {
        filteredTemples = temples.filter(temple =>
            Number(temple.dedicated.split(",")[0]) > 2000
        );
    } else if (filter === "large") {
        filteredTemples = temples.filter(temple => temple.area > 90000);
    } else if (filter === "small") {
        filteredTemples = temples.filter(temple => temple.area < 10000);
    }

    const filterNames = {
        home: "Home",
        old: "Old",
        new: "New",
        large: "Large",
        small: "Small"
    };

    albumTitle.textContent = filterNames[filter] || "Home";
    displayTemples(filteredTemples);

    document.querySelectorAll("#nav-list a").forEach(link => {
        link.classList.toggle("active", link.dataset.filter === filter);
    });

    // Close the mobile menu after choosing a filter.
    navList.classList.remove("open");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
}

// Connect the navigation links to the filters.
document.querySelectorAll("#nav-list a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        filterTemples(link.dataset.filter);
    });
});

// Show all temples when the page first loads.
displayTemples(temples);
