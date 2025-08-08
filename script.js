const select = document.getElementById('mode');
const ul = document.querySelector('ul');
const input = document.querySelector('input');
const body = document.body;

// Theme setup
body.classList.toggle('light', localStorage.getItem('theme') === 'light');
select.value = localStorage.getItem('theme') || 'dark';
select.addEventListener('change', () => {
    const mode = select.value;
    body.classList.toggle('light', mode === 'light');
    localStorage.setItem('theme', mode);
});

// Load saved tasks
let todoItems = JSON.parse(localStorage.getItem('todoItems')) || [];
todoItems.forEach(createItem);

// Add task
function takeInput() {
    const inputVal = input.value.trim();
    if (!inputVal) return;
    todoItems.push(inputVal);
    localStorage.setItem('todoItems', JSON.stringify(todoItems));
    createItem(inputVal);
    input.value = '';
}

// Create and add task to DOM
function createItem(text) {
    const li = document.createElement('li');
    li.innerText = text;

    const delBtn = document.createElement('button');
    delBtn.innerText = 'Delete';
    delBtn.onclick = () => {
        li.remove();
        todoItems = todoItems.filter(item => item !== text);
        localStorage.setItem('todoItems', JSON.stringify(todoItems));
    };

    li.appendChild(delBtn);
    ul.appendChild(li);
}
