# Task Management Dashboard (TODO Application)

This project is a **Task Management Dashboard** built with **React.js**. The goal of this assignment was to replicate a **Figma design** as closely as possible while implementing task management functionalities, including adding tasks, moving them across different stages, and filtering.  

---

## 🔗 Figma Design Reference
The UI is divided into **three stages/columns** representing task statuses:  
- To Do  
- In Progress  
- Done  
---

## 🚀 Features Implemented

### Task Management
- **Add Task**: Add tasks dynamically with a title and description.  
- **Move Task**: Move tasks between columns/statuses.  
- **Delete Task**: Remove tasks from any column.  

### Filtering
- Filter tasks based on **priority** or **search term**.  

### State Management
- **Context API** used to manage tasks globally.  
- **Local Storage** ensures tasks persist even after refreshing the page.  

### Responsive UI
- Fully responsive layout compatible with desktop and mobile screens.  
---

## 🛠 Tech Stack

- **Frontend**: React.js (Functional Components + Hooks)  
- **State Management**: Context API  
- **Styling**: Plain CSS (Component-specific CSS files)  
- **Storage**: Local Storage for state persistence  
---

## 📂 Project Structure
src/
│
├── components/
│   ├── TodoApp/
│   │   ├── TodoApp.js
│   │   └── TodoApp.css
│   │
│   ├── TaskColumn/
│   │   ├── TaskColumn.js
│   │   └── TaskColumn.css
│   │
│   ├── TaskCard/
│   │   ├── TaskCard.js
│   │   └── TaskCard.css
│   │
│   ├── AddTaskModal/
│   │   ├── AddTaskModal.js
│   │   └── AddTaskModal.css
│   │
│   ├── Sidebar/
│   │   ├── Sidebar.js
│   │   └── Sidebar.css
│   │
│   └── TopBar/
│       ├── TopBar.js
│       └── TopBar.css
│
├── context/
│   └── TaskContext.js
│
├── App.js
├── App.css
└── index.js
---

## 📌 Getting Started

### Prerequisites

- Node.js (>= 18.x)
- npm

### Installation

1. Clone the repository:

Install dependencies:
npm install
npm start

Open http://localhost:3000 in your browser.

🎨 Screenshots
Dashboard Layout
Add Task Modal
Task Filtering

📌 How It Works
Adding Tasks: Click the "+" button in any column to open the modal, enter a title and description, and save.

Moving Tasks: Use the move buttons on each task card to move it to another column.

Deleting Tasks: Click the delete button on a task card to remove it.

Filtering Tasks: Use the search input or select priority to filter tasks dynamically.

All tasks are saved in Local Storage, so refreshing the page retains the state.

🌟 Future Enhancements
Drag & Drop: Enable drag-and-drop functionality for a smoother UX.

Backend Integration: Persist tasks on a server or database instead of Local Storage.

User Authentication: Allow multiple users to manage their own tasks.

Theme Support: Add dark mode for improved UI experience.

🙋‍♂️ Author
Md Saber Ahmad

Email: saberahmadmd123@gmail.com