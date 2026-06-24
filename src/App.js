import "./styles.css";
import { useState } from "react";
export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [todoList, setTodoList] = useState([]);

  const handleAddTask = () => {
    if (!inputValue.trim()) return;
    setTodoList([
      ...todoList,
      {
        id: Date.now(),
        task: inputValue,
        completed: false,
      },
    ]);
  };

  const handleDeleteTask = (id) => {
    setTodoList(todoList.filter((todo) => todo.id !== id));
  };
  const handleCheckMark = (id) => {
    const updateTodo = todoList.map((todo) => {
      if (todo.id === id) {
        todo.completed = !todo.completed;
      }
      return todo;
    });
    setTodoList(updateTodo);
  };
  return (
    <div className="App">
      <div className="input-controls">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={handleAddTask}>Add </button>
      </div>
      <ul>
        {todoList.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleCheckMark(todo.id)}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.task}{" "}
            </span>
            <button onClick={() => handleDeleteTask(todo.id)}>Delete</button>{" "}
          </li>
        ))}
      </ul>
    </div>
  );
}
