class UpdateTodo {
    constructor(todoRepository) {
      this.todoRepository = todoRepository;
    }
  
    execute(id, updatedData) {
      const todo = this.todoRepository.getById(id);
      if (todo) {
        Object.assign(todo, updatedData);
        this.todoRepository.update(todo);
      }
      return todo;
    }
  }
  
  export default UpdateTodo;