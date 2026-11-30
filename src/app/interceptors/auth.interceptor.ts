import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../config/api';
import { AuthService } from '../services/auth.service';

//Déclaration de l'Interceptor
export const authInterceptor: HttpInterceptorFn =
 (request, next) => {
  //Récupérer le token
  const token = inject(AuthService).token();

  //Vérifier la présence du token et la destination
  //Si le token est absent ou si la requête n'est pas destinée à l'API, on laisse passer la requête sans modification
  if (!token || !isApiRequest(request.url)) return next(request);

  //Modifier la requête avec clone()
  return next(
    request.clone({
       setHeaders: {
         Authorization: token } }));
};


//sert à vérifier si une requête est destinée à l'API configurée
function isApiRequest(requestUrl: string): boolean {
  try {

    //1 On transforme l'URL de l'API en objet URL
    const api = new URL(API_URL);

    //2 On construit l'URL de la requête
    const request = new URL(requestUrl, api.origin);

    //3 On récupère le chemin de l'API et on supprime un éventuel / final
    const apiPath = api.pathname.replace(/\/$/, '');
    
    //4 On compare l'origine et le chemin de la requête avec ceux de l'API
    return request.origin === api.origin &&
      (request.pathname === apiPath || request.pathname.startsWith(`${apiPath}/`));
  } catch {
    return false;  //le token ne sera pas ajouté si l'URL est invalide
  }
}
