import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, of, tap, throwError } from 'rxjs';
import { API_URL } from '../config/api';
import { FAKE_CVS } from '../data/fake-cvs';
import { Cv } from '../models/cv';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
//une instance partagée du service

export class CvService {
  // Injection du service HttpClient pour effectuer des requêtes HTTP
  private readonly http = inject(HttpClient);

  private readonly toast = inject(ToastService);

  // On construit l'URL 
  private readonly url = `${API_URL}/personnes`;

  // Signaux pour gérer l'état des CVs, le chargement et la connexion hors ligne
  private readonly _cvs = signal<Cv[]>([]);  //un signal qui contient une liste de CV
  private readonly _loading = signal(false);
  private readonly _offline = signal(false);//Ce signal indique si l'application a détecté une situation où l'API est inaccessible et où elle utilise les données de secours

  // Signaux en lecture seule pour exposer l'état aux composants
  readonly cvs = this._cvs.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly offline = this._offline.asReadonly();


  //Cette méthode sert à charger tous les CV depuis le backend
  loadCvs(): void {
    this._loading.set(true);  //On active le signal de chargement pour indiquer que la récupération des CVs est en cours
    this.http.get<Cv[]>(this.url).pipe(
      finalize(() => this._loading.set(false)),
    ).subscribe({
      //En cas de succès
      next: (cvs) => {
        this._cvs.set(cvs);
        this._offline.set(false);
      },
      //En cas d'erreur
      error: (error: unknown) => {
        this._cvs.set(FAKE_CVS);
        this._offline.set(true);
        this.toast.show(this.httpErrorMessage(error, 'Chargement impossible') +
          ' : affichage des CVs de secours.', 'danger');
      },
    });
  }

  //La méthode reçoit un id num et retourne un Observable
  //Observable car la réponse du serveur n'arrive pas immédiatement  la communication HTTP est asynchrone

  getCvById(id: number): Observable<Cv | null> {
    if (!Number.isSafeInteger(id) || id <= 0) 
      return of(null);

    //Requête HTTP GET
    return this.http.get<Cv>(`${this.url}/${id}`).pipe(
      catchError((error: unknown) => {

        //si le CV n'existe pas
        if (error instanceof HttpErrorResponse && error.status === 404) return of(null);
        // si l'API est inaccessible
        if (error instanceof HttpErrorResponse && error.status === 0) {
          this._offline.set(true);

          //On informe l'utilisateur
          this.toast.show('API injoignable : détail issu des CVs de secours.', 'warning');

          //On retourne le CV depuis la liste de secours
          return of(FAKE_CVS.find((cv) => cv.id === id) ?? null);
        }
        return throwError(() => error);
      }),
    );
  }

  //retourne un Observable qui émet un booléen
  deleteCv(id: number): Observable<boolean> {

    // cas 1 Si l'application est en mode hors ligne, on supprime le CV de la liste locale et on retourne un Observable qui émet true
    if (this._offline()) {
      this._cvs.update((list) => list.filter((cv) => cv.id !== id));
      return of(true);
    }
// cas 2 Si l'application est en ligne, on effectue une requête HTTP DELETE pour supprimer le CV sur le serveur 
    return this.http.delete<void>(`${this.url}/${id}`).pipe(

     //Lorsque la requête DELETE réussit, on actualise aussi la liste locale en retirant le CV supprimé
     //tap() exécute cette action secondaire, mais ne transforme pas la valeur émise par l'Observable 
     tap(() => this._cvs.update((list) => list.filter((cv) => cv.id !== id))),
     
     //On transforme la réponse de la requête HTTP en true
     map(() => true),

      //On gère les erreurs de la requête HTTP
      catchError((error: unknown) => {
        const message = error instanceof HttpErrorResponse && error.status === 401
          ? 'Suppression refusée : veuillez vous reconnecter.'
          : this.httpErrorMessage(error, 'Erreur lors de la suppression du CV');
        
          this.toast.show(message, 'danger');
        return of(false);
      }),
    );
  }

  private httpErrorMessage(error: unknown, fallback: string): string {
    if (!(error instanceof HttpErrorResponse)) return fallback;
    if (error.status === 0) return 'API injoignable';
    return `${fallback} (HTTP ${error.status})`;
  }
}
