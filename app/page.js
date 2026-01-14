"use client";


import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/Tasklist";

const Main = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = ({ title, notes, dueDate }) => {
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(),
      title,
      notes,
      dueDate,
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const remainingTasks = tasks.filter((t) => !t.completed).length;

  return (
    <div style={{ padding: "24px", maxWidth: "600px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
      <Header />
      <div style={{ marginBottom: "16px", fontWeight: "500", color: "#555" }}>
        {remainingTasks} task{remainingTasks !== 1 ? "s" : ""} remaining
      </div>
      <TaskInput onAddTask={addTask} />
      <TaskList tasks={tasks} deleteTask={deleteTask} toggleComplete={toggleComplete} />
    </div>
  );
};

export default Main;
