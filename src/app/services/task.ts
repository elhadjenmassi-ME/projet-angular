import { Injectable } from '@angular/core';
import { TaskInfo } from '../data/task-info';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private _tasks: TaskInfo[] = [ // list prive des tache 
    {
      id: 1,
      title: 'Task 1',
      description: 'description of task 1',
      status: 'TODO'
    },
    {
      id: 2,
      title: 'Task 2',
      description: 'description of task 2',
      status: 'DOING'
    },
    {
      id: 3,
      title: 'Task 3',
      description: 'description of task 3',
      status: 'DONE'
    }
  ];

  get tasks(): TaskInfo[] {  // on recupere la list
    return this._tasks;
  }

  getTask(id: number): TaskInfo | undefined { //get la tach par id 
    return this._tasks.find(task => task.id === id);
  }


  addTask(task: { title: string; description: string; status: string }): void {
  const newTask = {
    id: this._tasks.length + 1,
    title: task.title,
    description: task.description,
    status: task.status
  };

  this._tasks.push(newTask);
}
}