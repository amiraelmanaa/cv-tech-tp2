# CvTech — TP2 Angular 22

Version refactorisée à partir du projet TP fourni. Les fonctionnalités du TP sont conservées : CVs, détail et suppression, authentification, guards, intercepteur, Signal Forms, validation personnalisée, embauches, notifications et exercices complémentaires.

## Prérequis

- Node.js **22.22.3 ou plus récent dans la branche 22**, Node.js 24.15 ou plus récent, ou Node.js 26+.
- npm fourni avec Node.js.

Les versions minimales ci-dessus correspondent aux contraintes des paquets Angular 22.2 présents dans `package-lock.json`.

## Installation et lancement

Depuis le dossier `cvtech-tp2` :

```bash
npm ci
npm start
```

Ouvrir ensuite <http://localhost:4200>.

Commandes utiles :

```bash
npm run check   # compilation de développement
npm run build   # compilation de production
```

## API du TP

- Swagger : <https://apilb.tridevs.net/explorer/>
- API configurée dans `src/app/config/api.ts`.
- Création de compte : `POST /Users` depuis Swagger.
- Connexion : `POST /Users/login`.
- Liste : `GET /cvs`.
- Détail : `GET /cvs/:id`.
- Suppression : `DELETE /cvs/:id`.

Le backend LoopBack de ce TP attend le token brut dans l'en-tête `Authorization`. Si le backend utilisé change ce contrat et attend `Bearer <token>`, adapter uniquement `src/app/interceptors/auth.interceptor.ts`.

## Modifications principales

### Architecture et Angular

- Conservation des composants standalone, du routeur fonctionnel, du lazy loading, des Signals, de `computed()`, de Signal Forms et de l'intercepteur fonctionnel.
- Conservation de `OnPush` sur les composants où il est explicitement déclaré ; il reste valide même si Angular récent utilise ce mode par défaut.
- Suppression de `NgStyle` au profit des bindings de style natifs.
- Suppression de `$any()` dans le composant Color au profit d'un événement typé.
- Directive Rainbow déclenchée sur `input`, et non uniquement sur `keyup`.

### Authentification

- Session stockée avec une date d'expiration dérivée de `ttl` et `created` renvoyés par LoopBack.
- Nettoyage automatique de la session à expiration.
- Invalidation de l'ancienne clé `cvtech_token`, qui ne contenait aucune information d'expiration : une nouvelle connexion est requise après mise à jour.
- Intercepteur limité à l'origine et au chemin de l'API configurée.

**Limite de sécurité à connaître :** ce TP conserve un token côté navigateur parce que son API et ses exercices reposent sur un token d'accès. `localStorage` est lisible par JavaScript et n'est donc pas le stockage idéal contre une faille XSS. Pour une application de production, privilégier une session serveur avec cookie `HttpOnly`, `Secure` et `SameSite`, avec les protections CSRF appropriées. Les contrôles d'autorisation doivent toujours être appliqués par le backend ; un guard Angular ne sécurise pas une API.

### HTTP et erreurs

- `404` sur un CV traité comme « CV introuvable », et non comme une panne réseau.
- Fallback FakeCvs réservé au cas d'API inaccessible pour le détail ; les autres erreurs HTTP restent visibles comme erreurs de ressource.
- Gestion de chargement avec `finalize()` pour la connexion et la suppression.
- Suppression des `console.log()` dans Todo.
- Timers des notifications annulés lorsqu'une notification est fermée ou lorsque le service est détruit.

### TypeScript

- Mode `strict` et `strictTemplates` activés.
- Les éventuelles erreurs révélées par ces contrôles doivent être corrigées plutôt que contournées par `any`.

## Scénarios de validation

1. Ouvrir `/cv` : la liste est chargée depuis l'API.
2. Couper l'accès réseau : FakeCvs sont affichés avec une notification.
3. Ouvrir un détail sans session : redirection vers `/login`.
4. Se connecter avec un compte API valide : redirection vers `/cv`.
5. Ouvrir `/cv/:id`, consulter le détail, puis supprimer le CV.
6. Accéder à `/login` avec une session active : redirection vers `/cv`.
7. Tester les validations : email obligatoire, format email, blacklist, mot de passe obligatoire et minimum 4 caractères.
8. Tester les pages Todo, Week Todo, Mini Word, Color, TTC et Rainbow.

## Configuration et sécurité

Le projet est une application frontend de TP. Aucun runner de tests unitaires n'était configuré dans l'archive source : la configuration des tests automatisés reste une étape distincte. Les validations du formulaire et les guards sont des contrôles d'interface, pas des frontières de sécurité. Le backend doit vérifier les identifiants, les droits d'accès, la validité du token et les opérations de suppression.
