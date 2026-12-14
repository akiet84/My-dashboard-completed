import { computed, Injectable, signal } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  complete: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasksSignal = signal<Task[]>([
    { id: 1, title: 'Learn Angular', complete: false },
    { id: 2, title: 'Practice Angular', complete: true },
  ]);

  readonly tasks = this.tasksSignal.asReadonly();

  readonly pendingTasks = computed(
    () => this.tasksSignal().filter((task) => !task.complete).length,
  );

  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      complete: false,
    };

    this.tasksSignal.update((currentTasks) => [...currentTasks, newTask]);
  }

  toggleTask(id: number) {
    this.tasksSignal.update((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, complete: !task.complete } : task)),
    );
  }

  deleteTask(id: number) {
    this.tasksSignal.update((currentTask) => currentTask.filter((task) => task.id !== id));
  }
}
