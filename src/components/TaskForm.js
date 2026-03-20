import React, { useState } from "react";
import './css/TaskForm.css';


function TaskForm({ addTask }) {
    const [taskName, setTaskName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedTask = taskName.trim();
        if (!trimmedTask) return;
        addTask(trimmedTask);
        setTaskName("");
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                className="task-form__input"
                type="text"
                placeholder="Enter task name"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
            />
            <button className="task-form__button" type="submit">
                Add task
            </button>
        </form>
    )
}

export default TaskForm;