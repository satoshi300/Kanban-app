// ./src/components/App.js
import React, { useState, useEffect } from 'react';
import Board from './Board';
import TaskForm from './TaskForm';


export default function App() {
    const [columns] = useState([
        { id: 1, name: 'Pending', limit: 4 },
        { id: 2, name: 'Doing', limit: 3 },
        { id: 3, name: 'Done', limit: 2 },
    ]);




    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');

        if (savedTasks) {
            return JSON.parse(savedTasks);
        }

        return [
            { id: 1, name: 'Task 1', columnId: 1 },
            { id: 2, name: 'Task 2', columnId: 1 },
            { id: 3, name: 'Task 3', columnId: 2 },
        ];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);



    function addTask(name) {
        const pendingColumn = columns.find(c => c.id === 1);

        if (taskInColumn(1) >= pendingColumn.limit) {
            alert('Pending column is full')
            return;
        }

        const newTask = {
            id: Date.now(),
            name,
            columnId: 1
        };
        setTasks(tasks => [...tasks, newTask]);
    }

    function changePrevColumnId(taskId) {
        setTasks(tasks => {
            return tasks.map(t => {
                if (t.id === taskId) {
                    const prevColumnId = t.columnId - 1;
                    const prevColumn = columns.find(c => c.id === prevColumnId);

                    if (!prevColumn) return t;

                    if (taskInColumn(prevColumnId, tasks) >= prevColumn.limit) {
                        return t;
                    }

                    return { ...t, columnId: prevColumnId };
                }

                return { ...t };
            });
        });
        // setTasks(tasks => {
        //     // const newTasks = { ...tasks }
        //     return tasks.map(t => {
        //         if (t.id === taskId) {

        //             return { ...t, columnId: t.columnId - 1 }
        //         }
        //         return { ...t }
        //     })
        // })
    }

    function taskInColumn(columnId, taskList = tasks) {
        return taskList.filter(t => t.columnId === columnId).length;
    }

    function changeNextColumnId(taskId) {
        setTasks(tasks => {
            return tasks.map(t => {
                if (t.id === taskId) {
                    const nextColumnId = t.columnId + 1;
                    const nextColumn = columns.find(c => c.id === nextColumnId);

                    if (!nextColumn) return t;

                    if (taskInColumn(nextColumnId, tasks) >= nextColumn.limit) {
                        return t;
                    }

                    return { ...t, columnId: nextColumnId };
                }

                return { ...t };
            });
        });
        // setTasks(tasks => {
        //     return tasks.map(t => {
        //         if (t.id === taskId) {
        //             return { ...t, columnId: t.columnId + 1 }
        //         }
        //         return { ...t }
        //     })
        // })
    }

    return (
        <div>
            <h1>Kanban Board</h1>
            <TaskForm addTask={addTask} />

            <Board columns={columns} tasks={tasks} prev={changePrevColumnId} next={changeNextColumnId} />
        </div>
    )
};
