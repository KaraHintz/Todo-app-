import { useState, useEffect } from 'react';
import CreateTodo from '../../domain/usecases/CreateTodo';
import GetTodos from '../../domain/usecases/GetTodos';
import UpdateTodo from '../../domain/usecases/UpdateTodo';
import DeleteTodo from '../../domain/usecases/DeleteTodo';
import InMemoryTodoRepository from '../../data/repositories/InMemoryTodoRepository';

const todoRepository = new InMemoryTodoRepository();
const createTodo = new CreateTodo(todoRepository);
const getTodos = new GetTodos(todoRepository);
const updateTodo = new UpdateTodo(todoRepository);
const deleteTodo = new DeleteTodo(todoRepository);

const useManageTodos = () => {
  const [todos, setTodos] = useState([]);

  // Fetch todos on mount
  useEffect(() => {
    setTodos(getTodos.execute());
  }, []);

  const refreshTodos = () => setTodos([...getTodos.execute()]);

  const runMutation = (mutation) => {
    mutation();
    refreshTodos();
  };

  const handleAddTodo = (title) => runMutation(() => createTodo.execute(title));
  const handleUpdateTodo = (id, updatedData) => runMutation(() => updateTodo.execute(id, updatedData));
  const handleDeleteTodo = (id) => runMutation(() => deleteTodo.execute(id));

  return {
    todos,
    handleAddTodo,
    handleUpdateTodo,
    handleDeleteTodo,
  };
};

export default useManageTodos;