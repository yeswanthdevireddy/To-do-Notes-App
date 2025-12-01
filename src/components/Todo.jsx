import { useState, useEffect } from "react";
import "./Todo.css";


export default function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/todo")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  function addTodo() {
    if (!task.trim()) return;

    const newTodo = { id: Date.now(), task };
    setTodos([...todos, newTodo]);

    fetch("http://localhost:8080/api/todo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo)
    });

    setTask("");
  }

  return (
    <div className="todo-box">
      <h2>📝 To-Do List</h2>

      <input
        value={task}
        placeholder="Enter a task..."
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTodo} className="btn">Add Task</button>

      <ul className="todo-list">
        {todos.map(t => (
          <li key={t.id}>{t.task}</li>
        ))}
      </ul>
    </div>
  );
}
