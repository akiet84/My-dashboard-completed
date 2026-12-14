import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/authService';
import { TaskService } from '../../services/taskService';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [FormsModule, CommonModule],
  selector: 'app-dashboard',

  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  protected taskService = inject(TaskService);

  newTitle = '';

  addNewTask() {
    if (this.newTitle.trim()) {
      this.taskService.addTask(this.newTitle);
      this.newTitle = '';
    }
  }
}
