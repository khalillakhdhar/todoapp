import { Routes } from '@angular/router';
import { Todos } from './todos/todos';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'todos',
    pathMatch: 'full',
  },
  { path: 'todos', component: Todos },
];
