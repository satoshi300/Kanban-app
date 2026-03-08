// ./src/components/App.js
import React, { useState } from 'react';
import Board from './Board';
import TaskForm from './TaskForm';


export default function App() {
    const [columns] = useState([
        { id: 1, name: 'Pending' },
        { id: 2, name: 'Doing' },
        { id: 3, name: 'Done' },
    ]);

    const [tasks, setTasks] = useState([
        { id: 1, name: 'Task 1', columnId: 1 },
        { id: 2, name: 'Task 2', columnId: 1 },
        { id: 3, name: 'Task 3', columnId: 2 },
    ]);

    function changePrevColumnId(taskId) {
        setTasks(tasks => {
            // const newTasks = { ...tasks }
            return tasks.map(t => {
                if (t.id === taskId) {
                    return { ...t, columnId: t.columnId - 1 }
                }
                return { ...t }
            })
        })
    }

    function addTask(name) {
        const newTask = {
            id: Date.now(),
            name,
            columnId: 1
        };
        setTasks(tasks => [...tasks, newTask]);
    }

    function changeNextColumnId(taskId) {
        setTasks(tasks => {
            return tasks.map(t => {
                if (t.id === taskId) {
                    return { ...t, columnId: t.columnId + 1 }
                }
                return { ...t }
            })
        })
    }

    return (
        <div>
            <h1>Kanban Board</h1>
            <TaskForm addTask={addTask} />

            <Board columns={columns} tasks={tasks} prev={changePrevColumnId} next={changeNextColumnId} />
        </div>
    )
};
