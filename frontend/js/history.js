// =========================
// TOKEN CHECK
// =========================

const token =
    localStorage.getItem("token");

if (!token) {

    alert("Please Login First");

    window.location.href =
        "login.html";
}

// =========================
// TABLE BODY
// =========================

const historyTableBody =
    document.getElementById(
        "historyTableBody"
    );

// =========================
// TOTAL RECORDS
// =========================

const totalRecords =
    document.getElementById(
        "totalRecords"
    );

// =========================
// FILTER INPUTS
// =========================

const traderFilter =
    document.getElementById(
        "traderFilter"
    );

const vehicleFilter =
    document.getElementById(
        "vehicleFilter"
    );

const fromDate =
    document.getElementById(
        "fromDate"
    );

const toDate =
    document.getElementById(
        "toDate"
    );

const searchButton =
    document.getElementById(
        "searchButton"
    );

const resetButton =
    document.getElementById(
        "resetButton"
    );

// =========================
// MODAL
// =========================

const viewModal =
    document.getElementById(
        "viewModal"
    );

const modalBody =
    document.getElementById(
        "modalBody"
    );

const closeModalButton =
    document.getElementById(
        "closeModalButton"
    );

// =========================
// GLOBAL HARVEST ARRAY
// =========================

let allHarvests = [];

// =========================
// LOAD HARVEST HISTORY
// =========================

async function loadHarvestHistory() {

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

        // =========================
        // RESPONSE
        // =========================

        const harvests =
            await response.json();

        console.log(harvests);

        // SAVE GLOBAL DATA

        allHarvests = harvests;

        // =========================
        // LOAD TRADERS
        // =========================

        loadTraderOptions(
            harvests
        );

        // =========================
        // SHOW TABLE
        // =========================

        displayHarvests(
            harvests
        );

    }

    catch(error){

        console.log(error);

        alert(
            "Failed To Load Harvest History"
        );
    }
}

// =========================
// LOAD TRADER OPTIONS
// =========================

function loadTraderOptions(
    harvests
) {

    traderFilter.innerHTML = `

        <option value="">

            All Traders

        </option>
    `;

    const traders =
        new Set();

    harvests.forEach(function(harvest){

        if (harvest.traderName) {

            traders.add(
                harvest.traderName
            );
        }
    });

    traders.forEach(function(trader){

        traderFilter.innerHTML += `

            <option value="${trader}">

                ${trader}

            </option>
        `;
    });
}

// =========================
// DISPLAY HARVESTS
// =========================

function displayHarvests(
    harvests
) {

    totalRecords.innerText =
        harvests.length;

    historyTableBody.innerHTML = "";

    // EMPTY STATE

    if (harvests.length === 0) {

        historyTableBody.innerHTML = `

            <tr>

                <td colspan="8">

                    No Harvest Records Found

                </td>

            </tr>
        `;

        return;
    }

    // LOOP

    harvests.forEach(function(harvest){

        const traderName =

            harvest.traderName
            ||
            "No Trader";

        const actualWeight =

            harvest.actualWeight
            ||
            0;

        const rate =

            harvest.rate
            ||
            0;

        const ras =

            harvest.ras
            ||
            0;

        const amount =

            actualWeight * rate;

        historyTableBody.innerHTML += `

            <tr>

                <td>
                    ${harvest.date}
                </td>

                <td>
                    ${traderName}
                </td>

                <td>
                    ${harvest.trees}
                </td>

                <td>
                    ${actualWeight} KG
                </td>

                <td>
                    ₹${amount}
                </td>

                <td>
                    ${ras.toFixed(2)} KG
                </td>

                <td>
                    ${harvest.vehicleNumber}
                </td>

                <td>

                    <button
                        class="view-btn"
                        onclick="viewHarvest(${harvest.id})"
                    >

                        <i class="fa-regular fa-eye"></i>

                    </button>

                </td>

            </tr>
        `;
    });
}

// =========================
// VIEW HARVEST
// =========================

