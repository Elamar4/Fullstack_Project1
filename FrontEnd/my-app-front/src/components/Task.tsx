import type { Task } from "../types/task";
import type { Task as TaskType } from "../types/task";

export type Props = {
  task: TaskType;
  index?: number;
  onChangeStatus: (id: number, status: TaskType["status"]) => void;
};

function Task({ task, index, onChangeStatus }: Props) {
  return (
    <div className="w-full h-20 bg-green-950 rounded-2xl mb-4 flex items-center justify-between px-4">

      <div className="text-white w-[80%]">
        <p className="text-2xl">
          <strong>{index !== undefined ? index + 1 : ""}.</strong> {task.title}
        </p>
      </div>

      <div className="w-[20%] flex gap-3 justify-end">

        {task.status !== "done" && task.status !== "deleted" && (
          <button
            onClick={() =>
              onChangeStatus(
                task.id,
                task.status === "todo" ? "doing" : "done"
              )
            }
            className="bg-orange-800 cursor-pointer active:scale-85 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
          >
            {task.status === "todo" ? "Start" : "Done"}
          </button>
        )}

        <button
          onClick={() => onChangeStatus(task.id, "deleted")}
          className="bg-red-900 cursor-pointer active:scale-85 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default Task;