// ================================
// LOCAL STORAGE
// ================================

// Função para SALVAR as tarefas no navegador
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Função para CARREGAR as tarefas salvas
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');

    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// ================================
// STATUS / CONCLUIR
// ================================

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// ================================
// REMOVER
// ================================

function removeTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Carrega assim que a página abre
loadTasks();
renderTasks();
