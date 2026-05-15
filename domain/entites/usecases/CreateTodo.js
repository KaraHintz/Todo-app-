import Todo from '../entites/Todo';

class CreateTodo {
  constructor(todoRepository) {
    this.todoRepository = todoRepository;
  }

  execute(title) {
    const id = Date.now(); // Simple ID generation
    const todo = new Todo(id, title);
    this.todoRepository.add(todo);
    return todo;
  }
}

export default CreateTodo;