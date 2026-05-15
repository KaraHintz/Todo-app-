import React, { useEffect } from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ todoManager }) => {
  return (
    <div className="todo-list">
      {todoManager.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} todoManager={todoManager} />
      ))}
    </div>
  );
};

export default TodoList;