import React, { useEffect, useState } from "react";
import API from "../services/api";

function TaskList({ refresh, setEditTask }) {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    useEffect(() => {

        API.get("/tasks")
            .then((response) => {
                setTasks(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, [refresh]);

    const deleteTask = async (id) => {

    try {

        await API.delete(`/tasks/${id}`);

        setTasks(tasks.filter(task => task.id !== id));

    } catch (error) {

        console.log(error);

    }

};

const completeTask = async (task) => {

    try {

        await API.put(`/tasks/${task.id}`, {
            title: task.title,
            description: task.description,
            status: "Completed"
        });

        setTasks(
            tasks.map((t) =>
                t.id === task.id
                    ? { ...t, status: "Completed" }
                    : t
            )
        );

    } catch (error) {
        console.log(error);
    }

};

    return (
         <div>

        <div className="row mb-4">

    <div className="col-md-4">
        <div className="card dashboard-card text-center shadow border-0 bg-primary text-white">
            <div className="card-body">
    <i className="bi bi-list-task display-4"></i>
    <h2>{tasks.length}</h2>
    <h5>Total Tasks</h5>
</div>
        </div>
    </div>

    <div className="col-md-4">
        <div className="card dashboard-card text-center shadow border-0 bg-warning">
            <div className="card-body">
    <i className="bi bi-hourglass-split display-4"></i>
    <h2>
        {tasks.filter(task => task.status === "Pending").length}
    </h2>
    <h5>Pending</h5>
</div>
        </div>
    </div>

    <div className="col-md-4">
       <div className="card dashboard-card text-center shadow border-0 bg-success text-white">
            <div className="card-body">
    <i className="bi bi-check-circle-fill display-4"></i>
    <h2>
        {tasks.filter(task => task.status === "Completed").length}
    </h2>
    <h5>Completed</h5>
</div>
        </div>
    </div>

</div>
<div className="mb-3">
    <input
        type="text"
        className="form-control"
        placeholder="🔍 Search Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />
</div>
<div className="mb-3">

    <button
        className={`btn me-2 ${filter === "All" ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => setFilter("All")}
    >
        All
    </button>

    <button
        className={`btn me-2 ${filter === "Pending" ? "btn-warning" : "btn-outline-warning"}`}
        onClick={() => setFilter("Pending")}
    >
        Pending
    </button>

    <button
        className={`btn ${filter === "Completed" ? "btn-success" : "btn-outline-success"}`}
        onClick={() => setFilter("Completed")}
    >
        Completed
    </button>

</div>
<h2 className="mb-4 text-primary fw-bold">
    TASK LIST
</h2>

        {
tasks
    .filter((task) => {

    const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
        filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;

})
    .map((task) => (

            <div className="card mb-3 shadow-sm" key={task.id}>

                <div className="card-body">

                    <h4 className="card-title">{task.title}</h4>

                    <p className="card-text">
                        {task.description}
                    </p>

                   <div className="d-flex justify-content-between align-items-center mt-3">

    <span
        className={`badge ${
            task.status === "Completed"
                ? "bg-success"
                : "bg-warning text-dark"
        }`}
    >
        {task.status}
    </span>

    <div>

    <button
    className="btn btn-warning btn-sm me-2"
    onClick={() => setEditTask(task)}
>
    Edit
</button>

    {task.status !== "Completed" && (
        <button
            className="btn btn-success btn-sm me-2"
            onClick={() => completeTask(task)}
        >
            Complete
        </button>
    )}

    <button
        className="btn btn-danger btn-sm"
        onClick={() => deleteTask(task.id)}
    >
        Delete
    </button>

</div>

</div>

                </div>

            </div>

        ))
        }

    </div>
    );

}

export default TaskList;