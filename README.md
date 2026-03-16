![React Kanban Board](./src/images/Screenshot.png)

# React Kanban Board

This project is a simple Kanban board built with React.  
The application allows users to manage tasks across different workflow stages using a Kanban methodology. Tasks can be created, moved between columns and stored in the browser using localStorage.

The goal of this project was to practice working with React hooks, component composition, state management and persistent storage using localStorage.


&nbsp;

---

## 🚀 Main Features

- Kanban board with multiple workflow columns
- creating new tasks using a form
- moving tasks between columns
- column task limits
- saving tasks in localStorage
- restoring tasks after page refresh
- dynamic rendering of tasks with React

&nbsp;

---

## 💡 Technologies

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Webpack](https://img.shields.io/badge/webpack-%238DD6F9.svg?style=for-the-badge&logo=webpack&logoColor=black)

&nbsp;

---

## 🔗 See also

Are you interested in **JavaScript and Frontend Development**?  
See my other projects on my GitHub profile [here](https://github.com/satoshi300).

&nbsp;

---

## 💿 Installation

The project was created using **Create React App**.

1. Clone or download the repository
2. Install dependencies:

```bash
npm install
```
3. Run webpack development server:

```bash
npm run start
```

&nbsp;

---

## 🤔 Solutions provided in the project

### 1. Saving and loading tasks from localStorage when the application starts.

```javascript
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
```

### 2. Updating localStorage whenever tasks state changes.

This ensures that all task changes persist between page refreshes.

```javascript
useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);
```
### 3. Issue | Solution

| Issue                        | Solution                              |
| ---------------------------- | ------------------------------------- |
| saving application data      | used localStorage                     |
| moving tasks between columns | updated columnId value                |
| column task limits           | checked number of tasks before moving |
| adding new tasks             | created TaskForm component            |
| rendering tasks              | used .map() to render Task components |


### 4. Rendering columns dynamically using .map().

This makes the board flexible and easy to extend with more columns.

```javascript
{columns.map(col => (
    <Column key={col.id} column={col} tasks={tasks} prev={prev} next={next} />
))}
```

### 5. Each task can move left or right between workflow stages.

This structure allows users to view meeting details and remove meetings from the list.

```javascript
<li>
{task.name}
<button onClick={handleLeftClick} disabled={task.columnId === 1}>Left</button>
<button onClick={handleRightClick} disabled={task.columnId === 3}>Right</button>
</li>
```
&nbsp;

---


## 💭 Conclusions for future projects

This project helped me better understand how to build interactive applications using React Hooks and component-based architecture.

While implementing the Kanban board I practiced managing application state with useState, updating data using immutable patterns and synchronizing application data with localStorage.

The project also helped me understand how tasks can move between different workflow stages and how column limits can be enforced within the application logic.

In future projects I would like to improve:

- implementing drag-and-drop task movement
- splitting logic into custom hooks
- improving UI styling and layout
- adding task editing functionality
- supporting multiple users
- replacing localStorage with a real backend database

#### This is the first issue:

Moving tasks between columns by updating the columnId.

```javascript
function changeNextColumnId(taskId) {
    setTasks(tasks => {
        return tasks.map(t => {
            if (t.id === taskId) {
                return { ...t, columnId: t.columnId + 1 };
            }
            return { ...t };
        });
    });
}
```
#### This is the second issue:

Checking column limits before moving tasks.

```javascript
if (taskInColumn(nextColumnId, tasks) >= nextColumn.limit) {
    return t;
}
```

This prevents users from exceeding the allowed number of tasks in each column.

&nbsp;

---

## 🙋‍♂️ Feel free to contact me
If you like the project or have suggestions – feel free to reach out via [GitHub](https://github.com/satoshi300) or [LinkedIn](https://www.linkedin.com/in/michal-wasiak-457a5331/).


&nbsp;

---

## 👏 Thanks / Special thanks / Credits
Thanks to my [Mentor - devmentor.pl](https://devmentor.pl/) – for providing me with this task and for code review.