import React from "react";

function Task({ task, prev, next }) {

    const handleLeftClick = () => {
        console.log('Klikam w lewo', task.columnId)
        if (task.columnId === 1) return;
        prev(task.id);

        //tutaj dodac if jesli jest ===1 to nie odejmowac zwrocic
    }
    const handleRightClick = () => {
        console.log('Klikam w prawo')
        if (task.columnId === 3) return;

        next(task.id);
    }
    return <li>
        {task.name}
        <button onClick={handleLeftClick} disabled={task.columnId === 1}> Left </button><button onClick={handleRightClick} disabled={task.columnId === 3}> Right </button>
    </li>

}

export default Task;