function viewHarvest(id) {

    const harvest =

        allHarvests.find(function(item){

            return item.id === id;
        });

    if (!harvest) {

        alert("Harvest Not Found");

        return;
    }

    // =========================
    // MODAL DATA
    // =========================

    modalBody.innerHTML = `

        <div class="modal-details">

            <div class="modal-item">

                <span class="modal-label">

                    Date

                </span>

                <span class="modal-value">

                    ${harvest.date}

                </span>

            </div>

            <div class="modal-item">

                <span class="modal-label">

                    Trader

                </span>

                <span class="modal-value">

                    ${harvest.traderName}

                </span>

            </div>

            <div class="modal-item">

                <span class="modal-label">

                    Trees

                </span>

                <span class="modal-value">

                    ${harvest.trees}

                </span>

            </div>

            <div class="modal-item">

                <span class="modal-label">

                    Actual Weight

                </span>

                <span class="modal-value">

                    ${harvest.actualWeight} KG

                </span>

            </div>

            <div class="modal-item">

                <span class="modal-label">

                    Rate

                </span>

                <span class="modal-value">

                    ₹${harvest.rate}

                </span>

            </div>

            <div class="modal-item">

                <span class="modal-label">

                    RAS

                </span>

                <span class="modal-value">

                    ${harvest.ras.toFixed(2)}

                </span>

            </div>

            <div class="modal-item">

                <span class="modal-label">

                    Vehicle

                </span>

                <span class="modal-value">

                    ${harvest.vehicleNumber}

                </span>

            </div>

        </div>
    `;

    // =========================
    // OPEN MODAL
    // =========================

    viewModal.style.display =
        "flex";
}

// =========================
// CLOSE MODAL
// =========================

closeModalButton.addEventListener(

    "click",

    function(){

        viewModal.style.display =
            "none";
    }
);

// =========================
// CLOSE OUTSIDE CLICK
// =========================

viewModal.addEventListener(

    "click",

    function(event){

        if (
            event.target === viewModal
        ) {

            viewModal.style.display =
                "none";
        }
    }
);

// =========================
// SEARCH BUTTON
// =========================

searchButton.addEventListener(

    "click",

    function(){

        const traderValue =

            traderFilter.value
            .toLowerCase();

        const vehicleValue =

            vehicleFilter.value
            .toLowerCase();

        const fromValue =
            fromDate.value;

        const toValue =
            toDate.value;

        const filteredHarvests =

            allHarvests.filter(
                function(harvest){

                    const traderMatch =

                        traderValue === ""

                        ||

                        harvest.traderName
                        ?.toLowerCase()
                        .includes(
                            traderValue
                        );

                    const vehicleMatch =

                        vehicleValue === ""

                        ||

                        harvest.vehicleNumber
                        ?.toLowerCase()
                        .includes(
                            vehicleValue
                        );

                    const harvestDate =
                        harvest.date;

                    const fromMatch =

                        fromValue === ""

                        ||

                        harvestDate >=
                        fromValue;

                    const toMatch =

                        toValue === ""

                        ||

                        harvestDate <=
                        toValue;

                    return (

                        traderMatch
                        &&
                        vehicleMatch
                        &&
                        fromMatch
                        &&
                        toMatch
                    );
                }
            );

        displayHarvests(
            filteredHarvests
        );
    }
);

// =========================
// RESET BUTTON
// =========================

resetButton.addEventListener(

    "click",

    function(){

        traderFilter.value = "";

        vehicleFilter.value = "";

        fromDate.value = "";

        toDate.value = "";

        displayHarvests(
            allHarvests
        );
    }
);

// =========================
// PAGE LOAD
// =========================

loadHarvestHistory();

// =========================
// DASHBOARD BUTTON
// =========================

const dashboardButton =
    document.getElementById(
        "dashboardButton"
    );

dashboardButton.addEventListener(

    "click",

    function(){

        window.location.href =
            "dashboard.html";
    }
);

// =========================
// NEW HARVEST BUTTON
// =========================

const newHarvestButton =
    document.getElementById(
        "newHarvestButton"
    );

newHarvestButton.addEventListener(

    "click",

    function(){

        window.location.href =
            "new-harvest.html";
    }
);