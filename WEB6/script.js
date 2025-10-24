console.log('Name: Melsova kamila'); 
console.log('Group: SE-2420');   

window.addEventListener('load', () => {
  alert('Hello, JavaScript World!');
});

const myString = 'hello';
const myNumber = 19;
const myBoolean = true;

const a = 8;
const b = 9;
console.log('a + b =', a + b);
console.log('a - b =', a - b);
console.log('a * b =', a * b);
console.log('a / b =', a / b);
console.log('a % b =', a % b);

const greeting = myString + ', world';
console.log('Greeting:', greeting);

const para = document.getElementById('para');
const changeTextBtn = document.getElementById('changeTextBtn');
changeTextBtn.addEventListener('click', () => {
  para.textContent = 'Changed';
});

const colorBlock = document.getElementById('colorBlock');
const bgColorBtn = document.getElementById('bgColorBtn');
const fontSizeBtn = document.getElementById('fontSizeBtn');

bgColorBtn.addEventListener('click', () => {
  if (!colorBlock.style.backgroundColor) {
    colorBlock.style.backgroundColor = '#88dfffff';
  } else {
    colorBlock.style.backgroundColor = '';
  }
});




fontSizeBtn.addEventListener('click', () => {
  const currentSize = parseFloat(window.getComputedStyle(colorBlock).fontSize) || 16;
  colorBlock.style.fontSize = (currentSize + 2) + 'px';
});

const itemList = document.getElementById('itemList');
const addItemBtn = document.getElementById('addItemBtn');
const removeItemBtn = document.getElementById('removeItemBtn');
let itemCounter = itemList.children.length + 1;

addItemBtn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'Item ' + itemCounter;
  itemList.appendChild(li);
  itemCounter++;
});

removeItemBtn.addEventListener('click', () => {
  if (itemList.lastElementChild) {
    itemList.removeChild(itemList.lastElementChild);
    itemCounter = Math.max(1, itemCounter - 1);
  }
});

const hoverBox = document.getElementById('hoverBox');
const originalColor = window.getComputedStyle(hoverBox).backgroundColor || '';
hoverBox.addEventListener('mouseover', () => {
  hoverBox.style.backgroundColor = '#7b00ffff';
});
hoverBox.addEventListener('mouseout', () => {
  hoverBox.style.backgroundColor = originalColor;
});

// Task 6 — Keyboard Events
const liveInput = document.getElementById('liveInput');
const liveOutput = document.getElementById('liveOutput');

liveInput.addEventListener('keyup', (e) => {
  liveOutput.textContent = e.target.value;
});

// Task 7 — Form Validation
const sampleForm = document.getElementById('sampleForm');
const formError = document.getElementById('formError');

sampleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formError.textContent = '';
  const name = document.getElementById('nameField').value.trim();
  const email = document.getElementById('emailField').value.trim();
  const password = document.getElementById('passwordField').value.trim();

  if (!name || !email || !password) {
    formError.textContent = 'Please fill in all fields before submitting.';
    return;
  }

  // simple success action
  formError.style.color = 'green';
  formError.textContent = 'Form submitted successfully (simulated).';
  setTimeout(() => { formError.textContent = ''; formError.style.color = ''; }, 2000);
});

// --- Part 4: Mini Project — Interactive To-Do List ---
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');

// temporary in-memory array to store tasks
let tasks = [];

function renderTasks() {
  tasksList.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => {
      tasks[idx].completed = checkbox.checked;
      renderTasks();
    });

    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.completed) {
      span.style.textDecoration = 'line-through';
      span.style.opacity = '0.7';
    }

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      tasks.splice(idx, 1);
      renderTasks();
    });

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    li.appendChild(delBtn);
    tasksList.appendChild(li);
  });
}

addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  taskInput.value = '';
  renderTasks();
});

// allow pressing Enter to add a task
taskInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') addTaskBtn.click();
});

// initial render
renderTasks();
