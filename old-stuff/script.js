import { User, Vehicle, Child } from './models/User.js'

const children = [];
const notifications = [];

// const user1 = new User("John Doe", "john.doe@example.com", "admin");
const user = new User("Jane Smith", "jane.smith@example.com", "user");
document.getElementById("usernameLabel").textContent = user.name;


const testButton = document.getElementById("testButton");

if (user.isAdmin()) {
    console.log("user is an admin!")
    testButton.style.display = "block";
} else {
    console.log("user is a user!")
    testButton.style.display = "none";
}

function showSection(sectionId) {
document.querySelectorAll("main section").forEach(section => {
section.classList.add("hidden");
});

document.getElementById(sectionId).classList.remove("hidden");

}

document.getElementById("childForm").addEventListener("submit", function(event) {
event.preventDefault();

const childName = document.getElementById("childName").value.trim();
const smartbandId = document.getElementById("smartbandId").value.trim();
const vehicle = document.getElementById("assignedVehicle").value.trim();

if (!childName || !smartbandId || !vehicle) {
    alert("Please complete all fields.");
    return;
}

const duplicate = children.some(child =>
    child.smartbandId.toLowerCase() === smartbandId.toLowerCase()
);

if (duplicate) {
    alert("This Smartband ID is already registered.");
    return;
}

children.push({
    childName,
    smartbandId,
    vehicle,
    status: "Not on transport"
});

notifications.unshift(
    `${childName} has been registered successfully.`
);

updateDashboard();

this.reset();

alert("Child registered successfully.");

});

function updateDashboard() {
const table = document.getElementById("childrenTable");

table.replaceChildren();

children.forEach(child => {
    const row = document.createElement("tr");

    [
        child.childName,
        child.smartbandId,
        child.vehicle,
        child.status
    ].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    table.appendChild(row);
});

document.getElementById("childCount").textContent = children.length;

document.getElementById("vehicleCount").textContent =
    new Set(children.map(child => child.vehicle.toUpperCase())).size;

document.getElementById("onboardCount").textContent =
    children.filter(child => child.status === "On transport").length;

document.getElementById("notificationCount").textContent =
    notifications.length;

const notificationList = document.getElementById("notificationList");
notificationList.replaceChildren();

if (notifications.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No notifications yet.";
    notificationList.appendChild(item);
} else {
    notifications.forEach(message => {
        const item = document.createElement("li");
        item.textContent = message;
        notificationList.appendChild(item);
    });
}

}

function logout() {
alert("Login functionality will be added in a later stage.");
}

updateDashboard();