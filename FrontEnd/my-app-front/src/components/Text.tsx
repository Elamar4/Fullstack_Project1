import { useState } from "react";

type Props = {
  onAdd: (title: string) => void;
};

function Text({ onAdd }: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="bg-green-400 rounded-xl h-[10%] w-[90%] mx-auto flex items-center px-4 justify-between">
      
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-[80%] bg-transparent border-none focus:outline-none text-cyan-950 text-2xl font-bold"
        placeholder="Add a task..."
      />

      <button
        onClick={() => {
          if (value.trim() !== "") {
            onAdd(value);
            setValue("");
          }
        }}
        className="bg-blue-950 text-white cursor-pointer active:scale-85 px-4 py-2 rounded-lg ml-4 w-[20%] hover:bg-red-700 transition duration-300"
      >
        Add
      </button>

    </div>
  );
}

export default Text;