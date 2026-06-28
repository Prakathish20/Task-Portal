import "./App.css";
import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {

  const [refresh, setRefresh] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const refreshTasks = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container mt-5">

      <h1 className="text-center text-primary mb-4">
        TASK MANAGEMENT PORTAL
      </h1>

      <AddTask
    refreshTasks={refreshTasks}
    editTask={editTask}
    setEditTask={setEditTask}
/>

      <TaskList
    refresh={refresh}
    setEditTask={setEditTask}
/>

    </div>
  );
}

export default App;