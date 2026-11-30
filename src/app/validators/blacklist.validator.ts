import { SchemaPath, validate } from '@angular/forms/signals';


export function notBlacklisted(path: SchemaPath<string>, blacklist: readonly string[]): void {
  validate(path, ({ value }) => {

    const email = value().trim().toLowerCase(); //Pour éviter qu'un utilisateur contourne la blacklist en changeant les majuscules ou en ajoutant des espaces
    
    return blacklist.includes(email)
      ? { kind: 'blacklisted', message: 'Cet email est interdit (blacklisté).' }
      : undefined; //ce validateur ne signale aucune erreur
  });
}
