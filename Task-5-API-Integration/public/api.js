document.addEventListener('DOMContentLoaded', () => {
    const taskList = document.getElementById('task-list');
    const addForm = document.getElementById('add-form');
    const refreshBtn = document.getElementById('refresh-btn');
    const loading = document.getElementById('loading');

    // Fetch and display tasks (GET)
    const fetchTasks = async () => {
        try {
            loading.classList.remove('hidden');
            taskList.innerHTML = '';
            
            const response = await fetch('/api/items');
            const data = await response.json();
            
            data.forEach(task => {
                const li = document.createElement('li');
                // Format class name to match CSS
                const statusClass = task.status.replace(' ', '-');
                
                li.innerHTML = `
                    <div>
                        <strong>${task.name}</strong>
                        <span class="status-badge status-${statusClass}">${task.status}</span>
                    </div>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
                `;
                taskList.appendChild(li);
            });
        } catch (err) {
            console.error('Failed to fetch tasks:', err);
        } finally {
            loading.classList.add('hidden');
        }
    };

    // Add new task (POST)
    addForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('taskName');
        const statusInput = document.getElementById('taskStatus');
        
        try {
            const response = await fetch('/api/items', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value,
                    status: statusInput.value
                })
            });
            
            if (response.ok) {
                nameInput.value = '';
                fetchTasks(); // Refresh list
            }
        } catch (err) {
            console.error('Failed to add task:', err);
        }
    });

    // Delete task (DELETE) - Exposed to global scope for onclick handler
    window.deleteTask = async (id) => {
        if (!confirm('Are you sure you want to delete this task?')) return;
        
        try {
            const response = await fetch(`/api/items/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                fetchTasks(); // Refresh list
            }
        } catch (err) {
            console.error('Failed to delete task:', err);
        }
    };

    // Refresh button event
    refreshBtn.addEventListener('click', fetchTasks);

    // Initial load
    fetchTasks();
});
