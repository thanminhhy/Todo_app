import { Controller, Get } from '@nestjs/common';
import { Request } from '@nestjs/platform-express';

@Controller('todos')
export class TodosController {
  @Get()
  findAll(@Req() request: Request): string {
    return 'This action returns all todos list';
  }
}
