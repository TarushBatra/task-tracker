const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'tasks.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

function readTasks() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

app.get('/api/tasks', (req, res) => {
  const tasks = readTasks();
  const normalizedTasks = tasks.map(task => ({
    ...task,
    priority: task.priority || 'medium',
    dueDate: task.dueDate || null
  }));
  res.json(normalizedTasks);
});

app.post('/api/tasks', (req, res) => {
  const { text, priority, dueDate } = req.body;
  
  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Task text is required' });
  }

  const validPriorities = ['low', 'medium', 'high'];
  const normalizedPriority = priority && validPriorities.includes(priority.toLowerCase()) 
    ? priority.toLowerCase() 
    : 'medium';

  const tasks = readTasks();
  const newTask = {
    id: Date.now().toString(),
    text: text.trim(),
    completed: false,
    priority: normalizedPriority,
    dueDate: dueDate || null,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { completed, text, priority, dueDate } = req.body;

  const tasks = readTasks();
  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (completed !== undefined) tasks[taskIndex].completed = completed;
  if (text !== undefined) tasks[taskIndex].text = text.trim();
  if (priority !== undefined) {
    const validPriorities = ['low', 'medium', 'high'];
    tasks[taskIndex].priority = validPriorities.includes(priority.toLowerCase()) 
      ? priority.toLowerCase() 
      : tasks[taskIndex].priority;
  }
  if (dueDate !== undefined) tasks[taskIndex].dueDate = dueDate;
  
  writeTasks(tasks);
  res.json(tasks[taskIndex]);
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const tasks = readTasks();
  const filteredTasks = tasks.filter(task => task.id !== id);

  if (tasks.length === filteredTasks.length) {
    return res.status(404).json({ error: 'Task not found' });
  }

  writeTasks(filteredTasks);
  res.json({ message: 'Task deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Error: Port ${PORT} is already in use.`);
    console.error(`Please either:`);
    console.error(`  1. Stop the process using port ${PORT}`);
    console.error(`  2. Or change the PORT in server.js to a different port\n`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
    process.exit(1);
  }
});
