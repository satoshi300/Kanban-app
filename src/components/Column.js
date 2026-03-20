import React from 'react';
import Task from './Task';
import './css/Column.css'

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

    return (
        <div className="column">
            <div className="column__header">
                <h2 className="column__title">{column.name}</h2>
                <p className="column__count">
                    {columnTasks.length} / {column.limit}
                </p>
            </div>

            <ul className="column__list">
                {columnTasks.map((task) => (
                    <Task key={task.id} task={task} prev={prev} next={next} />
                ))}
            </ul>
        </div>
    )
}