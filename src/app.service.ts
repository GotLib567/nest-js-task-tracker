import { Injectable } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable()
export class TasksService {
  private readonly tasks: Task[] = [];
  private nextId = 1;

  create(dto: { title: string; completed?: boolean }): Task {
    const task: Task = {
      id: this.nextId++,
      title: dto.title,
      completed: dto.completed ?? false,
    };
    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  findOne(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }
}
