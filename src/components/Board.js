import React from 'react';
import Column from '../components/Column';

export default function ({ columns, tasks }) {
    return (
        <div>
            {columns.map(col => (
                <Column key={col.id} column={col} tasks={tasks} />
            ))}
        </div>
    )
}