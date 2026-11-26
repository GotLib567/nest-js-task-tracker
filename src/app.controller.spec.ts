import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './app.controller.js';
import { TasksService } from './app.service.js';

describe('AppController', () => {
  let appController: TasksController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [TasksService],
    }).compile();

    appController = app.get<TasksController>(TasksController);
  });

  describe('root', () => {
    it('should return tasks list', () => {
      expect(appController.getTasks()).toBe([]);
    });
  });
});
