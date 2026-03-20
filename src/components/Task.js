import React from 'react';
import './css/Task.css';

function Task({ task, prev, next }) {
    const handleLeftClick = () => {
        if (task.columnId === 1) return;
        prev(task.id);
    };

    const handleRightClick = () => {
        if (task.columnId === 3) return;
        next(task.id);
    };

    return (
        <li className="task">
            <span className="task__name">{task.name}</span>

            <div className="task__actions">
                <button
                    className="task__button"
                    onClick={handleLeftClick}
                    disabled={task.columnId === 1}
                >
                    Left
                </button>
                <button
                    className="task__button"
                    onClick={handleRightClick}
                    disabled={task.columnId === 3}
                >
                    Right
                </button>
            </div>
        </li>
    );
}

export default Task;