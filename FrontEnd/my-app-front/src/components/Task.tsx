import type {Task} from "../types/task";

type Props={
    task: Task
    index?: number
}

function Task({task, index}: Props) {
  return (
    <div className="w-full h-20 bg-green-950 rounded-2xl mb-4 flex items-center justify-between px-4">
      
      <div className="text-white w-[80%]">
        <p className="text-2xl">
          <strong>{index !== undefined ? index + 1 : ''}.</strong> {task.title}
        </p>
      </div>

      <div className="w-[20%] flex gap-3 justify-end">
        
        <button className="bg-orange-800 cursor-pointer active:scale-85 text-white px-4 py-2 rounded-lg transition duration-300 hover:bg-orange-600 hover:scale-105">
          Do
        </button>

        <button className="bg-red-900 cursor-pointer active:scale-85 text-white px-4 py-2 rounded-lg transition duration-300 hover:bg-red-700 hover:scale-105">
          Delete
        </button>

      </div>

    </div>
  );
}

export default Task;