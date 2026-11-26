import { Test, TestingModule } from '@nestjs/testing';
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
      await expect(appController.getTasks()).resolves.toEqual([]);
    });
  });
});
