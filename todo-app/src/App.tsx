import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import "./App.css";

export interface Task {
  id: number;
  title: string;
  date: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"today" | "pending" | "overdue">("today");

  const addTask = (task: Task) => setTasks((prev) => [...prev, task]);



  
  const toggleComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const today = new Date().toDateString();

  const filteredTasks = tasks.filter((t) => {
    const taskDate = new Date(t.date).toDateString();
    if (filter === "today") return taskDate === today;
    if (filter === "pending") return new Date(t.date) > new Date();
    if (filter === "overdue") return new Date(t.date) < new Date();
    return true;
  });

  return (
    <div className="app">
      <h1>Todo App</h1>

      <div className="tabs">
        <button
          className={filter === "today" ? "active" : ""}
          onClick={() => setFilter("today")}
        >
          Today
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={filter === "overdue" ? "active" : ""}
          onClick={() => setFilter("overdue")}
        >
          Overdue
        </button>
      </div>

      <AddTask addTask={addTask} />

      <h2>Tasks</h2>
      <TaskList tasks={filteredTasks} toggleComplete={toggleComplete} />
    </div>
  );
}

export default App;