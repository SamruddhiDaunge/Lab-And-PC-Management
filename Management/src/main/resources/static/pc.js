const BASE_URL = "http://localhost:8080";

const pcTable = document.getElementById("pcTable");

const labFilter = document.getElementById("labFilter");

const labIdSelect = document.getElementById("labId");

/* =========================
   LOAD LABS
========================= */

async function loadLabs() {

    try {

        const response = await fetch(`${BASE_URL}/labs`);

        const labs = await response.json();

        labs.forEach(lab => {

            // Filter Dropdown

            labFilter.innerHTML += `
            
                <option value="${lab.id}">
                    ${lab.name}
                </option>
            
            `;

            // Add PC Dropdown

            labIdSelect.innerHTML += `
            
                <option value="${lab.id}">
                    ${lab.name}
                </option>
            
            `;

        });

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   LOAD PCs
========================= */

async function loadPCs() {

    try {

        const response = await fetch(`${BASE_URL}/pcs`);

        const pcs = await response.json();

        displayPCs(pcs);

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   DISPLAY PCs
========================= */

function displayPCs(pcs) {

    pcTable.innerHTML = "";

    pcs.forEach(pc => {

        let statusColor = "green";

        if (pc.status === "Repair") {
            statusColor = "orange";
        }

        if (pc.status === "Not Working") {
            statusColor = "red";
        }

        // Safe lab name

        const labName =
            pc.lab ? pc.lab.name : "No Lab";

        pcTable.innerHTML += `

            <tr>

                <td>${pc.id}</td>

                <td>PC-${pc.pcNumber}</td>

                <td>${labName}</td>

                <td>${pc.processor}</td>

                <td>${pc.ram} GB</td>

                <td>${pc.storage} GB</td>

                <td>${pc.os}</td>

                <td>

                    <div class="status ${statusColor}">
                    </div>

                </td>

                <td>

                    <button 
                        class="action-btn delete-btn"
                        onclick="deletePC(${pc.id})">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}
/* =========================
   ADD PC
========================= */

async function addPC() {

    const processor = document.getElementById("processor").value;

    const ram = document.getElementById("ram").value;

    const storage = document.getElementById("storage").value;

    const os = document.getElementById("os").value;

    const status = document.getElementById("status").value;

    const labId = document.getElementById("labId").value;

    const pc = {

        processor,
        ram,
        storage,
        os,
        status

    };

    try {

        await fetch(`${BASE_URL}/pcs/lab/${labId}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(pc)

        });

        loadPCs();

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   DELETE PC
========================= */

async function deletePC(id) {

    try {

        await fetch(`${BASE_URL}/pcs/${id}`, {

            method: "DELETE"

        });

        loadPCs();

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   FILTER PCs
========================= */

labFilter.addEventListener("change", async function () {

    const labId = this.value;

    if (labId === "all") {

        loadPCs();

        return;
    }

    try {

        const response = await fetch(`${BASE_URL}/pcs/lab/${labId}`);

        const pcs = await response.json();

        displayPCs(pcs);

    } catch (error) {

        console.log(error);

    }

});

function goDashboard() {

    window.location.href = "index.html";

}

/* =========================
   INITIAL LOAD
========================= */

loadLabs();
loadPCs();