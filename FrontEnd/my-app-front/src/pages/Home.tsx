import { useState } from "react";
import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";
import type { Task } from "../types/task";

function Home() {
  const [filter, setFilter] = useState<Task["status"]>("todo");

  const tasks: Task[] = [
    { id: 1, title: "React öyrən", status: "todo" },
    { id: 2, title: "Tailwind yaz", status: "doing" },
    { id: 3, title: "Project planla", status: "todo" },
    { id: 4, title: "API qoş", status: "doing" },
    { id: 5, title: "UI dizayn et", status: "done" },
    { id: 6, title: "Bug fix et", status: "todo" },
    { id: 7, title: "Deploy et", status: "done" },
    { id: 8, title: "Test yaz", status: "doing" },
    { id: 9, title: "Dokumentasiya hazırla", status: "todo" },
    { id: 10, title: "Köhnə task sil", status: "deleted" },
    { id: 11, title: "Login səhifə yarat", status: "todo" },
    { id: 12, title: "Register form yaz", status: "doing" },
    { id: 13, title: "Dashboard qur", status: "done" },
    { id: 14, title: "Notification əlavə et", status: "todo" },
    { id: 15, title: "Dark mode yaz", status: "doing" }
  ];
  const filteredTasks = tasks.filter(task => task.status === filter);

  return (
    <div className="w-[80%] h-[90vh] bg-gray-400 rounded-2xl">
      <Navbar setFilter={setFilter} />
      <TaskList tasks={filteredTasks} status={filter} />
    </div>
  );
}

export default Home;