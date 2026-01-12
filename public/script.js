const API_URL = window.location.origin + '/api/tasks';

const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const dueDateInput = document.getElementById('dueDateInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const searchInput = document.getElementById('searchInput');
const filterSelect = document.getElementById('filterSelect');
const sortSelect = document.getElementById('sortSelect');
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeIcon = document.getElementById('darkModeIcon');

const totalTasksEl = document.getElementById('totalTasks');
const pendingTasksEl = document.getElementById('pendingTasks');
const completedTasksEl = document.getElementById('completedTasks');
const completionRateEl = document.getElementById('completionRate');

let allTasks = [];
let filteredTasks = [];
let editingTaskId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    loadDarkMode();
    setupEventListeners();
});

function setupEventListeners() {
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    searchInput.addEventListener('input', applyFilters);
    filterSelect.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applyFilters);
    darkModeToggle.addEventListener('click', toggleDarkMode);
}

function loadDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    document.body.classList.toggle('dark-mode', isDark);
    darkModeIcon.textContent = isDark ? '☀️' : '🌙';
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDark);
    darkModeIcon.textContent = isDark ? '☀️' : '🌙';
}

async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        allTasks = await response.json();
        applyFilters();
        updateStatistics(allTasks);
    } catch (error) {
        showError('Failed to load tasks. Please check if the server is running.');
    }
}

async function addTask() {
    const text = taskInput.value.trim();
    const priority = prioritySelect.value || 'medium';
    const dueDate = dueDateInput.value || null;
    
    if (!text) {
        taskInput.focus();
        return;
    }

    const validPriorities = ['low', 'medium', 'high'];
    const selectedPriority = validPriorities.includes(priority.toLowerCase()) 
        ? priority.toLowerCase() 
        : 'medium';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                text: text.trim(), 
                priority: selectedPriority, 
                dueDate: dueDate 
            }),
        });

        if (response.ok) {
            taskInput.value = '';
            dueDateInput.value = '';
            prioritySelect.value = 'medium';
            loadTasks();
        } else {
            showError('Failed to add task');
        }
    } catch (error) {
        showError('Failed to add task. Please check if the server is running.');
    }
}

async function toggleTask(taskId, currentStatus) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed: !currentStatus }),
        });

        if (response.ok) {
            loadTasks();
        } else {
            showError('Failed to update task');
        }
    } catch (error) {
        showError('Failed to update task. Please check if the server is running.');
    }
}

async function updateTask(taskId, updates) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates),
        });

        if (response.ok) {
            editingTaskId = null;
            loadTasks();
        } else {
            showError('Failed to update task');
        }
    } catch (error) {
        showError('Failed to update task. Please check if the server is running.');
    }
}

async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            loadTasks();
        } else {
            showError('Failed to delete task');
        }
    } catch (error) {
        showError('Failed to delete task. Please check if the server is running.');
    }
}

function startEditing(taskId) {
    if (editingTaskId === taskId) return;
    
    editingTaskId = taskId;
    const task = allTasks.find(t => t.id === taskId);
    if (!task) return;

    const taskItem = document.querySelector(`[data-task-id="${taskId}"]`);
    const textSpan = taskItem.querySelector('.task-text');
    const currentText = textSpan.textContent;
    
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.className = 'task-edit-input';
    input.addEventListener('blur', () => finishEditing(taskId, input.value));
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            input.blur();
        } else if (e.key === 'Escape') {
            editingTaskId = null;
            renderTasks(filteredTasks);
        }
    });
    
    textSpan.replaceWith(input);
    input.focus();
    input.select();
}

function finishEditing(taskId, newText) {
    if (newText.trim() && newText.trim() !== allTasks.find(t => t.id === taskId)?.text) {
        updateTask(taskId, { text: newText.trim() });
    } else {
        editingTaskId = null;
        renderTasks(filteredTasks);
    }
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filterValue = filterSelect.value;
    
    filteredTasks = allTasks.filter(task => {
        const matchesSearch = task.text.toLowerCase().includes(searchTerm);
        const matchesFilter = filterValue === 'all' || 
                            (filterValue === 'pending' && !task.completed) ||
                            (filterValue === 'completed' && task.completed);
        return matchesSearch && matchesFilter;
    });
    
    const sortValue = sortSelect.value;
    filteredTasks.sort((a, b) => {
        switch (sortValue) {
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            case 'dueDate':
                // Sort by due date (ascending - earliest first)
                // Tasks without due dates go to the end
                if (!a.dueDate && !b.dueDate) {
                    // If both have no due date, sort by creation date (newest first)
                    return new Date(b.createdAt) - new Date(a.createdAt);
                }
                if (!a.dueDate) return 1;  // a goes to end
                if (!b.dueDate) return -1; // b goes to end
                return new Date(a.dueDate) - new Date(b.dueDate);
            case 'createdAt':
                // Sort by creation date (newest first)
                return new Date(b.createdAt) - new Date(a.createdAt);
            default:
                // Default: sort by creation date (newest first)
                return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });
    
    renderTasks(filteredTasks);
    updateTaskCount(filteredTasks);
}

function renderTasks(tasks) {
    tasksList.innerHTML = '';

    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''} priority-${task.priority}`;
        taskItem.setAttribute('data-task-id', task.id);
        
        const dueDate = task.dueDate ? new Date(task.dueDate) : null;
        const isOverdue = dueDate && dueDate < new Date() && !task.completed;
        const dueDateStr = dueDate ? dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';
        
        const priorityLabels = {
            high: '🔴 High',
            medium: '🟡 Medium',
            low: '🟢 Low'
        };
        
        taskItem.innerHTML = `
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask('${task.id}', ${task.completed})"
            >
            <span class="task-text ${editingTaskId === task.id ? 'editing' : ''}" 
                  ondblclick="startEditing('${task.id}')"
                  title="Double-click to edit">
                ${escapeHtml(task.text)}
            </span>
            <div class="task-meta">
                <span class="task-priority priority-${task.priority}">
                    ${priorityLabels[task.priority] || 'Medium'}
                </span>
                ${dueDate ? `<span class="task-due-date ${isOverdue ? 'overdue' : ''}" title="${dueDate.toLocaleDateString()}">
                    📅 ${dueDateStr}${isOverdue ? ' ⚠️' : ''}
                </span>` : ''}
            </div>
            <span class="task-status ${task.completed ? 'completed' : 'pending'}">
                ${task.completed ? 'Completed' : 'Pending'}
            </span>
            <button class="task-delete" onclick="deleteTask('${task.id}')" title="Delete task">🗑️</button>
        `;

        tasksList.appendChild(taskItem);
    });
}

function updateTaskCount(tasks) {
    const total = tasks.length;
    
    if (total === 0) {
        taskCount.textContent = '0 tasks';
    } else {
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        taskCount.textContent = `${total} task${total !== 1 ? 's' : ''} (${pending} pending, ${completed} completed)`;
    }
}

function updateStatistics(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    totalTasksEl.textContent = total;
    pendingTasksEl.textContent = pending;
    completedTasksEl.textContent = completed;
    completionRateEl.textContent = `${rate}%`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showError(message) {
    alert(message);
}

window.toggleTask = toggleTask;
window.deleteTask = deleteTask;
window.startEditing = startEditing;
