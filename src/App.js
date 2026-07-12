import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("all");

  // load from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tasks")) || [];
      setTasks(saved);
    } catch (err) {
      console.log("storage error");
    }
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // add or update task
  const handleSave = (task) => {
    if (editTask) {
      setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
      setEditTask(null);
    } else {
      setTasks([
        ...tasks,
        { ...task, id: Date.now(), completed: false }
      ]);
    }
  };

  // delete task
  const handleDelete = (id) => {
    if (window.confirm("Delete this task?")) {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  // toggle complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // filter
  const filteredTasks = tasks.filter((t) => {
    if (filter === "done") return t.completed;
    if (filter === "active") return !t.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>📝 To-Do App</h1>

      <TaskForm onSave={handleSave} editTask={editTask} />

      {/* filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("done")}>Done</button>
      </div>

      <TaskList
        tasks={filteredTasks}
        onDelete={handleDelete}
        onEdit={setEditTask}
        onToggle={toggleComplete}
      />
    </div>
  );
}

export default App;