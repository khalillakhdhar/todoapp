import { Component } from '@angular/core';
import { Todo } from '../interfaces/todo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todos',
  imports: [FormsModule],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  todo: Todo = {} as Todo; // formulaire
  todos: Todo[] = []; // tableau
  constructor() {}
  addOneTodo() {
    this.todo.id = this.todos.length + 1;
    this.todo.completed = false;

    this.todos.push(this.todo);
    this.todo = {} as Todo;
  }
  deleteOneTodo(id: number) {
    if (confirm('êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.todos = this.todos.filter( (t) => t.id !== id);
    }
  }
}
