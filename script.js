console.log("JS loaded");

// =====================
// ELEMENTS
// =====================
const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');

const form = document.querySelector('[data-testid="test-todo-edit-form"]');
const card = document.querySelector('[data-testid="test-todo-card"]');

const saveBtn = document.querySelector('[data-testid="test-todo-save-button"]');
const cancelBtn = document.querySelector('[data-testid="test-todo-cancel-button"]');

// display
const titleEl = document.querySelector('[data-testid="test-todo-title"]');
const descEl = document.querySelector('[data-testid="test-todo-description"]');
const priorityEl = document.querySelector('[data-testid="test-todo-priority"]');
const statusEl = document.querySelector('[data-testid="test-todo-status"]');

// inputs
const titleInput = document.querySelector('[data-testid="test-todo-edit-title-input"]');
const descInput = document.querySelector('[data-testid="test-todo-edit-description-input"]');
const priorityInput = document.querySelector('[data-testid="test-todo-edit-priority-select"]');

// controls
const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const statusControl = document.querySelector('[data-testid="test-todo-status-control"]');

// extra
const expandBtn = document.querySelector('[data-testid="test-todo-expand-toggle"]');
const desc = document.querySelector('[data-testid="test-todo-description"]');
const overdueEl = document.querySelector('[data-testid="test-todo-overdue-indicator"]');


// =====================
// EDIT MODE
// =====================
editBtn.addEventListener("click", () => {
  form.hidden = false;
  card.style.display = "none";

  titleInput.value = titleEl.textContent.trim();
  descInput.value = descEl.textContent.trim();
  priorityInput.value = priorityEl.textContent.trim();
});

cancelBtn.addEventListener("click", () => {
  form.hidden = true;
  card.style.display = "block";
});

saveBtn.addEventListener("click", () => {
  titleEl.textContent = titleInput.value;
  descEl.textContent = descInput.value;
  priorityEl.textContent = priorityInput.value;

  form.hidden = true;
  card.style.display = "block";
});


// =====================
// STATUS + CHECKBOX SYNC
// =====================
statusControl.addEventListener("change", () => {
  statusEl.textContent = statusControl.value;

  checkbox.checked = statusControl.value === "Done";
});

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    statusEl.textContent = "Done";
    statusControl.value = "Done";
  } else {
    statusEl.textContent = "Pending";
    statusControl.value = "Pending";
  }
});


// =====================
// EXPAND / COLLAPSE
// =====================
let expanded = false;

desc.style.display = "none";

expandBtn.addEventListener("click", () => {
  expanded = !expanded;

  if (expanded) {
    desc.style.display = "block";
    expandBtn.textContent = "Show Less";
  } else {
    desc.style.display = "none";
    expandBtn.textContent = "Show More";
  }
});


// =====================
// OVERDUE CHECK (simple)
// =====================
const dueDate = new Date("2026-05-01T18:00:00");

function checkOverdue() {
  const now = new Date();

  if (now > dueDate) {
    overdueEl.textContent = "Overdue";
    overdueEl.style.color = "red";
  } else {
    overdueEl.textContent = "On time";
  }
}

checkOverdue();