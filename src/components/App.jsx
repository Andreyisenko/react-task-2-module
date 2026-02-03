import { useEffect, useState } from "react";
import "./App.css";
import TodoList from "./TodoList/TodoList";
import Counter from "./Counter/Counter";

function App() {
  // const [todos, setTodos] = useState([
  //   { id: 1, text: "Вивчити React", done: false },
  //   { id: 2, text: "Зробити домашку", done: false },
  //   { id: 3, text: "Прочитати документацію", done: false },
  // ]);
  const [todos, setTodos] = useState(() => {
    const saveArr = localStorage.getItem("arr-save");

    return saveArr
      ? JSON.parse(saveArr)
      : [
          { id: 1, text: "Вивчити React", done: false },
          { id: 2, text: "Зробити домашку", done: false },
          { id: 3, text: "Прочитати документацію", done: false },
        ];
  });

  useEffect(
    () => localStorage.setItem("arr-save", JSON.stringify(todos)),
    [todos],
  );

  function markAsDone(id) {
    return setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }
  // setTimeout(() => console.log(todos), 1000);

  return (
    <div>
      <h1>react-task-2-module</h1>
      <TodoList todos={todos} changeTask={markAsDone} />
      <Counter todos={todos} />
    </div>
  );
}

export default App;
