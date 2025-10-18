import { useState } from "react";
import type { Task } from "../App";

interface AddTaskProps {
  addTask: (task: Task) => void;
}

export default function AddTask({ addTask }: AddTaskProps) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;

    const newTask: Task = {
      id: Date.now(),
      title,
      date,
      completed: false,
      priority,
    };
    addTask(newTask);
    setTitle("");
    setDate("");
  };

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task name..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as "high" | "medium" | "low")
        }
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit">+ Add Task</button>
    </form>
  );
}