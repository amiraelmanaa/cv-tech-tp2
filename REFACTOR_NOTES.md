# Refactor — CVTech TP2

Cette archive part du projet `cvtech-tp2` fourni. Les pages et fonctionnalités initiales ont été conservées ; les changements portent sur la robustesse et la qualité du code.

## Changements livrés

- Authentification : conservation du token LoopBack, stockage d'une session avec expiration calculée à partir de `created` et `ttl`, expiration automatique en mémoire et suppression de l'ancienne clé sans date d'expiration.
- Intercepteur : vérification de l'origine ET du chemin de l'API avant d'ajouter `Authorization`, pour ne pas transmettre le token à un domaine ressemblant.
- CV : `404` interprété comme CV absent ; erreur réseau distinguée des autres erreurs ; fallback FakeCvs limité aux cas prévus ; erreurs de suppression notifiées.
- Formulaire : `finalize()` garantit la remise à zéro de l'état de chargement même en cas d'erreur.
- Détail CV : validation de l'identifiant de route, affichage des états de chargement/erreur/absence, suppression protégée contre le double clic et `finalize()`.
- Notifications : annulation des timers à la fermeture et à la destruction du service ; rôles ARIA sur les messages.
- Templates : retrait de `NgStyle` et `$any()`, bindings de style natifs et événement `input` typé.
- Todo : normalisation des champs et retrait des logs de débogage.
- Images : validation réelle des URL HTTP(S) au lieu d'un simple `startsWith('http')`.
- TypeScript : activation de `strict` et `strictTemplates`.
- Génération de code : les schematics ne désactivent plus les tests par défaut. Le runner de tests n'est toutefois pas configuré dans l'archive source.

## Décisions conservées volontairement

- Standalone components, lazy loading, Signals, `computed`, `inject`, Signal Forms, guards fonctionnels et interceptor fonctionnel.
- `tap()` dans le service d'authentification : il convient pour mettre à jour l'état à la réception du token.
- `ToastService` : abstraction utile et centralisée.
- `crypto.randomUUID()` : identifiant robuste dans un contexte navigateur moderne.
- `localStorage` : conservé pour respecter le TP et le contrat d'authentification de son API. Ce n'est pas la stratégie recommandée pour une application de production exposée à des risques XSS.

## À vérifier dans l'environnement de l'étudiante

L'archive a été modifiée et les fichiers de configuration ont été contrôlés syntaxiquement. La compilation Angular n'a pas pu être exécutée dans l'environnement de préparation : il disposait de Node 22.16.0, alors que les paquets Angular 22.2.7 du lockfile demandent Node 22.22.3+, Node 24.15+ ou Node 26+. Utiliser Node 26 (la version 26.13.x convient) puis exécuter :

```bash
npm ci
npm run check
npm run build
```

Corriger toute erreur révélée par `strictTemplates`/`strict` avant de considérer la version validée.
