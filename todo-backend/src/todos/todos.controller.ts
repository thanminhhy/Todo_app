import { Controller, Get, Post, Body } from '@nestjs/common';
import { TodosService } from './todos.service.js';
import { Todo } from './entities/todo.entity.js';
import { CreateTodoDTO } from './dto/create-todo.dto.js';

@Controller('todos')
export class TodosController {
  // Initialize constructor with an instance of the TodosService class. This allows the controller to access the methods defined in the service.
  constructor(private readonly todosService: TodosService) {}
  @Get()
  async findAll(): Promise<Todo[]> {
    return this.todosService.findAll();
  }

  @Post()
  async create(@Body() todo: CreateTodoDTO): Promise<Todo> {
    return this.todosService.create(todo);
  }
}
