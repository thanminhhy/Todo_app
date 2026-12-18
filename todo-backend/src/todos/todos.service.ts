import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entities/todo.entity.js';
import { CreateTodoDTO } from './dto/create-todo.dto.js';
import { UpdateTodoDTO } from './dto/update-todo.dto.js';

@Injectable()
export class TodosService {
  //The @InjectRepository(Todo) decorator is used to inject the repository for the Todo entity into the TodosService class.
  //You can then use this repository to perform database operations by creating an instance(todosRepository) of the Repository<Todo> inside the constructor of the TodosService class.
  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) {}
  async findAll(): Promise<Todo[]> {
    return this.todosRepository.find({
      order: { createdAt: 'desc' },
    });
  }

  async findOne(id: number): Promise<Todo | null> {
    const todo = await this.todosRepository.findOneBy({ id });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  async create(todo: CreateTodoDTO): Promise<Todo> {
    const newTodo = this.todosRepository.create(todo);
    return this.todosRepository.save(newTodo);
  }

  async update(id: number, todo: UpdateTodoDTO): Promise<Todo | null> {
    const existingTodo = await this.findOne(id);

    if (!existingTodo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    const updatedTodo = Object.assign(existingTodo, todo);

    return this.todosRepository.save(updatedTodo);
  }

  async remove(id: number) {
    const selectedTodo = await this.findOne(id);
    if (!selectedTodo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }
    return {
      message: 'Todo deleted successfully',
      data: this.todosRepository.remove(selectedTodo),
    };
  }
}
