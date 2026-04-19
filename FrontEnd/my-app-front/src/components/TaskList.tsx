import Task from "./Task";
import Text from "./Text";

function TaskList() {
  return (
    <div className="w-[95%] h-[80%] bg-blue-900 mx-auto flex flex-col items-center justify-center mt-12 rounded-3xl shadow-2xl px-4">
      
      <Text />

      <div className="w-full h-[80%]  bg-gray-400 mt-4 rounded-2xl p-4 overflow-y-auto [scrollbar-width:none] ">
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
        <Task />
      </div>

    </div>
  );
}

export default TaskList;