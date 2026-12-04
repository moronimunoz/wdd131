// ---------- Observations (saved in localStorage) ----------

// Read the saved observations (an empty array if there are none yet)
function getObservations() {
    return JSON.parse(localStorage.getItem("observations")) || [];
}
