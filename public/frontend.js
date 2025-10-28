// Charger les tâches au démarrage
document.addEventListener('DOMContentLoaded', loadTasks);

// Charger toutes les tâches
async function loadTasks() {
    try {
        const response = await fetch('/api/tasks');
        const tasks = await response.json();
        
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';
        
        tasks.forEach(task => {
            const taskElement = createTaskElement(task);
            taskList.appendChild(taskElement);
        });
    } catch (error) {
        console.error('Erreur lors du chargement des tâches:', error);
    }
}

// Créer un élément de tâche
function createTaskElement(task) {
    const div = document.createElement('div');
    div.className = `task-item ${task.done ? 'done' : ''}`;
    
    div.innerHTML = `
        <input type="checkbox" 
               class="task-checkbox" 
               ${task.done ? 'checked' : ''} 
               onchange="toggleTask('${task._id}', ${!task.done})">
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" onclick="deleteTask('${task._id}')">Supprimer</button>
    `;
    
    return div;
}

// Ajouter une nouvelle tâche
async function addTask() {
    const text = document.getElementById('taskText').value.trim();
    
    if (!text) {
        alert('Veuillez saisir une tâche');
        return;
    }
    
    try {
        await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        
        document.getElementById('taskText').value = '';
        loadTasks();
    } catch (error) {
        console.error('Erreur lors de l\'ajout de la tâche:', error);
    }
}

// Marquer une tâche comme terminée/non terminée
async function toggleTask(id, done) {
    try {
        await fetch(`/api/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ done })
        });
        
        loadTasks();
    } catch (error) {
        console.error('Erreur lors de la mise à jour:', error);
    }
}

// Supprimer une tâche
async function deleteTask(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
        return;
    }
    
    try {
        await fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        });
        
        loadTasks();
    } catch (error) {
        console.error('Erreur lors de la suppression:', error);
    }
}

// Permettre d'ajouter une tâche avec la touche Entrée
document.getElementById('taskText')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
