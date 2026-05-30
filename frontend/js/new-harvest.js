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
// INPUTS
// =========================

const totalTrees =
    document.getElementById("totalTrees");

const emptyWeight =
    document.getElementById("emptyWeight");

const loadedWeight =
    document.getElementById("loadedWeight");

const actualWeight =
    document.getElementById("actualWeight");

const harvestRate =
    document.getElementById("harvestRate");

const raasValue =
    document.getElementById("raasValue");

const traderName =
    document.getElementById("traderName");

const vehicleNumber =
    document.getElementById("vehicleNumber");

// =========================
// AUTO CALCULATIONS
// =========================

function calculateHarvest() {

    const empty =
        Number(emptyWeight.value);

    const loaded =
        Number(loadedWeight.value);

    const trees =
        Number(totalTrees.value);

    // ACTUAL WEIGHT

    const finalWeight =
        loaded - empty;

    actualWeight.value =
        finalWeight;

    // RAAS

    if (trees > 0) {

        const raas =
            finalWeight / trees;

        raasValue.value =
            raas.toFixed(2);
    }
}

// =========================
// EVENTS
// =========================

emptyWeight.addEventListener(
    "input",
    calculateHarvest
);

loadedWeight.addEventListener(
    "input",
    calculateHarvest
);

totalTrees.addEventListener(
    "input",
    calculateHarvest
);

// =========================
// FORM
// =========================

const harvestForm =
    document.getElementById("harvestForm");

// =========================
// SAVE HARVEST
// =========================

harvestForm.addEventListener(

    "submit",

    async function(event){

        event.preventDefault();

        // =========================
        // DATA
        // =========================

        const harvestData = {

            // MUST MATCH BACKEND DTO

            traderName:
                traderName.value,

            trees:
                Number(totalTrees.value),

            emptyVehicleWeight:
                Number(emptyWeight.value),

            loadedVehicleWeight:
                Number(loadedWeight.value),

            rate:
                Number(harvestRate.value),

            vehicleNumber:
                vehicleNumber.value
        };

        console.log(harvestData);

        // =========================
        // API CALL
        // =========================

        try {

            const response =
                await fetch(

                    "http://localhost:8080/harvests",

                    {
                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json",

                            "Authorization":
                                "Bearer " + token
                        },

                        body: JSON.stringify(
                            harvestData
                        )
                    }
                );

            // =========================
            // SUCCESS
            // =========================

            if (response.ok) {

                const result =
                    await response.json();

                console.log(result);

                alert(
                    "Harvest Saved Successfully"
                );

                window.location.href =
                    "history.html";
            }

            // =========================
            // FAILED
            // =========================

            else {

                const errorText =
                    await response.text();

                console.log(errorText);

                alert(
                    "Harvest Save Failed"
                );
            }

        }

        catch(error){

            console.log(error);

            alert(
                "Server Error"
            );
        }
    }
);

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
// HISTORY BUTTON
// =========================

const historyButton =
    document.getElementById(
        "historyButton"
    );

historyButton.addEventListener(

    "click",

    function(){

        window.location.href =
            "history.html";
    }
);