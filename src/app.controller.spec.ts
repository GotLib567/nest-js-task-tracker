import { Test, TestingModule } from '@nestjs/testing';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { TasksController } from './app.controller.js';
import { TasksService } from './app.service.js';

describe('AppController', () => {
  let appController: TasksController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useValue: {
            findAll: () => Promise.resolve([]),
          },
        },
      ],
    }).compile();

    appController = app.get<TasksController>(TasksController);
  });

  describe('root', () => {
    it('should return tasks list', async () => {
      const session = { user: { id: 'user-1' } } as UserSession;
      await expect(appController.getTasks(session)).resolves.toEqual([]);
    });
  });
});
