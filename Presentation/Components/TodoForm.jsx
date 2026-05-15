import React, { useState } from "react";

const TodoForm = ({ initialTitle = '', onSubmit, isEdit = false }) => {
  const [title, setTitle] = useState(initialTitle);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a new to-do"
        required
      />
      <button type="submit">{isEdit ? "Save" : "Add"}</button>
    </form>
  );
};

export default TodoForm;