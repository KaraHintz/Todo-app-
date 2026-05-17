import { describe, it, expect } from 'vitest';
   import CreateTodo from './CreateTodo';
   import InMemoryTodoRepository from '../../../data/repositories/InMemoryTodoRepository';

   describe('CreateTodo', () => {
     it('should create a new todo', () => {
       const repo = new InMemoryTodoRepository();
       const createTodo = new CreateTodo(repo);
       const todo = createTodo.execute('Test Todo');
       
       expect(todo).toBeDefined();
       expect(todo.title).toBe('Test Todo');
     });
   });