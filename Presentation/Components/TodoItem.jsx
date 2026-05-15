import React, { useState } from "react";
import TodoForm from "./TodoForm";

const TodoItem = ({ todo, todoManager }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (title) => {
    todoManager.handleUpdateTodo(todo.id, { title });
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <TodoForm onSubmit={handleUpdate} initialTitle={todo.title}  isEdit={true} />
      ) : (
        <>
          <span>{todo.title}</span>
          <div>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => todoManager.handleDeleteTodo(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;