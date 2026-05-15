class InMemoryTodoRepository {
    constructor() {
      this.todos = [];
    }
  
    add(todo) {
      this.todos.push(todo);
    }
  
    getAll() {
      return this.todos;
    }
  
    getById(id) {
      return this.todos.find((todo) => todo.id === id);
    }
  
    update(updatedTodo) {
      this.todos = this.todos.map((todo) =>
        todo.id === updatedTodo.id ? updatedTodo : todo
      );
    }
  
    delete(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id);
    }
  }
  
  export default InMemoryTodoRepository;