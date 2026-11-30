import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FieldTree, FormField, email, form, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { LoginCredentials } from '../../models/auth';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { notBlacklisted } from '../../validators/blacklist.validator';

// une constante contenant des adresses email interdites
const BLACKLIST = ['admin@admin.com', 'test@test.com', 'spam@spam.com'] as const;

@Component({
  selector: 'app-login',
  imports: [FormField], //permet d'utiliser la directive FormField dans le HTML
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);


  //Le modèle du formulaire
  protected readonly credentials = signal<LoginCredentials>({ email: '', password: '' });
  

  //Création et validation du formulaire 
  //crée le formulaire à partir du modèle credentials
  protected readonly loginForm = form(this.credentials, (path) => {
   //Email obligatoire
    required(path.email, { message: "L'email est obligatoire." });

//Format de l'email
    email(path.email, { message: "Format d'email invalide." });

    //Email non blacklisté
    notBlacklisted(path.email, BLACKLIST);

    //Mot de passe obligatoire et d'au moins 4 caractères
    required(path.password, { message: 'Le mot de passe est obligatoire.' });
    minLength(path.password, 4, { message: 'Au moins 4 caractères.' });
  });

  //Signal indiquant si une tentative de cnx est en cours
  protected readonly loading = signal(false);

//la méthode reçoit un champ du formulaire et retourne un booléen
  protected showError(field: FieldTree<string>): boolean {

    const state = field(); //On récupère l'état actuel du champ
    return state.invalid() && (state.touched() || state.dirty());
          //touched() : l'utilisateur a touché le champ puis l'a quitté
          // dirty() : la valeur du champ a été modifiée par rapport à sa valeur initiale
  }


  // méthode  exécutée lorsque le user  soumet le formulaire
  protected onSubmit(event: Event): void {

    event.preventDefault(); //On empêche le rechargement de la page par défaut
    
    //On ne fait rien si le formue est invalide ou si une tentative de cnx est déjà en cours
    if (this.loginForm().invalid() || this.loading()) return;

    this.loading.set(true);// indiquer que la tentative de cnx est en cours
    
    //On appelle le service d'authentification 
    this.auth.login(this.credentials()).pipe(
      finalize(() => this.loading.set(false)),
    ).subscribe({  // Il faut s'abonner pour déclencher son exécution
     
      next: () => {
        this.toast.show('Connexion réussie.', 'success');
        void this.router.navigate(['/cv']);
      },
      error: () => this.toast.show('Email ou mot de passe incorrect.', 'danger'),
    });
  }
}
