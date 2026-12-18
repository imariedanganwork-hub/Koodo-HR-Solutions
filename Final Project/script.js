const rows         = document.getElementById("rows");
const statTotal    = document.getElementById("stat-total");
const statActive   = document.getElementById("stat-active");
const statLeave    = document.getElementById("stat-leave");
const statDepts    = document.getElementById("stat-depts");
const countLabel   = document.getElementById("count");
const deptSelect   = document.getElementById("dept-filter");
const statusSelect = document.getElementById("status-filter");
const searchInput  = document.getElementById("search");
const addBtn       = document.getElementById("add-btn");
const dialog       = document.getElementById("employee-dialog");
const form         = document.getElementById("employee-form");
const dialogTitle  = document.getElementById("dialog-title");
const submitBtn    = document.getElementById("submit-btn");
const cancelBtn    = document.getElementById("cancel-btn");
const viewDialog   = document.getElementById("view-dialog");
const viewBody     = document.getElementById("view-body");
const viewClose    = document.getElementById("view-close");

const statuses     = ["Active", "Active", "On Leave", "Inactive"];
let employees      = [];
let editingId      = null;      // null = adding a new employee, otherwise the id being edited

async function loadEmployees() {

  rows.innerHTML =
    '<tr><td colspan="7" class="state">Loading employees…</td></tr>';

  try {
    const res = await fetch("https://dummyjson.com/users?limit=10");
    if (!res.ok) throw new Error("Request failed: " + res.status);
    const data = await res.json();

    employees = data.users.map(u => ({
      id: String(u.id).padStart(3, "0"),
      name: u.firstName + " " + u.lastName,
      department: u.company.department,
      position: u.company.title,
      email: u.email,
      phone: u.phone,
      status: statuses[u.id % statuses.length]
    }));

    fillDepartmentFilter();
    fillFormDepartments();
    fillStatusFilter();
    refresh();
    // Instead of repeating updateStats & applyFilters after every change,
    // you write refresh() once and call it from deleteEmployee,
    // the submit listener and loadEmployees.

  } catch (err) {
    console.error(err);
    rows.innerHTML =
  '<tr><td colspan="7" class="state">Could not load employees. Please try again.</td></tr>';
  }
}

function updateStats() {
  const counts = employees.reduce((totals, e) => {
    totals[e.status] = (totals[e.status] || 0) + 1;
    return totals;
  }, {});

  statTotal.textContent  = employees.length;
  statActive.textContent = counts["Active"] || 0;
  statLeave.textContent  = counts["On Leave"] || 0;
  statDepts.textContent  = new Set(employees.map(e => e.department)).size;
}

function updateCount(shown) {
  countLabel.textContent = `${shown.length} of ${employees.length} employees`;
}

function fillDepartmentFilter() {
  const depts = [...new Set(employees.map(e => e.department))].sort();

  deptSelect.innerHTML =
    '<option value="">All Departments</option>' +
    depts.map(d => `<option value="${d}">${d}</option>`).join("");
}

function fillStatusFilter() {
  const list = [...new Set(employees.map(e => e.status))].sort();

  statusSelect.innerHTML =
    '<option value="">All Status</option>' +
    list.map(s => `<option value="${s}">${s}</option>`).join("");
}

