import React from 'react';
import Column from '../components/Column';

export default function ({ columns, tasks, prev, next }) {
    return (
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            {columns.map(col => (
                <Column key={col.id} column={col} tasks={tasks} prev={prev} next={next} />
            ))}
        </div>
    )
}