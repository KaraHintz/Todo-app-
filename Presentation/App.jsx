import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import useManageTodos from "./hooks/useManageTodos";

const App = () => {
  const todoManager = useManageTodos();

  return (
    <div className="app">
      <h1>To-Do App</h1>
      <TodoForm onSubmit={todoManager.handleAddTodo} />
      <TodoList todoManager={todoManager} />
    </div>
  );
};

export default App;