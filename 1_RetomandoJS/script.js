// Buscando elementos com DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

// Essa variável vai armazenar todas as tarefas
let tasks = [];

// Evento de clique para adicionar
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    // Agora a tarefa é um OBJETO com estado
    tasks.push({ text: taskText, completed: false });

    // Salva no LocalStorage (função do outro arquivo)
    saveTasks();

    taskInput.value = '';
    renderTasks();
});

// Função para aparecer as tarefas na tela
function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add('completed');
        }

        const finishBtn = document.createElement('button');
        finishBtn.textContent = task.completed ? 'Desfazer' : 'Concluir';
        finishBtn.classList.add('finishBtn');
        finishBtn.addEventListener('click', () => {
            toggleTask(index);
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';
        deleteBtn.classList.add('deleteBtn');
        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        li.appendChild(span);
        li.appendChild(finishBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
