import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { TaskInfo } from '../../data/task-info';
import { Task } from '../task/task';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, Task],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  constructor(private taskService: TaskService) {}

  get todoTasks(): TaskInfo[] {
    return this.taskService.tasks.filter(task => task.status === 'TODO');
  }

  get doingTasks(): TaskInfo[] {
    return this.taskService.tasks.filter(task => task.status === 'DOING');
  }

  get doneTasks(): TaskInfo[] {
    return this.taskService.tasks.filter(task => task.status === 'DONE');
  }
}