// Read the saved number (0 if there is none yet)
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// This page only loads after the form is submitted, so we add one
reviewCount = reviewCount + 1;

// Save the new number and show it
localStorage.setItem("reviewCount", reviewCount);
document.querySelector("#reviewCount").textContent = reviewCount;
