// Sidebar navigation
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active");
    });

    const activeSection = document.getElementById(id);
    activeSection.classList.add("active");

    // FIX LEAFLET BUG
    if (id === "map") {
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    }
}

// Search table
function searchTable() {
    let input = document.getElementById("searchInput").value.toUpperCase();
    let rows = document.querySelectorAll("#dataTable tr");

    for (let i = 1; i < rows.length; i++) {
        let txt = rows[i].cells[0].innerText;
        rows[i].style.display = txt.toUpperCase().includes(input) ? "" : "none";
    }
}

// Chart
const ctx = document.getElementById("chart");
if (ctx) {
    new Chart(ctx, {
        type: "line",
        data: {
            labels: chartLabels,
            datasets: [{
                label: "Jumlah Penderita DM",
                data: chartValues,
                borderWidth: 3,
                tension: 0.4
            }]
        }
    });
}

// Map
const map = L.map("mapid").setView([-6.9, 107.6], 8);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
