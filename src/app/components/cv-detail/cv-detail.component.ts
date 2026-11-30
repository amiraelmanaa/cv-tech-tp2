import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { finalize, of } from 'rxjs';
import { CvService } from '../../services/cv.service';
import { EmbaucheService } from '../../services/embauche.service';
import { ToastService } from '../../services/toast.service';
import { cvImage } from '../../utils/cv-image';

@Component({
  selector: 'app-cv-detail',
  imports: [RouterLink],
  templateUrl: './cv-detail.component.html',
})
export class CvDetailComponent {
  private readonly cvService = inject(CvService);
  private readonly embaucheService = inject(EmbaucheService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();
  private readonly cvId = computed(() => {
    const id = Number(this.id());
    return Number.isSafeInteger(id) && id > 0 ? id : undefined;
  });

  protected readonly cvResource = rxResource({
    params: () => this.cvId(),
    stream: ({ params }) => params === undefined ? of(null) : this.cvService.getCvById(params),
  });
  protected readonly cv = computed(() => this.cvResource.value() ?? null);
  protected readonly image = computed(() => cvImage(this.cv()?.path));
  protected readonly deleting = signal(false); //Ce Signal indique si une suppression est en cours
  //Il sert à empêcher les clics multiples sur le bouton Delete et à afficher un message de chargement

  protected embaucher(): void {
    const cv = this.cv();
    if (cv) this.embaucheService.embaucher(cv);
  }

  protected supprimer(): void {

    //1  Récupérer le CV dont on veut effectuer la suppression
    const cv = this.cv(); 

    //2  Vérifier si le CV existe et si une suppression est déjà en cours
    if (!cv || this.deleting()) return;

    //3 Activer l'état de suppression
    this.deleting.set(true); //Ce Signal devient true
    
    //4  Appeler le service pour supprimer le CV et gérer la réponse
    this.cvService.deleteCv(cv.id).pipe(
      finalize(() => this.deleting.set(false)),
      
    ).subscribe((success) => {
      if (!success) return;
//Parce qu'un Observable HTTP de RxJS est lazy : tant qu'on ne s'y abonne pas
//  la requête HTTP n'est pas exécutée


      //Afficher une notification
      this.toast.show(`Le CV de ${cv.firstname} ${cv.name} a été supprimé.`, 'success');
     
      //Retourner à la liste
      void this.router.navigate(['/cv']);
      //void parceque router.navigate() retourne une Promise
    });
  }
}
