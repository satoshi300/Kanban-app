// ./src/components/App.js
import React, { useState } from 'react';
import Board from './Board';

export default function App() {
    const [columns] = useState([
        { id: 1, name: 'Pending' },
        { id: 2, name: 'Doing' },
        { id: 3, name: 'Done' },
    ]);

    const [tasks] = useState([
        { id: 1, name: 'Task 1', columnId: 1 },
        { id: 2, name: 'Task 2', columnId: 1 },
        { id: 3, name: 'Task 3', columnId: 2 },
    ]);

    return (
        <div>
            <h1>Kanban Board</h1>
            <Board columns={columns} tasks={tasks} />
        </div>
    )
};
