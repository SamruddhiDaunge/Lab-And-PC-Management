const BASE_URL = "http://localhost:8080";

const labTable =
    document.getElementById("labTable");

/* =========================
   LOAD LABS
========================= */

async function loadLabs() {

    try {

        const response =
            await fetch(`${BASE_URL}/labs`);

        const labs =
            await response.json();

        displayLabs(labs);

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   DISPLAY LABS
========================= */

function displayLabs(labs) {

    labTable.innerHTML = "";

    labs.forEach(lab => {

        const totalPCs =
            lab.pcs ? lab.pcs.length : 0;

        labTable.innerHTML += `

            <tr>

                <td>${lab.id}</td>

                <td>${lab.name}</td>

                <td>${lab.capacity}</td>

                <td>${lab.incharge}</td>

                <td>${lab.department}</td>

                <td>${totalPCs}</td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteLab(${lab.id})">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}

/* =========================
   ADD LAB
========================= */

async function addLab() {

    const name =
        document.getElementById("name").value;

    const capacity =
        document.getElementById("capacity").value;

    const incharge =
        document.getElementById("incharge").value;

    const department =
        document.getElementById("department").value;

    const lab = {

        name,
        capacity,
        incharge,
        department

    };

    try {

        await fetch(`${BASE_URL}/labs`, {

            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify(lab)

        });

        loadLabs();

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   DELETE LAB
========================= */

async function deleteLab(id) {

    try {

        await fetch(`${BASE_URL}/labs/${id}`, {

            method: "DELETE"

        });

        loadLabs();

    } catch (error) {

        console.log(error);

    }

}

function goDashboard() {

    window.location.href = "index.html";

}

/* =========================
   INITIAL LOAD
========================= */

loadLabs();