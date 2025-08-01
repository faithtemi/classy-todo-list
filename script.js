document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Function to load tasks from local storage when the page loads
    loadTasks();

    // Event Listener for Add Task Button
    addTaskBtn.addEventListener('click', addTask);

    // Event Listener for Enter key in input field
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Event Listener for clicks on the task list (delegation)
    taskList.addEventListener('click', (e) => {
        if (e.target.closest('.task-content')) {
            // Clicked on the text or checkbox to toggle complete
            toggleTaskComplete(e.target.closest('.task-item'));
        } else if (e.target.closest('.delete-btn')) {
            // Clicked on the delete button
            deleteTask(e.target.closest('.task-item'));
        }
    });

    // --- Core Functions ---

    function addTask() {
        const taskText = taskInput.value.trim(); // .trim() removes leading/trailing whitespace

        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        createTaskElement(taskText, false); // Create task element, not completed initially
        saveTasks(); // Save the updated list to local storage
        taskInput.value = ''; // Clear the input field
    }

    function createTaskElement(taskText, isCompleted) {
        const listItem = document.createElement('li');
        listItem.classList.add('task-item');
        if (isCompleted) {
            listItem.classList.add('completed');
        }

        listItem.innerHTML = `
            <div class="task-content">
                <span class="task-checkbox">
                    ${isCompleted ? '<i class="fas fa-check"></i>' : ''}
                </span>
                <span class="task-text">${taskText}</span>
            </div>
            <button class="delete-btn">
                <i class="fas fa-trash"></i>
            </button>
        `;
        taskList.appendChild(listItem); // Add the new task item to the list
    }

    function toggleTaskComplete(taskItem) {
        taskItem.classList.toggle('completed'); // Add or remove 'completed' class
        const checkbox = taskItem.querySelector('.task-checkbox');
        if (taskItem.classList.contains('completed')) {
            checkbox.innerHTML = '<i class="fas fa-check"></i>'; // Add checkmark icon
        } else {
            checkbox.innerHTML = ''; // Remove checkmark icon
        }
        saveTasks(); // Save the updated state
    }

    function deleteTask(taskItem) {
        // Simple animation before removal
        taskItem.style.opacity = '0';
        taskItem.style.transform = 'translateX(-20px)';
        taskItem.style.height = '0';
        taskItem.style.marginBottom = '0';
        taskItem.style.paddingTop = '0';
        taskItem.style.paddingBottom = '0';

        // Remove after animation
        taskItem.addEventListener('transitionend', () => {
            taskItem.remove();
            saveTasks(); // Save after removal
        });
    }

    // --- Local Storage Functions ---

    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('.task-item').forEach(item => {
            tasks.push({
                text: item.querySelector('.task-text').textContent,
                completed: item.classList.contains('completed')
            });
        });
        // Convert the array of task objects into a JSON string and save
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        // Retrieve the JSON string from local storage
        const storedTasks = localStorage.getItem('todoTasks');
        if (storedTasks) {
            // Parse the JSON string back into an array of objects
            const tasks = JSON.parse(storedTasks);
            tasks.forEach(task => {
                createTaskElement(task.text, task.completed); // Recreate each task item
            });
        }
    }
});