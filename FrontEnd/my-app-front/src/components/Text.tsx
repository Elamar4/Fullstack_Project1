function Text() {
  return (
    <div className="bg-green-400 rounded-xl h-[10%] w-[90%] mx-auto flex items-center px-4 justify-between">
      <input type="text" className="w-[80%] bg-transparent border-none focus:outline-none text-cyan-950 text-2xl font-bold placeholder:text-cyan-700-900" placeholder="Add a task..." />
      <button className="bg-blue-950 text-white cursor-pointer active:scale-85 px-4 py-2 rounded-lg ml-4 w-[20%] hover:bg-red-700 transition duration-300">Add</button>
    </div>
  )
}

export default Text
