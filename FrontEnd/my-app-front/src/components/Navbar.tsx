import type { Task } from "../types/task";

type Props = {
  setFilter: (filter: Task["status"]) => void;
};

function Navbar({ setFilter }: Props) {


  return (
    <div className="flex justify-evenly items-center bg-blue-950 w-[90%] h-[10%] rounded-3xl mt-4 mx-auto p-2 shadow-xl">

      <button onClick={() => setFilter("todo")} className="cursor-pointer px-6 py-2 rounded-2xl bg-amber-500 text-white text-xl font-semibold shadow-md hover:bg-amber-600 hover:scale-105 active:scale-65 transition duration-200">
        To do
      </button>

      <button onClick={() => setFilter("doing")} className="cursor-pointer px-6 py-2 rounded-2xl text-white text-xl font-semibold hover:bg-blue-800 hover:scale-105 active:scale-65 transition duration-200">
        Doing
      </button>

      <button onClick={() => setFilter("done")} className="cursor-pointer px-6 py-2 rounded-2xl text-white text-xl font-semibold hover:bg-blue-800 hover:scale-105 active:scale-65 transition duration-200">
        Done
      </button>

      <button onClick={() => setFilter("deleted")} className="cursor-pointer px-6 py-2 rounded-2xl text-white text-xl font-semibold hover:bg-red-600 hover:scale-105 active:scale-65  transition duration-200">
        Deleted
      </button>

    </div>
  )
}

export default Navbar