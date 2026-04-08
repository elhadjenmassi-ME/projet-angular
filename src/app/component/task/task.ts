import { Component, Input } from '@angular/core';
import { TaskInfo } from '../../data/task-info';
import { MatCardModule } from '@angular/material/card';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task',
  imports: [MatCardModule, NgIf, RouterLink],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({ required: true })
  task!: TaskInfo;
}