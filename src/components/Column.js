import React from 'react';
import Task from './Task';

export default function Column({ column, tasks, prev, next }) {
    console.log(tasks)
    
    const columnTasks = tasks.filter(task => task.columnId === column.id);
    const list = tasks.map(task => {
        if (column.id === task.columnId) {
            return (
                <Task key={task.id} task={task} prev={prev} next={next} />
            )
        }
    });

    return <div style={{ minWidth: 240, border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
        <h2>{column.name}</h2>
        <p>{columnTasks.length} / {column.limit}</p>
        <ul >
            {list}
        </ul>
    </div>;
}