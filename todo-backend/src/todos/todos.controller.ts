import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { TodosService } from './todos.service.js';
import { Todo } from './entities/todo.entity.js';
import { CreateTodoDTO } from './dto/create-todo.dto.js';
import { UpdateTodoDTO } from './dto/update-todo.dto.js';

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

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() todo: UpdateTodoDTO,
  ): Promise<Todo | null> {
    return this.todosService.update(id, todo);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    const deletedTodo = await this.todosService.remove(id);
    if (!deletedTodo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }

    return { message: 'Todo deleted successfully', data: deletedTodo };
  }
}
