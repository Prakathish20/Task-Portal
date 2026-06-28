import React, { useState, useEffect } from "react";
import API from "../services/api";
import { toast } from "react-toastify";
function AddTask({ refreshTasks, editTask, setEditTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");

    useEffect(() => {

    if (editTask) {

        setTitle(editTask.title);
        setDescription(editTask.description);
        setStatus(editTask.status);

    }

}, [editTask]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editTask) {

    await API.put(`/tasks/${editTask.id}`, {
        title,
        description,
        status
    });

   toast.info("Task Updated Successfully");

    setEditTask(null);

} else {

    await API.post("/tasks", {
        title,
        description,
        status
    });

   toast.success("Task Added Successfully");

}

setTitle("");
setDescription("");
setStatus("Pending");

refreshTasks();

        } catch (error) {
            console.log(error);
        }
    };

    return (

        <div className="card mb-4 shadow">

            <div className="card-body">

                <h3>Add New Task</h3>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Task Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <textarea
                            className="form-control"
                            placeholder="Enter Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div className="mb-3">
                        <select
                            className="form-select"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option>Pending</option>
                            <option>Completed</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        {editTask ? "Update Task" : "Add Task"}
                    </button>

                </form>

            </div>

        </div>

    );
}

export default AddTask;