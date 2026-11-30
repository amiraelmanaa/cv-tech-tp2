import { Injectable, signal } from '@angular/core';
import { Todo } from '../models/todo';

/**
 * TodoService : logique des todos, état = signal.
 *
 * Volontairement SANS providedIn: 'root' : il est déclaré dans "providers" de
 * TodoComponent => une instance par <app-todo> (une liste par jour dans WeekTodo).
 */
@Injectable()
export class TodoService {
  private readonly _todos = signal<Todo[]>([]);
  readonly todos = this._todos.asReadonly();

  addTodo(name: string, content: string): void {
    const normalizedName = name.trim();
    const normalizedContent = content.trim();
    if (!normalizedName) return;

    const todo: Todo = { id: crypto.randomUUID(), name: normalizedName, content: normalizedContent };
    this._todos.update((list) => [...list, todo]);
  }

  deleteTodo(id: string): void {
    this._todos.update((list) => list.filter((t) => t.id !== id));
  }
}
