import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class TodoComponent {
  private todoService = inject(TodoService);
  
  newTodo = signal('');
  todos = this.todoService.todos;

  // constructor(private todoService: TodoService) {}

  addTodo() {
    if (!this.newTodo().trim()) return;

    this.todoService.addTodo(this.newTodo());
    this.newTodo.set('');
  }

  toggleTodo(id: number) {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id);
  }
}
