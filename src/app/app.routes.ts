import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';

/**
 * Table de routage
 * loadComponent = chargement PARESSEUX (lazy) 
 
 */
export const routes: Routes = [
  {
    path: '',
    title: 'Accueil',
    loadComponent: () => import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'cv',
    title: 'Liste des CVs',
    loadComponent: () => import('./components/cv-page/cv-page.component').then((m) => m.CvPageComponent),
  },
  {
    // Page détail : :id est lu par le composant. Réservée aux connectés (guard)
    path: 'cv/:id',
    title: 'Détail du CV',
    canActivate: [authGuard],
    loadComponent: () => import('./components/cv-detail/cv-detail.component').then((m) => m.CvDetailComponent),
  },
  {
    // Un utilisateur déjà connecté ne peut pas voir /login (guestGuard)
    path: 'login',
    title: 'Connexion',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  


  { path: '**', redirectTo: '' }, // URL inconnue => accueil
];
