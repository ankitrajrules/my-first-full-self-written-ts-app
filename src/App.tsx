import { useState } from "react";

export const Status = {
  Done: "DONE",
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
} as const;

export type Status = (typeof Status)[keyof typeof Status];

type Priority = "high" | "medium" | "low";

interface Task {
  id: number
  title: string;
  description: string;
  priority: Priority;
  status: Status
  dueDate? : string | number
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function addTaskReact(task: Task) {
    setTasks([...tasks, task]);
  }

  function updateTaskStatusReact(key: Task["id"]): void {
    setTasks(prevTasks =>
      prevTasks.map(t =>
        t.id === key
          ? { ...t, status: Status.Done }
          : t
      )
    );
  }
  return (
    <div>
      <form onSubmit={(e) => {
          e.preventDefault();
          const newTask: Task = {
              id: Date.now(),
              title: (e.target as any).title.value,
              description: (e.target as any).description.value,
              priority: (e.target as any).priority.value as Priority,
              status: Status.Pending,
              dueDate: (e.target as any).dueDate.value || undefined
          };
          addTaskReact(newTask);

          // clear form
          (e.target as any).title.value = "";
          (e.target as any).description.value = "";
          (e.target as any).priority.value = "low";
          (e.target as any).dueDate.value = "";
      }}>
        <input type="text" name="title" placeholder="Title" required />
        <input type="text" name="description" placeholder="Description" required />
        <select name="priority" defaultValue="low">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" name="dueDate" />
        <button type="submit">Add Task</button>
      </form>
      {tasks.map(task => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>{task.priority}</p>
          <p>{task.status}</p>
          <button onClick={() => updateTaskStatusReact(task.id)}>Mark Done</button>
        </div>
      ))}
    </div>
  );
}

export default App;