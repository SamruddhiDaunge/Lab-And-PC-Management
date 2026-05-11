const BASE_URL = "http://localhost:8080";

const issueTable = document.getElementById("issueTable");

const pcFilter = document.getElementById("pcFilter");

const pcIdSelect = document.getElementById("pcId");

/* =========================
   LOAD PCs
========================= */

async function loadPCs() {

    try {

        const response =
            await fetch(`${BASE_URL}/pcs`);

        const pcs =
            await response.json();

        console.log(pcs);

        // Clear dropdowns first

        pcFilter.innerHTML =
            `<option value="all">All PCs</option>`;

        pcIdSelect.innerHTML =
            `<option value="">Select PC</option>`;

        pcs.forEach(pc => {

            // Filter Dropdown

            pcFilter.innerHTML += `

                <option value="${pc.id}">
                    PC-${pc.pcNumber}
                </option>

            `;

            // Add Issue Dropdown

            pcIdSelect.innerHTML += `

                <option value="${pc.id}">
                    PC-${pc.pcNumber}
                </option>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   LOAD ISSUES
========================= */

async function loadIssues() {

    try {

        const response =
            await fetch(`${BASE_URL}/issues`);

        const issues =
            await response.json();

        console.log(issues);

        displayIssues(issues);

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   DISPLAY ISSUES
========================= */

function displayIssues(issues) {

    issueTable.innerHTML = "";

    issues.forEach(issue => {

        let statusClass = "pending";

        if (issue.status === "Resolved") {

            statusClass = "resolved";

        }

        issueTable.innerHTML += `

            <tr>

                <td>${issue.issueId}</td>

                <td>
                    ${issue.pc
                        ? "PC-" + issue.pc.pcNumber
                        : "No PC"}
                </td>

                <td>${issue.type}</td>

                <td>${issue.desc}</td>

                <td>${issue.date}</td>

                <td class="${statusClass}">
                    ${issue.status}
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteIssue(${issue.issueId})">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}

/* =========================
   ADD ISSUE
========================= */

async function addIssue() {

    const pcId =
        document.getElementById("pcId").value;

    const type =
        document.getElementById("type").value;

    const desc =
        document.getElementById("desc").value;

    const status =
        document.getElementById("status").value;

    const pcCondition =
        document.getElementById("pcCondition").value;

    if (!pcId || !type || !desc) {

        alert("Please fill all fields");

        return;
    }

    const issue = {

        type,
        desc,
        status

    };

    try {

        // Add Issue

        await fetch(`${BASE_URL}/issues/pc/${pcId}`, {

            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify(issue)

        });

        // Update PC Condition

        const pcResponse =
            await fetch(`${BASE_URL}/pcs/${pcId}`);

        const pc =
            await pcResponse.json();

        pc.status = pcCondition;

        await fetch(`${BASE_URL}/pcs/${pcId}`, {

            method: "PUT",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify(pc)

        });

        // Reload issues

        loadIssues();

        // Clear form

        document.getElementById("type").value = "";

        document.getElementById("desc").value = "";

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   DELETE ISSUE
========================= */

async function deleteIssue(id) {

    try {

        await fetch(`${BASE_URL}/issues/${id}`, {

            method: "DELETE"

        });

        loadIssues();

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   FILTER ISSUES
========================= */

pcFilter.addEventListener(
    "change",
    async function () {

        const pcId = this.value;

        if (pcId === "all") {

            loadIssues();

            return;
        }

        try {

            const response =
                await fetch(
                    `${BASE_URL}/issues/pc/${pcId}`
                );

            const issues =
                await response.json();

            displayIssues(issues);

        } catch (error) {

            console.log(error);

        }

    }
);

/* =========================
   DASHBOARD
========================= */

function goDashboard() {

    window.location.href =
        "index.html";

}

/* =========================
   INITIAL LOAD
========================= */

loadPCs();

loadIssues();