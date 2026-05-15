class DeleteTodo {
    constructor(todoRepository) {
      this.todoRepository = todoRepository;
    }
  
    execute(id) {
      this.todoRepository.delete(id);
    }
  }
  
  export default DeleteTodo;