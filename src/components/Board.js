import React from 'react';
import Column from '../components/Column';
import './css/Board.css'

export default function ({ columns, tasks, prev, next }) {
    return (
        <div className="board">
            {columns.map(col => (
                <Column key={col.id} column={col} tasks={tasks} prev={prev} next={next} />
            ))}
        </div>
    )
}