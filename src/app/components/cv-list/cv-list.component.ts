import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Cv } from '../../models/cv';
import { CvCardComponent } from '../cv-card/cv-card.component';

/**
 * Liste des CVs (composant « présentationnel »).
 * input.required<Cv[]>() = INPUT SIGNAL : on lit la valeur avec cvs().
 * (Remplace @Input() de l'ancienne API.)
 */
@Component({
  selector: 'app-cv-list',
  imports: [CvCardComponent],
  templateUrl: './cv-list.component.html',
  styleUrl: './cv-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CvListComponent {
  readonly cvs = input.required<Cv[]>();
}
