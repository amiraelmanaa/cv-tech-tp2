import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CvService } from '../../services/cv.service';
import { CvListComponent } from '../cv-list/cv-list.component';
import { EmbaucheListComponent } from '../embauche-list/embauche-list.component';

/**
 * Elle déclenche le chargement (API) et lit les signaux du CvService
 * Elle ne fait que passer la liste à <app-cv-list> (sens unique : parent -> enfant)
 */
@Component({
  selector: 'app-cv-page',
  imports: [CvListComponent, EmbaucheListComponent],
  templateUrl: './cv-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CvPageComponent {
  protected readonly cvService = inject(CvService);

  constructor() {
    this.cvService.loadCvs();
  }
}
