import { useState } from 'react'
import "./App.css";
import TodoApp from "./components/TodoApp/TodoApp";
import Sidebar from "./components/Sidebar/Sidebar";
import TopBar from "./components/TopBar/TopBar";

function App() {
  const [activeItem, setActiveItem] = useState('tasks');

  return (
    <div className="app-container">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      <div className="main-content">
        <TopBar />
        <div className="content-wrapper">
          <TodoApp />
        </div>
      </div>
    </div>
  );
}

export default App