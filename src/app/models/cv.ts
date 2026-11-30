/**
 * Modèle Cv = la forme des données renvoyées par l'API.
 *
 * CORRECTION TP1 : on passe de "class + constructeur" à "interface".
 * Une API renvoie du JSON simple (pas des instances de classe) : une interface
 * décrit la forme des données sans générer de code JavaScript inutile.
 */
export interface Cv {
  id: number;
  name: string;
  firstname: string;
  age: number;
  cin: string | number;
  job: string;
  path: string; // nom ou chemin de l'image
}
