import { Injectable } from '@nestjs/common';
import { db } from './prisma/db.js';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable()
export class TasksService {
  create(dto: { title: string; completed?: boolean }): Promise<Task> {
    return db.orm.public.Task.create({
      title: dto.title,
      completed: dto.completed ?? false,
    });
  }

  async findAll(): Promise<Task[]> {
    return db.orm.public.Task.select('id', 'title', 'completed').all();
  }

  findOne(id: number): Promise<Task | null> {
    return db.orm.public.Task.first({ id });
  }
}
