import './TopBar.css'

const TopBar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search for anything..."
            className="global-search"
          />
        </div>
      </div>

      <div className="topbar-right">
        <button className="topbar-btn">📅</button>
        <button className="topbar-btn">💬</button>
        <button className="topbar-btn notification">🔔</button>

        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">Palak Jain</span>
            <span className="user-location">Rajasthan, India</span>
          </div>
          <div className="user-avatar">👤</div>
          <button className="user-dropdown">▼</button>
        </div>
      </div>
    </div>
  );
};

export default TopBar;