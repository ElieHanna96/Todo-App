import { type Task } from "../App";

interface TaskItemProps {
  task: Task;
  toggleComplete: (id: number) => void;
}

export default function TaskItem({ task, toggleComplete }: TaskItemProps) {
  const color =
    task.priority === "high"
      ? "red"
      : task.priority === "medium"
      ? "orange"
      : "green";

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
      />
      <span className={task.completed ? "done" : ""}>{task.title}</span>
      <span className="date">{new Date(task.date).toDateString()}</span>
      <span className="priority" style={{ backgroundColor: color }}></span>
    </li>
  );
}