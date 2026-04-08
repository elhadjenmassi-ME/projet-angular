import { Routes } from '@angular/router';
import { TaskList } from './component/task-list/task-list';
import { NewTask } from './component/new-task/new-task';
import { TaskDetails } from './component/task-details/task-details';

export const routes: Routes = [
  { path: '', component: TaskList },
  { path: 'new-task', component: NewTask },
  { path: 'task-details/:id', component: TaskDetails }
];