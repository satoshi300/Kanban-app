import React, { useState } from "react";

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
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter task name" value={taskName} onChange={(e) => setTaskName(e.target.value)} />
            <button type="submit">Add task</button>
        </form>
    )
}

export default TaskForm;