// ---------- Data ----------
// Normally this would come from an external source
const products = [
    { id: "fc-1888", name: "flux capacitor", averagerating: 4.5 },
    { id: "fc-2050", name: "power laces", averagerating: 4.7 },
    { id: "fs-1987", name: "time circuits", averagerating: 3.5 },
    { id: "ac-2000", name: "low voltage reactor", averagerating: 3.9 },
    { id: "jj-1969", name: "warp equalizer", averagerating: 5.0 }
];

// ---------- Elements from the page ----------
const productSelect = document.querySelector("#productName");
const dateInput = document.querySelector("#installDate");

// ---------- Product select ----------
// Add one option for each product. The id is the value, the name is the text.
// (The first "Select a Product ..." option is already in the HTML)
products.forEach(product => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name;
    productSelect.appendChild(option);
});

// ---------- Date ----------
// Do not allow an installation date in the future.
// toISOString() uses UTC time and could show tomorrow at night,
// so we build the "YYYY-MM-DD" text with the local time.
function getToday() {
    const now = new Date();
    const year = now.getFullYear();
    let month = now.getMonth() + 1; // months start at 0
    let day = now.getDate();

    if (month < 10) {
        month = `0${month}`;
    }
    if (day < 10) {
        day = `0${day}`;
    }

    return `${year}-${month}-${day}`;
}

dateInput.max = getToday();

// Set the default value to today, so the user doesn't have to change it if they installed it today.
dateInput.value = getToday();

// Read the saved number (0 if there is none yet)
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// This page only loads after the form is submitted, so we add one
reviewCount = reviewCount + 1;

// Save the new number and show it
localStorage.setItem("reviewCount", reviewCount);
document.querySelector("#reviewCount").textContent = reviewCount;
