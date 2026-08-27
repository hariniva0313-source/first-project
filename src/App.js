import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home/Home";
import Tasks from "./pages/Tasks/Tasks";
import AddTask from "./pages/AddTask/AddTask";
import TaskDetails from "./pages/TaskDetails/TaskDetails";
import Progress from "./pages/Progress/Progress";
import initialTasks from "./data/tasks";
import "./App.css";

const STORAGE_KEY = "coursework.tasks";

function App() {
  // Lazy-init from localStorage so a refresh doesn't lose the student's data.
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialTasks;
    } catch (err) {
      console.error("Could not read saved tasks, using sample data.", err);
      return initialTasks;
    }
  });

  // Keep localStorage in sync whenever the task list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error("Could not save tasks to localStorage.", err);
    }
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: `t${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask.id;
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "completed" ? "pending" : "completed" }
          : task
      )
    );
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<AddTask onAdd={addTask} />} />
          <Route path="/dashboard" element={<Home tasks={tasks} onToggle={toggleStatus} />} />
          <Route
            path="/tasks"
            element={
              <Tasks tasks={tasks} onToggle={toggleStatus} onDelete={deleteTask} />
            }
          />
          <Route
            path="/edit/:id"
            element={<AddTask tasks={tasks} onUpdate={updateTask} isEditing />}
          />
          <Route
            path="/tasks/:id"
            element={
              <TaskDetails tasks={tasks} onToggle={toggleStatus} onDelete={deleteTask} />
            }
          />
          <Route path="/progress" element={<Progress tasks={tasks} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;