import React from 'react';
import { useTask } from '../../context/TaskContext';
import './TaskCard.css'

const TaskCard = ({ task }) => {
  const { moveTask, deleteTask } = useTask();

  const handleMove = (newStatus) => {
    moveTask(task.id, newStatus);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const getAvailableMoves = () => {
    const moves = [];
    if (task.status !== 'todo') moves.push({ status: 'todo', label: 'Move to To Do' });
    if (task.status !== 'progress') moves.push({ status: 'progress', label: 'Move to Progress' });
    if (task.status !== 'done') moves.push({ status: 'done', label: 'Move to Done' });
    return moves;
  };

  return (
    <div className={`task-card ${task.priority}`}>
      <div className="task-title">{task.title}</div>
      <div className="task-description">{task.description}</div>

      <div className="task-meta">
        <span className={`priority-badge ${task.priority}`}>
          {task.priority}
        </span>
        <span>{task.createdAt.toLocaleDateString()}</span>
      </div>

      <div className="task-actions">
        {getAvailableMoves().map(move => (
          <button
            key={move.status}
            className="action-btn move-btn"
            onClick={() => handleMove(move.status)}
          >
            {move.label}
          </button>
        ))}
        <button
          className="action-btn delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
