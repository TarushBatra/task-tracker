# Task Tracker - Advanced Full-Stack Application

A feature-rich and beautiful full-stack web application for managing your tasks. Add tasks, view them, and mark them as completed with advanced productivity features.

## Core Features (Assignment Requirements)

- ✅ Add new tasks
- 📋 View all tasks
- ✓ Mark tasks as completed/pending

## Standout Features (Beyond Requirements)

- 🎯 **Priority Levels** - Assign High, Medium, or Low priority to tasks with visual indicators
- 📅 **Due Dates** - Set due dates for tasks with overdue warnings
- ✏️ **Task Editing** - Double-click any task to edit it inline
- 🔍 **Search Functionality** - Search through all your tasks instantly
- 🎛️ **Filter & Sort** - Filter by status (All/Pending/Completed) and sort by Date, Priority, or Due Date
- 📊 **Statistics Dashboard** - Real-time stats showing total tasks, pending, completed, and completion rate
- 🌙 **Dark Mode** - Toggle between light and dark themes with persistent preference
- 🗑️ **Delete Tasks** - Remove tasks you no longer need
- 📱 **Fully Responsive** - Works beautifully on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: HTML, CSS, and JavaScript
- **Storage**: JSON file-based storage

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
Task Tracker/
├── server.js          # Backend API server
├── package.json       # Node.js dependencies
├── tasks.json         # Data storage (created automatically)
├── public/            # Frontend files
│   ├── index.html    # Main HTML file
│   ├── styles.css    # Styling
│   └── script.js     # Frontend JavaScript
└── README.md         # This file
```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Add a new task
- `PUT /api/tasks/:id` - Update a task (mark as completed/pending)
- `DELETE /api/tasks/:id` - Delete a task

## Usage

### Basic Operations
1. Type a task in the input box
2. (Optional) Select priority level (Low/Medium/High)
3. (Optional) Set a due date
4. Click "Add Task" or press Enter
5. View all your tasks in the list
6. Check the checkbox to mark a task as completed
7. Double-click a task text to edit it
8. Click "🗑️" to delete a task

### Advanced Features
- **Search**: Type in the search box to filter tasks by text
- **Filter**: Use the dropdown to show All, Pending, or Completed tasks
- **Sort**: Sort tasks by Date, Priority, or Due Date
- **Dark Mode**: Click the moon/sun icon in the header to toggle themes
- **Statistics**: View real-time task statistics in the dashboard at the top

## Notes

- Tasks are stored in `tasks.json` file
- The server runs on port 3000
- All tasks persist between server restarts
