/** Ce qu'on envoie à POST /Users/login */
export interface LoginCredentials {
  email: string;
  password: string;
}

//représente la réponse de l'API après une connexion réussie
export interface LoginResponse {
  id: string; // le token
  ttl: number; // durée de vie (secondes)
  created: string;
  userId: number | string;
}
