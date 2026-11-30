import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';


const LINKS = [
  { path: '/', label: 'Home' },
  { path: '/cv', label: 'Cv' },
  { path: '/todo', label: 'Todo' },
  { path: '/week-todo', label: 'Week Todo' },
  { path: '/mini-word', label: 'Mini Word' },
  { path: '/color', label: 'Color' },
  { path: '/ttc', label: 'TTC' },
  { path: '/rainbow', label: 'Rainbow' },
];

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly auth = inject(AuthService);
  protected readonly links = LINKS; //On rend le tableau des liens accessible au template 

}
