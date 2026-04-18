import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";

function Home() {
  return (
    <div className="w-[80%] h-[90vh] bg-gray-400 rounded-2xl">
      <Navbar />
      <TaskList />
    </div>
  );
}

export default Home;