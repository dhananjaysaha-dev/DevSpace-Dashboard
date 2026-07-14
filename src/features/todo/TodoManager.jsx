import { useState, useEffect } from 'react';
import './TodoManager.css';

const TodoManager = () => {
  // 1. State for holding the list of tasks
  // Pehle check karenge ki localStorage me purana data hai ya nahi
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('dashboard_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // 2. State for holding the current input text
  const [inputValue, setInputValue] = useState('');

  // 3. useEffect: Jab bhi tasks state change hogi, automatic localStorage me save ho jayega
  useEffect(() => {
    localStorage.setItem('dashboard_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 4. Function to Add a New Task
  const handleAddTask = (e) => {
    e.preventDefault(); // Page refresh hone se rokne ke liye
    if (!inputValue.trim()) return; // Khali input ko add nahi karne denge

    const newTask = {
      id: Date.now(), // Unique ID future me update/delete karne ke liye
      text: inputValue,
      isCompleted: false, // Default incomplete rahega
    };

    setTasks([...tasks, newTask]); // Purane tasks me naya task append kiya
    setInputValue(''); // Input field saaf kar di
  };

  // 5. Function to Toggle Completion (Check/Uncheck)
  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map((task) => 
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    );
    setTasks(updatedTasks);
  };

  // 6. Function to Delete a Task
  const handleDeleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
  };

  return (
    <div className="todo-container">
      {/* Input Form */}
      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="todo-add-btn">Add</button>
      </form>

      {/* Tasks List */}
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks added yet. Start pitching!</p>
      ) : (
        <ul className="todo-list">
          {tasks.map((task) => (
            <li key={task.id} className={`todo-item ${task.isCompleted ? 'completed' : ''}`}>
              <div className="todo-text-group" onClick={() => handleToggleTask(task.id)}>
                <input 
                  type="checkbox" 
                  checked={task.isCompleted} 
                  readOnly 
                  className="todo-checkbox"
                />
                <span className="todo-text">{task.text}</span>
              </div>
              <button 
                onClick={() => handleDeleteTask(task.id)} 
                className="todo-delete-btn"
                title="Delete Task"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoManager;