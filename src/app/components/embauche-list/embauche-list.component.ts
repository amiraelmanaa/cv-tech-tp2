import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EmbaucheService } from '../../services/embauche.service';


@Component({
  selector: 'app-embauche-list',
  templateUrl: './embauche-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmbaucheListComponent {
  protected readonly embaucheService = inject(EmbaucheService);
}
