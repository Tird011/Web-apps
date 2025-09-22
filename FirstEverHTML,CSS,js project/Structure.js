const todoInput = document.querySelector('input');
const addButton = document.querySelector('button');
const taskList = document.getElementById('taskList');

addButton.addEventListener('click', () => {
    const task = todoInput.value.trim();

    if (task) {
        const listItem = document.createElement('li');
                listItem.innerHTML = `<span>${task}</span><button onclick="toggleTaskCompletion(this)" style="background-color: green;">Done</button><button onclick="deleteTask(this)" style="background-color: red;">Delete</button>`;
        taskList.appendChild(listItem);
       
        todoInput.value = ''; 
        console.log(`Task added: ${task}`);
    }
});

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addButton.click();
    }
});

function toggleTaskCompletion(button) {
    const listItem = button.closest('li');

    if (listItem.classList.contains('completed')) {
        listItem.classList.remove('completed');
        button.textContent = 'Done';
        button.style.backgroundColor = 'green';
    } else {
        listItem.classList.add('completed');
        button.textContent = 'Undo';
        button.style.backgroundColor = 'red';
    }
}

function deleteTask(button) {
    const listItem = button.closest('li');
    listItem.remove();
    console.log('Task deleted');
}