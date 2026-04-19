import * as TaskModule from "./Task";
import Text from "./Text";
import type { Task as TaskType } from "../types/task";

const Task = TaskModule.default;

type Props = {
  tasks: TaskType[];
  status: TaskType["status"];
  onChangeStatus: (id: number, status: TaskType["status"]) => void;
  onAdd: (title: string) => void;
};

function TaskList({ tasks, status, onChangeStatus, onAdd }: Props) {
  return (
    <div className="w-[95%] h-[80%] bg-blue-900 mx-auto flex flex-col items-center justify-center mt-12 rounded-3xl shadow-2xl px-4">

      {status === "todo" && <Text onAdd={onAdd} />}

      <div className="w-full h-[80%] bg-gray-400 mt-4 rounded-2xl p-4 overflow-y-auto [scrollbar-width:none]">

        {tasks.length === 0 ? (
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-2xl text-gray-700 font-semibold">
              No tasks to display
            </p>
          </div>
        ) : (
          tasks.map((task, index) => (
            <Task
              key={task.id}
              task={task}
              index={index}
              onChangeStatus={onChangeStatus}
            />
          ))
        )}

      </div>
    </div>
  );
}

export default TaskList;