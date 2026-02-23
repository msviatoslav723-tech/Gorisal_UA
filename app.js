const STORAGE_KEY = 'gorisal.tasks';

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const clearCompletedBtn = document.getElementById('clear-completed');

let tasks = loadTasks();
render();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.unshift({
    id: createTaskId(),
    text,
    done: false,
  });

  input.value = '';
  saveAndRender();
});

clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.done);
  saveAndRender();
});

function render() {
  taskList.innerHTML = '';
  clearCompletedBtn.disabled = tasks.every((task) => !task.done);

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'task-item';
    empty.textContent = 'Поки що немає задач — додай першу 👇';
    taskList.appendChild(empty);
    return;
  }

  for (const task of tasks) {
    const item = document.createElement('li');
    item.className = `task-item ${task.done ? 'completed' : ''}`;

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;

    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      saveAndRender();
    });

    const text = document.createElement('span');
    text.textContent = task.text;

    label.append(checkbox, text);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Видалити';
    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveAndRender();
    });

    item.append(label, deleteBtn);
    taskList.appendChild(item);
  }
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function createTaskId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
