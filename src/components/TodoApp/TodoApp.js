import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import TaskColumn from '../TaskColumn/TaskColumn';
import AddTaskModal from '../AddTaskModal/AddTaskModal';
import './TodoApp.css'

const TodoApp = () => {
  const { getTasksByStatus, filterTasks } = useTask();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState('todo');

  const openModal = (status) => {
    setModalStatus(status);
    setIsModalOpen(true);
  };

  const getFilteredTasks = (status) => {
    if (!searchTerm && !filterPriority) {
      return getTasksByStatus(status);
    }

    const filtered = filterTasks(searchTerm, filterPriority);

    return filtered.filter(task => task.status === status);
  };

  return (
    <div className="todo-app">
      <div className="header">
        <h1>Project Management Board</h1>
        <p>Organize your tasks efficiently</p>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-select"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="">All Priorities</option>
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
      </div>

      <div className="kanban-board">
        <TaskColumn
          title="To Do"
          status="todo"
          tasks={getFilteredTasks('todo')}
          onAddTask={() => openModal('todo')}
        />

        <TaskColumn
          title="On Progress"
          status="progress"
          tasks={getFilteredTasks('progress')}
          onAddTask={() => openModal('progress')}
        />

        <TaskColumn
          title="Done"
          status="done"
          tasks={getFilteredTasks('done')}
          onAddTask={() => openModal('done')}
        />
      </div>

      {isModalOpen && (
        <AddTaskModal
          defaultStatus={modalStatus}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default TodoApp;
