import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../config/api';
import { LoginCredentials, LoginResponse } from '../models/auth';


//Les clés de stockage
const SESSION_KEY = 'cvtech_session'; //clé utilisée pour stocker la session actuelle


//représente la session conservée par l'application
interface AuthSession {
  token: string;  //le tokeb recu de backend
  expiresAt: number;
}



@Injectable({ providedIn: 'root' }) 
export class AuthService {
  //Injection des dépendances
  private readonly http = inject(HttpClient); //pour communiquer avec l'API
  private readonly router = inject(Router); //pour rediriger l'utilisateur

  private readonly _session = signal<AuthSession | null>(this.readStoredSession());
  //l'état de connexion peut changer
  //  Les composants qui utilisent ce signal peuvent alors actualiser automatiquement leur affichage

  //Le signal calculé token
  readonly token = computed(() => {
    const session = this._session();//On récupère la session actuelle
    return session && session.expiresAt > Date.now() ? session.token : null; //verification de sa validité et existance
  });

  //Le signal calculé isLoggedIn: indique si l'utilisateur est connecté
  readonly isLoggedIn = computed(() => this.token() !== null);


  constructor() {
    effect((onCleanup) => {
      const session = this._session(); //lorsque la session change, l'effet est réexécuté
      if (session) {
        const remaining = session.expiresAt - Date.now();//le temps restant avant l'expiration de la session
        
        if (remaining <= 0) {
          this._session.set(null);
        } else {
          const timer = setTimeout(() => this._session.set(null), remaining);
          onCleanup(() => clearTimeout(timer)); //Cela évite de conserver des timers inutiles
        }
      }
      try {
        //met à jour le stockage
        if (session && session.expiresAt > Date.now()) {
          localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      } catch {
        
      }
    });
  }


//la methode login reçoit les identifiants et retourne un Observable contenant la réponse de connexion
  login(credentials: LoginCredentials): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(`${API_URL}/Users/login`,credentials).pipe(
      
      tap((response) => { //On observe la réponse sans la remplacer
        
        if (!response.id || !Number.isFinite(response.ttl) || response.ttl <= 0) {
          throw new Error('Réponse de connexion invalide : token ou durée de vie manquant.');
        }

        const createdAt = Date.parse(response.created); //On transforme la date de création reçue de l'API en timestamp
       
        // si la date reçue est valide on l'utilise snn on prend l'heure actuelle
        const baseTime = Number.isFinite(createdAt) ? createdAt : Date.now();
        
        //On enregistre le token et sa date d'expiration.
        this._session.set({ token: response.id, expiresAt: baseTime + response.ttl * 1000 });
      }),
    );
  }

  logout(): void {
    this._session.set(null);  //supprime la session 
                              // L'effet associé met également à jour le stockage
    void this.router.navigate(['/login']);
  }


  //permet de récupérer la session lors du démarrage de l'application
  private readStoredSession(): AuthSession | null {
    try {
      //On lit la valeur stockée
      const rawSession = localStorage.getItem(SESSION_KEY);
      if (rawSession) {

        //On transforme le texte JSON en valeur JavaScript
        const parsed: unknown = JSON.parse(rawSession);

        //On vérifie que l'objet possède la bonne structure et que la session n'est pas expirée
        if (this.isAuthSession(parsed) && parsed.expiresAt > Date.now()) return parsed;
      }

      
    } catch {
      // JSON invalide ou localStorage indisponible : démarrage en mode déconnecté
    }
    return null;
  }


  //fonction de vérification de type
  //permet d'éviter de considérer une donnée incorrecte de localStorage comme une session valide
  private isAuthSession(value: unknown): value is AuthSession {

    if (typeof value !== 'object' || value === null) return false;

    const candidate = value as Record<string, unknown>;

    return typeof candidate['token'] === 'string' && candidate['token'].length > 0 &&
      typeof candidate['expiresAt'] === 'number' &&
      Number.isFinite(candidate['expiresAt']);
  }
}