function render(list = employees) {
  rows.innerHTML = list.map(e => `
    <tr>
      <td class="name">${e.name}</td>
      <td class="strong">${e.id}</td>
      <td class="strong">${e.department}</td>
      <td class="strong">${e.position}</td>
      <td>${e.email}<br>${e.phone}</td>
      <td class="strong">${e.status}</td>
      <td>
        <div class="actions">
          <button data-action="view" data-id="${e.id}" aria-label="View ${e.name}">
          <img class="icon-normal" src="images/eye.svg" alt="" width="18" height="18">
          <img class="icon-hover" src="images/eye-blue.svg" alt="" width="18" height="18">
          </button>
          
          <button data-action="edit" data-id="${e.id}" aria-label="Edit ${e.name}">
          <img class="icon-normal" src="images/edit.svg" alt="" width="18" height="18">
          <img class="icon-hover" src="images/edit-green.svg" alt="" width="18" height="18">
          </button>
          
          <button data-action="delete" data-id="${e.id}" aria-label="Delete ${e.name}">
          <img class="icon-normal" src="images/trash.svg" alt="" width="18" height="18">
          <img class="icon-hover" src="images/trash-red.svg" alt="" width="18" height="18">
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  updateCount(list);
}

function applyFilters() {
  const dept   = deptSelect.value;
  const status = statusSelect.value;
  const term   = searchInput.value.trim().toLowerCase();

  const list = employees.filter(e =>
    (!dept   || e.department === dept) &&
    (!status || e.status === status) &&
    (!term   || (e.name + " " + e.email + " " + e.position).toLowerCase().includes(term))
  );
  render(list);
}

function refresh() {
  updateStats();     // recount the cards
  applyFilters();    // redraw the table (keeps the current filters)
}

deptSelect.addEventListener("change", applyFilters);
statusSelect.addEventListener("change", applyFilters);
searchInput.addEventListener("input", applyFilters); 

//table's click listener
rows.addEventListener("click", function (event) { 
  const button = event.target.closest("button[data-action]");
  if (!button) return;                    // the click wasn't on one of our buttons

  const id = button.dataset.id;           // for example "004"
  const action = button.dataset.action;   // "view", "edit" or "delete"

  if (action === "delete") deleteEmployee(id);
  if (action === "edit")   openForm(employees.find(e => e.id === id));
  if (action === "view") openView(employees.find(e => e.id === id));
  
});

//delete-employee
function deleteEmployee(id) {
  const employee = employees.find(e => e.id === id);
  if (!confirm("Delete " + employee.name + "?")) return;   // user pressed Cancel

  employees = employees.filter(e => e.id !== id);
  refresh();
}

// Fill the form's Department dropdown from the data (call it in loadEmployees)
function fillFormDepartments() {
  const depts = [...new Set(employees.map(e => e.department))].sort();
  form.elements.department.innerHTML =
    '<option value="" disabled selected>Select Department</option>' +
    depts.map(d => `<option value="${d}">${d}</option>`).join("");
}

//edit-employee
function openForm(employee) {
  form.reset();
  editingId = employee ? employee.id : null;
  dialogTitle.textContent = employee ? "Edit Employee" : "Add New Employee";
  submitBtn.textContent   = employee ? "Save Changes" : "Add Employee";

  if (employee) {
    const [first, ...rest] = employee.name.split(" ");        // "Emily Johnson" → "Emily", ["Johnson"]
    const [code, ...number] = employee.phone.split(" ");      // "+81 965-431" → "+81", ["965-431"]

    if (![...form.elements.code.options].some(o => o.value === code)) {
      form.elements.code.add(new Option(code, code));         // add the code if the list lacks it
    }

    form.elements.first.value      = first;
    form.elements.last.value       = rest.join(" ");
    form.elements.email.value      = employee.email;
    form.elements.code.value       = code;
    form.elements.phone.value      = number.join(" ");
    form.elements.department.value = employee.department;
    form.elements.position.value   = employee.position;
    form.elements.salary.value     = employee.salary;
  }

  dialog.showModal();
}

//read-employee

function openView(employee) {
  const details = {
    "Name": employee.name,
    "ID Number": employee.id,
    "Email": employee.email,
    "Phone": employee.phone,
    "Department": employee.department,
    "Position": employee.position,
    "Status": employee.status
  };

  viewBody.innerHTML = Object.entries(details)
    .map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`)
    .join("");

  viewDialog.showModal();
}

viewClose.addEventListener("click", () => viewDialog.close());

function nextId() {
  const biggest = Math.max(0, ...employees.map(e => Number(e.id)));
  return String(biggest + 1).padStart(3, "0");
}

addBtn.addEventListener("click", () => openForm());
cancelBtn.addEventListener("click", () => dialog.close());

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = {
    name: form.elements.first.value.trim() + " " + form.elements.last.value.trim(),
    email: form.elements.email.value.trim(),
    phone: form.elements.code.value + " " + form.elements.phone.value.trim(),
    department: form.elements.department.value,
    position: form.elements.position.value.trim(),
    salary: Number(form.elements.salary.value)
  };

  if (editingId) {
    const employee = employees.find(e => e.id === editingId);
    Object.assign(employee, data);                           // UPDATE: overwrite those fields
  } else {
    employees.unshift({ id: nextId(), status: "Active", ...data });   // CREATE
  }

  dialog.close();
  refresh();
});

loadEmployees();

