// ========================================
// JALRAKSHAK
// Smart Community Health Monitoring
// Early Warning System
// ========================================


// ========================================
// PAGE INFORMATION
// ========================================

const pageInformation = {

    dashboard: {
        title: "Community Dashboard",
        subtitle:
            "Monitor community health and water-related risks"
    },

    warning: {
        title: "Early Warning",
        subtitle:
            "Identify emerging community-level water-borne disease risks"
    },

    water: {
        title: "Water Monitoring",
        subtitle:
            "Monitor water-related risk indicators"
    },

    patients: {
        title: "Patient Priority",
        subtitle:
            "Prioritize cases requiring attention"
    },

    worker: {
        title: "Health Worker",
        subtitle:
            "Community information and recommended actions"
    }

};


// ========================================
// PAGE NAVIGATION
// ========================================

function showPage(pageId, clickedButton) {


    // Hide every page

    const pages =
        document.querySelectorAll(".page");


    pages.forEach(function(page) {

        page.classList.remove("active-page");

    });


    // Show selected page

    const selectedPage =
        document.getElementById(pageId);


    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    // Update top heading

    if (pageInformation[pageId]) {

        document.getElementById("pageTitle")
            .textContent =
            pageInformation[pageId].title;


        document.getElementById("pageSubtitle")
            .textContent =
            pageInformation[pageId].subtitle;

    }


    // Remove active state

    const navItems =
        document.querySelectorAll(".nav-item");


    navItems.forEach(function(item) {

        item.classList.remove("active");

    });


    // Add active state

    if (clickedButton) {

        clickedButton.classList.add("active");

    }


    // If opened through another button

    if (!clickedButton) {

        navItems.forEach(function(item) {

            const text =
                item.textContent.toLowerCase();


            if (
                (pageId === "dashboard" &&
                 text.includes("dashboard")) ||

                (pageId === "warning" &&
                 text.includes("early warning")) ||

                (pageId === "water" &&
                 text.includes("water monitoring")) ||

                (pageId === "patients" &&
                 text.includes("patient priority")) ||

                (pageId === "worker" &&
                 text.includes("health worker"))
            ) {

                item.classList.add("active");

            }

        });

    }

}


// ========================================
// DEMO MESSAGE
// ========================================

function showDemoMessage() {


    const messageBox =
        document.getElementById("messageBox");


    messageBox.textContent =
        "Prototype action: data would be recorded in the full JalRakshak system.";


    messageBox.classList.add("show");


    setTimeout(function() {

        messageBox.classList.remove("show");

    }, 3000);

}


// ========================================
// RISK SIMULATION
// ========================================

function simulateRiskIncrease() {


    alert(

        "JalRakshak Risk Simulation\n\n" +

        "📈 Diarrhoeal reports increased\n" +

        "💧 Water-related risk detected\n" +

        "🌧️ Environmental risk detected\n\n" +

        "Community Risk → HIGH\n\n" +

        "Health worker investigation recommended."

    );

}


// ========================================
// INITIALIZATION
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log(
            "JalRakshak prototype loaded successfully."
        );

        console.log(
            "Target region: Rural Northeast India"
        );

        console.log(
            "Prototype data is simulated."
        );

    }
);