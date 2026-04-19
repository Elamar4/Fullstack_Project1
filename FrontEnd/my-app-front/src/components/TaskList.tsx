import Text from "./Text";
import type { Task as TaskType } from "../types/task";
import * as TaskModule from "./Task";

type Props = {
  tasks: TaskType[];
  status: TaskType["status"];
};
function TaskList({ tasks, status }: Props) {

  return (
    <div className="w-[95%] h-[80%] bg-blue-900 mx-auto flex flex-col items-center justify-center mt-12 rounded-3xl shadow-2xl px-4">

      { (status==="todo"? <Text /> : null )}

      <div className="w-full h-[80%]  bg-gray-400 mt-4 rounded-2xl p-4 overflow-y-auto [scrollbar-width:none] ">
        {tasks.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <p className="text-2xl text-gray-700 font-semibold">No tasks to display</p>
          </div>
        ) : (
          tasks.map((task, index) => <TaskModule.default key={task.id} task={task} index={index} />)
        )}     
      </div>
    </div>
  );
}

export default TaskList;