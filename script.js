let addBtn = document.getElementById("addBtn");

async function loadLeads() {
    let response = await fetch("http://localhost:5000/leads");
    let leads = await response.json();

    document.getElementById("leadList").innerHTML = "";
    document.getElementById("leadCount").innerText = leads.length;

    leads.forEach(function (lead) {
        document.getElementById("leadList").innerHTML +=
            "<div class='lead-card'>" +
            "<h3>" + lead.name + "</h3>" +
            "<p>Email: " + lead.email + "</p>" +
            "<p>Source: " + lead.source + "</p>" +
            "<p>Status: " + lead.status + "</p>" +
            "<select onchange=\"updateStatus('" + lead._id + "', this.value)\">" +
            "<option " + (lead.status === "New" ? "selected" : "") + ">New</option>" +
            "<option " + (lead.status === "Contacted" ? "selected" : "") + ">Contacted</option>" +
            "<option " + (lead.status === "Converted" ? "selected" : "") + ">Converted</option>" +
            "</select>" +
            "<button type='button' onclick=\"deleteLead('" + lead._id + "')\">Delete Lead</button>" +
            "</div>";
    });
}

addBtn.addEventListener("click", async function () {
    let lead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        source: document.getElementById("source").value,
        status: document.getElementById("status").value
    };

    await fetch("http://localhost:5000/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
    });

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("source").value = "";
    document.getElementById("status").value = "New";

    loadLeads();
});

async function updateStatus(id, status) {
    await fetch("http://localhost:5000/leads/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: status })
    });

    loadLeads();
}

async function deleteLead(id) {

    let confirmDelete = confirm("Are you sure you want to delete this lead?");

    if (!confirmDelete) {
        return;
    }

    await fetch("http://localhost:5000/leads/" + id, {
        method: "DELETE"
    });

    alert("Lead Deleted Successfully");

    loadLeads();
}

loadLeads();
document.getElementById("searchBox").addEventListener("input", function () {

    let searchText = this.value.toLowerCase();

    let cards = document.getElementsByClassName("lead-card");

    for (let card of cards) {

        let text = card.innerText.toLowerCase();

        if (text.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    }

});