// =========================
// TOKEN CHECK
// =========================

const token =
    localStorage.getItem("token");

// =========================
// USER NOT LOGGED IN
// =========================

if (!token) {

    alert("Please Login First");

    window.location.href =
        "login.html";
}

// =========================
// USERNAME SHOW
// =========================

const username =
    localStorage.getItem("username");

console.log(
    "Logged User:",
    username
);

// =========================
// STATS ELEMENTS
// =========================

const totalHarvestKg =
    document.getElementById(
        "totalHarvestKg"
    );

const totalFarmers =
    document.getElementById(
        "totalFarmers"
    );

const totalVehicles =
    document.getElementById(
        "totalVehicles"
    );

const recentHarvestTable =
    document.getElementById(
        "recentHarvestTable"
    );

// =========================
// LOAD DASHBOARD DATA
// =========================

async function loadDashboardData() {

    try {

        const response =
            await fetch(

                "http://localhost:8080/harvests",

                {

                    method: "GET",

                    headers: {

                        "Authorization":
                            "Bearer " + token
                    }
                }
            );

        const harvests =
            await response.json();

        console.log(harvests);

        // =========================
        // TOTAL HARVEST WEIGHT
        // =========================

        let totalWeight = 0;

        harvests.forEach(function(harvest){

            totalWeight +=
                harvest.actualWeight || 0;
        });

        totalHarvestKg.innerText =
            totalWeight + " KG";

        // =========================
        // UNIQUE TRADERS
        // =========================

        const traderSet =
            new Set();

        harvests.forEach(function(harvest){

            if (harvest.traderName) {

                traderSet.add(
                    harvest.traderName
                );
            }
        });

        totalFarmers.innerText =
            traderSet.size;

        // =========================
        // UNIQUE VEHICLES
        // =========================

        const vehicleSet =
            new Set();

        harvests.forEach(function(harvest){

            if (harvest.vehicleNumber) {

                vehicleSet.add(
                    harvest.vehicleNumber
                );
            }
        });

        totalVehicles.innerText =
            vehicleSet.size;

        // =========================
        // RECENT HARVEST TABLE
        // =========================

        recentHarvestTable.innerHTML =
            "";

        // LATEST 5 RECORDS

        const latestHarvests =
            harvests.slice(-5).reverse();

        // EMPTY STATE

        if (latestHarvests.length === 0) {

            recentHarvestTable.innerHTML = `

                <tr>

                    <td colspan="5">

                        No Harvest Data Found

                    </td>

                </tr>
            `;

            return;
        }

        // =========================
        // LOOP
        // =========================

        latestHarvests.forEach(function(harvest){

            const traderName =

                harvest.traderName
                ||
                "No Trader";

            const vehicleNumber =

                harvest.vehicleNumber
                ||
                "No Vehicle";

            const actualWeight =

                harvest.actualWeight
                ||
                0;

            const ras =

                harvest.ras
                ||
                0;

            // =========================
            // STATUS LOGIC
            // =========================

            let statusText =
                "Low";

            let statusClass =
                "low-status";

            if (ras >= 15) {

                statusText =
                    "Excellent";

                statusClass =
                    "completed";
            }

            else if (ras >= 10) {

                statusText =
                    "Good";

                statusClass =
                    "pending";
            }

            // =========================
            // TABLE ROW
            // =========================

            recentHarvestTable.innerHTML += `

                <tr>

                    <td>
                        ${traderName}
                    </td>

                    <td>
                        ${vehicleNumber}
                    </td>

                    <td>
                        ${actualWeight} KG
                    </td>

                    <td>
                        ${ras.toFixed(2)}
                    </td>

                    <td>

                        <span class="status ${statusClass}">

                            ${statusText}

                        </span>

                    </td>

                </tr>
            `;
        });

    }

    catch(error){

        console.log(error);

        alert(
            "Failed To Load Dashboard Data"
        );
    }
}

// =========================
// PAGE LOAD
// =========================

loadDashboardData();

// =========================
// NEW HARVEST BUTTON
// =========================

const newHarvestButton =
    document.getElementById(
        "newHarvestButton"
    );

// =========================
// START HARVEST BUTTON
// =========================

const startHarvestButton =
    document.getElementById(
        "startHarvestButton"
    );

// =========================
// HISTORY BUTTON
// =========================

const historyButton =
    document.getElementById(
        "historyButton"
    );

// =========================
// NEW HARVEST CLICK
// =========================

newHarvestButton.addEventListener(

    "click",

    function () {

        window.location.href =
            "new-harvest.html";
    }
);

// =========================
// START HARVEST CLICK
// =========================

startHarvestButton.addEventListener(

    "click",

    function () {

        window.location.href =
            "new-harvest.html";
    }
);

// =========================
// HISTORY CLICK
// =========================

historyButton.addEventListener(

    "click",

    function () {

        window.location.href =
            "history.html";
    }
);

// =========================
// VIEW ALL BUTTON
// =========================

const viewAllButton =
    document.getElementById(
        "viewAllButton"
    );

viewAllButton.addEventListener(

    "click",

    function(){

        window.location.href =
            "history.html";
    }
);

// =========================
// LOGOUT BUTTON
// =========================

const logoutButton =
    document.querySelector(
        ".logout-btn"
    );

// =========================
// LOGOUT CLICK
// =========================

logoutButton.addEventListener(

    "click",

    function () {

        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "username"
        );

        alert(
            "Logout Successful"
        );

        window.location.href =
            "login.html";
    }
);