import './Sidebar.css'

const Sidebar = ({ activeItem, setActiveItem }) => {
  const sidebarItems = [
    { icon: '🏠', label: 'Home', id: 'home' },
    { icon: '💬', label: 'Messages', id: 'messages' },
    { icon: '✓', label: 'Tasks', id: 'tasks' },
    { icon: '👥', label: 'Members', id: 'members' },
    { icon: '⚙️', label: 'Settings', id: 'settings' },
  ];

  const projects = [
    { name: 'Mobile App', color: '#10b981', active: true },
    { name: 'Website Redesign', color: '#f59e0b' },
    { name: 'Design System', color: '#8b5cf6' },
    { name: 'Wireframes', color: '#3b82f6' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">📋</div>
          <span>Project M.</span>
        </div>
        <button className="sidebar-collapse">‹</button>
      </div>

      <nav className="sidebar-nav">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeItem === item.id ? 'active' : ''}`}
            onClick={() => setActiveItem(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-projects">
        <div className="projects-header">
          <span>MY PROJECTS</span>
          <button className="add-project">+</button>
        </div>
        <div className="projects-list">
          {projects.map((project, index) => (
            <div key={index} className={`project-item ${project.active ? 'active' : ''}`}>
              <div className="project-indicator" style={{ backgroundColor: project.color }}></div>
              <span className="project-name">{project.name}</span>
              <button className="project-menu">⋯</button>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="thoughts-card">
          <div className="thoughts-icon">💡</div>
          <div className="thoughts-content">
            <h4>Thoughts Time</h4>
            <p>We don't have any notice for you, till then you can share your thoughts with your peers.</p>
            <button className="thoughts-btn">Write a message</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;