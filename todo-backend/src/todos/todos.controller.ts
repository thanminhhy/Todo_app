import { Controller, Get, Post, Body } from '@nestjs/common';
import { TodosService } from './todos.service.js';
import { Todo } from './entities/todo.entity.js';

@Controller('todos')
export class TodosController {
  // Initialize constructor with an instance of the TodosService class. This allows the controller to access the methods defined in the service.
  constructor(private readonly todosService: TodosService) {}
  @Get()
  async findAll(): Promise<Todo[]> {
    return this.todosService.findAll();
  }
}
