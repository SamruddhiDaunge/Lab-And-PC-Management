const BASE_URL = "http://localhost:8080";

/* =========================
   LOAD DASHBOARD DATA
========================= */

async function loadDashboard() {

    try {

        // Fetch Labs

        const labResponse =
            await fetch(`${BASE_URL}/labs`);

        const labs =
            await labResponse.json();

        // Fetch PCs

        const pcResponse =
            await fetch(`${BASE_URL}/pcs`);

        const pcs =
            await pcResponse.json();

        // Fetch Issues

        const issueResponse =
            await fetch(`${BASE_URL}/issues`);

        const issues =
            await issueResponse.json();

        /* =========================
           TOTAL COUNTS
        ========================= */

        document.getElementById(
            "totalLabs"
        ).innerText = labs.length;

        document.getElementById(
            "totalPCs"
        ).innerText = pcs.length;

        document.getElementById(
            "totalIssues"
        ).innerText = issues.length;

        /* =========================
           WORKING PCs
        ========================= */

        const workingPCs =
            pcs.filter(
                pc => pc.status === "Working"
            );

        document.getElementById(
            "workingPCs"
        ).innerText = workingPCs.length;

        /* =========================
           REPAIR PCs
        ========================= */

        const repairPCs =
            pcs.filter(
                pc => pc.status === "Repair"
            );

        document.getElementById(
            "repairPCs"
        ).innerText = repairPCs.length;

        /* =========================
           RECENT ISSUES
        ========================= */

        const issueTable =
            document.getElementById(
                "issueTable"
            );

        issueTable.innerHTML = "";

        issues.forEach(issue => {

            issueTable.innerHTML += `

                <tr>

                    <td>
                        ${issue.issueId}
                    </td>

                    <td>
                        PC-${issue.pc.pcNumber}
                    </td>

                    <td>
                        ${issue.type}
                    </td>

                    <td>
                        ${issue.status}
                    </td>

                    <td>
                        ${issue.date}
                    </td>

                </tr>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

/* =========================
   LOGOUT
========================= */

function logout() {

    window.location.href =
        "index.html";

}

/* =========================
   INITIAL LOAD
========================= */

loadDashboard();