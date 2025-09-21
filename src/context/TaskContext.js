import { useContext, createContext, useState, useEffect } from 'react';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks).map((task) => ({
          ...task,
          createdAt: new Date(task.createdAt),
        }));

        if (parsedTasks.length === 0) {
          loadDemoTasks();
        } else {
          setTasks(parsedTasks);
        }
      } catch (error) {
        console.error("Failed to Load Tasks: ", error);
        loadDemoTasks();
      }
    } else {
      loadDemoTasks();
    }
  }, []);


  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const loadDemoTasks = () => {
    const demoTasks = [
      {
        id: '1',
        title: 'Brainstorming',
        description: "Brainstorming brings team members' diverse experience into play.",
        status: 'todo',
        priority: 'low',
        createdAt: new Date(),
      },
      {
        id: '2',
        title: 'Research',
        description: 'User research helps you to create an optimal product for users.',
        status: 'todo',
        priority: 'high',
        createdAt: new Date(),
      },
      {
        id: '3',
        title: 'Wireframes',
        description: 'Low fidelity wireframes include the most basic content and visuals.',
        status: 'progress',
        priority: 'medium',
        createdAt: new Date(),
      },
      {
        id: '4',
        title: 'Design System',
        description: 'It just needs to adapt the UI from what you did before.',
        status: 'done',
        priority: 'medium',
        createdAt: new Date(),
      },
    ];
    setTasks(demoTasks);
  };

  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const moveTask = (id, newStatus) => {
    updateTask(id, { status: newStatus });
  };

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  const filterTasks = (search, priority) => {
    return tasks.filter((task) => {
      const matchedSearch =
        !search ||
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesPriority = !priority || task.priority === priority;

      return matchedSearch && matchesPriority;
    });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        getTasksByStatus,
        filterTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export function useTask() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
}
