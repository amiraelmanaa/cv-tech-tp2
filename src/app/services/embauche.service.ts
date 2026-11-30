import { Injectable, inject, signal } from '@angular/core';
import { Cv } from '../models/cv';
import { ToastService } from './toast.service';


@Injectable({ providedIn: 'root' })
export class EmbaucheService {
  private readonly toast = inject(ToastService);
  readonly BUDGET_MAX = 3;

  private readonly _embauches = signal<Cv[]>([]);
  readonly embauches = this._embauches.asReadonly();

  isEmbauche(cv: Cv): boolean {
    return this._embauches().some((e) => e.id === cv.id);
  }

  embaucher(cv: Cv): void {
    if (this.isEmbauche(cv)) {
      this.toast.show(`${cv.firstname} ${cv.name} est déjà embauché(e).`, 'info');
      return;
    }
    this._embauches.update((list) => [...list, cv]);
    if (this._embauches().length > this.BUDGET_MAX) {
      this.toast.show('⚠ Attention : le budget est dépassé !', 'warning');
    } else {
      this.toast.show(`${cv.firstname} ${cv.name} a été embauché(e).`, 'success');
    }
  }
}
