import { Injectable } from '@nestjs/common';
import { db } from './prisma/db.js';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  userId: string;
}

@Injectable()
export class TasksService {
  create(
    userId: string,
    dto: { title: string; completed?: boolean },
  ): Promise<Task> {
    return db.orm.public.Task.create({
      title: dto.title,
      completed: dto.completed ?? false,
      userId,
    });
  }

  async findAll(userId: string): Promise<Task[]> {
    return db.orm.public.Task.where({ userId })
      .select('id', 'title', 'completed', 'userId')
      .all();
  }

  findOne(userId: string, id: number): Promise<Task | null> {
    return db.orm.public.Task.where({ id, userId }).first();
  }
}
