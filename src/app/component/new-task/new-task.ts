import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  title: string = '';
  description: string = '';
  status: string = 'TODO';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  createTask(): void {
    if (this.title.trim() === '' || this.description.trim() === '') {
      return;
    }

    this.taskService.addTask({
      title: this.title,
      description: this.description,
      status: this.status
    });

    this.router.navigate(['']);
  }

  cancel(): void {
    this.router.navigate(['']);
  }
}