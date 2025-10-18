import { type Task } from "../App";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  toggleComplete: (id: number) => void;
}

export default function TaskList({ tasks, toggleComplete }: TaskListProps) {
  if (tasks.length === 0) return <p>No tasks found.</p>;

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} toggleComplete={toggleComplete} />
      ))}
    </ul>
  );
}