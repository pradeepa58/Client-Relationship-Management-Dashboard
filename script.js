let clients = [];
let editId = null;

// Load data on page load
window.onload = function () {
  const data = localStorage.getItem("clients");
  if (data) {
    clients = JSON.parse(data);
  }
  displayClients();
  showSection("dashboard"); 
};

//  Navigation (Dashboard / Clients)
function showSection(section) {
  const dashboard = document.getElementById("dashboardSection");
  const clientsSection = document.getElementById("clientSection");

  const menuItems = document.querySelectorAll(".sidebar li");
  menuItems.forEach(item => item.classList.remove("activeMenu"));

  if (section === "dashboard") {
    dashboard.style.display = "block";
    clientsSection.style.display = "none";
    menuItems[0].classList.add("activeMenu");
  } else {
    dashboard.style.display = "none";
    clientsSection.style.display = "block";
    menuItems[1].classList.add("activeMenu");
  }
}

//  Add / Update Client
function addClient() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const status = document.getElementById("status").value;

  if (!name || !email) {
    alert("Please fill all fields");
    return;
  }

  if (editId) {
    // Update existing client
    clients = clients.map(c =>
      c.id === editId ? { ...c, name, email, status } : c
    );
    editId = null;
  } else {
    // Add new client
    const client = {
      id: Date.now(),
      name,
      email,
      status
    };
    clients.push(client);
  }

  clearForm();
  saveData();
  displayClients();
}

//  Display Clients + Stats
function displayClients() {
  const list = document.getElementById("clientList");
  list.innerHTML = "";

  let active = 0, inactive = 0, lead = 0;

  clients.forEach(client => {
    if (client.status === "Active") active++;
    else if (client.status === "Inactive") inactive++;
    else lead++;

    list.innerHTML += `
      <tr>
        <td>${client.name}</td>
        <td>${client.email}</td>
        <td class="${client.status.toLowerCase()}">${client.status}</td>
        <td>
          <button onclick="editClient(${client.id})">Edit</button>
          <button onclick="deleteClient(${client.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  // Update dashboard stats
  document.getElementById("total").innerText = clients.length;
  document.getElementById("active").innerText = active;
  document.getElementById("inactive").innerText = inactive;
  document.getElementById("lead").innerText = lead;
}

//  Delete Client
function deleteClient(id) {
  if (confirm("Are you sure you want to delete?")) {
    clients = clients.filter(c => c.id !== id);
    saveData();
    displayClients();
  }
}

//  Edit Client
function editClient(id) {
  const client = clients.find(c => c.id === id);

  document.getElementById("name").value = client.name;
  document.getElementById("email").value = client.email;
  document.getElementById("status").value = client.status;

  editId = id;

  // Automatically switch to Clients section
  showSection("clients");
}

//  Search Client
function searchClient() {
  const search = document.getElementById("search").value.toLowerCase();
  const rows = document.querySelectorAll("#clientList tr");

  rows.forEach(row => {
    const name = row.children[0].innerText.toLowerCase();
    row.style.display = name.includes(search) ? "" : "none";
  });
}

//  Save to Local Storage
function saveData() {
  localStorage.setItem("clients", JSON.stringify(clients));
}

//  Clear Form
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("status").value = "Active";
}