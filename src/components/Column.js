import React from 'react';
import Task from './Task';

export default function Column({ column, tasks, prev, next }) {
    console.log(tasks)
    const list = tasks.map(task => {
        if (column.id === task.columnId) {
            return (
                <Task task={task} prev={prev} next={next} />
            )
        }
    });

    return <div>
        <h2>{column.name}</h2>
        <ul>
            {list}
        </ul>
    </div>;
}