import TaskCard from '../TaskCard/TaskCard';
import './TaskColumn.css'

const TaskColumn = ({ title, status, tasks, onAddTask }) => {
  return (
    <div className="column">
      <div className={`column-header ${status}`}>
        <div className="column-title">
          <div className={`status-dot ${status}`}></div>
          <h3>{title}</h3>
          <span className="column-count">{tasks.length}</span>
        </div>
        {status === 'todo' && (
          <button className="add-task-btn" onClick={onAddTask}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        )}
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <div className="empty-column">
            <p>No tasks in this column</p>
            {status === 'todo' && (
              <button onClick={onAddTask}>Add your first task</button>
            )}
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;