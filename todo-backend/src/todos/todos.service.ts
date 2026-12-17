import { Injectable } from '@nestjs/common';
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
    return this.todosRepository.find();
  }

  async findOne(id: number): Promise<Todo | null> {
    return this.todosRepository.findOneBy({ id });
  }

  async create(todo: CreateTodoDTO): Promise<Todo> {
    const newTodo = this.todosRepository.create(todo);
    return this.todosRepository.save(newTodo);
  }

  async update(id: number, todo: UpdateTodoDTO): Promise<Todo | null> {
    const existingTodo = await this.todosRepository.findOneBy({ id });

    if (!existingTodo) {
      return null;
    }

    const updatedTodo = Object.assign(existingTodo, todo);

    return this.todosRepository.save(updatedTodo);
  }
}
