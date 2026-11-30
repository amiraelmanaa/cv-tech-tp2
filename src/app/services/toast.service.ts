import { DestroyRef, Injectable, inject, signal } from '@angular/core';

export type ToastType = 'success' | 'warning' | 'danger' | 'info';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();
  private nextId = 0;
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();

  constructor() {
    this.destroyRef.onDestroy(() => {
      for (const timer of this.timers.values()) clearTimeout(timer);
      this.timers.clear();
    });
  }

  show(message: string, type: ToastType = 'info', duration = 4000): void {
    const id = this.nextId++;
    this._toasts.update((items) => [...items, { id, message, type }]);
    if (duration > 0) this.timers.set(id, setTimeout(() => this.remove(id), duration));
  }

  remove(id: number): void {
    const timer = this.timers.get(id);
    if (timer !== undefined) clearTimeout(timer);
    this.timers.delete(id);
    this._toasts.update((items) => items.filter((toast) => toast.id !== id));
  }
}
