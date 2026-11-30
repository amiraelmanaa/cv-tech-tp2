import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from '../../models/cv';
import { DEFAULT_AVATAR, cvImage } from '../../utils/cv-image';

/**
 * Le bouton utilise routerLink : il ouvre la page /cv/:id 
 */
@Component({
  selector: 'app-cv-card',
  imports: [RouterLink],
  templateUrl: './cv-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CvCardComponent {
  readonly cv = input.required<Cv>();

  // Signal d'état local : passe à true si l'image ne se charge pas
  private readonly imageFailed = signal(false);

  // Signal dérivé : se recalcule tout seul si cv() ou imageFailed() change
  protected readonly image = computed(() => (this.imageFailed() ? DEFAULT_AVATAR : cvImage(this.cv().path)));

  //méthode est appelée si le navigateur n'arrive pas à charger l'image
  protected onImageError(): void {
    //elle modifie le Signal imageFailed
    this.imageFailed.set(true);
  }
}
