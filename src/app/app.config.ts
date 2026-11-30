import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';



export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),


    // withComponentInputBinding : les paramètres de l'URL (/cv/:id) arrivent
    // directement dans un input() du composant
    provideRouter(routes, withComponentInputBinding()),
  
   provideHttpClient(
  withInterceptors([authInterceptor])
  //withInterceptors() reçoit un tableau d'intercepteurs
  // Si on avait plusieurs Interceptors, on pourrait les déclarer dans ce tableau.
),
  ]
};
