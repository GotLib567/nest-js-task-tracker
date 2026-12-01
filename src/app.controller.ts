import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { TasksService, Task } from './app.service.js';

export class CreateTaskDto {
  title: string;
  completed?: boolean;
}

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getTasks(@Session() session: UserSession): Promise<Task[]> {
    return this.tasksService.findAll(session.user.id);
  }

  @Get(':id')
  getTaskById(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Task | null> {
    return this.tasksService.findOne(session.user.id, id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Session() session: UserSession,
    @Body() dto: { title: string; completed?: boolean },
  ): Promise<Task> {
    return this.tasksService.create(session.user.id, dto);
  }
}
