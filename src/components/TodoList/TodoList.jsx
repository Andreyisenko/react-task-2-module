import React from "react";
import css from "./TodoList.module.css";
import clsx from "clsx";
const TodoList = ({ todos = [], changeTask }) => {
  return (
    <div>
      <h2>TodoList</h2>
      <ul className={clsx(css.list)}>
        {todos.map((item) => (
          <li
            className={clsx(css.listItems, { [css.listItem]: item.done })}
            key={item.id}
          >
            {item.text}{" "}
            <button onClick={() => changeTask(item.id)}>
              {item.done ? "Треба виконати" : "Виконано"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
