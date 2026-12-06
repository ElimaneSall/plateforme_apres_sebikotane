// src/app/feature/pages/domaines/models/domaine.model.ts
export type DomaineId =
  | 'education'
  | 'sante'
  | 'environnement'
  | 'numerique'
  | 'femmes'
  | 'civisme'
  | 'social'
  | 'sport'
  | 'etudes';

export interface Projet {
  titre: string;
  description: string;
}

export interface ChiffreCle {
  valeur: string;
  libelle: string;
}

export interface ActualiteDomaine {
  titre: string;
  categorie: string;
  id?: string;         // id article pour routerLink
}

export interface Domaine {
  id: DomaineId;
  nom: string;
  nomCourt: string;            // pour le sélecteur (chips)
  sousTitre: string;
  presentation: string;
  objectifs: string[];
  activites: string[];
  projets: Projet[];
  chiffres: ChiffreCle[];
  actualite: ActualiteDomaine;
  galerie: string[];
  partenaires: string[];
  heroImg: string;
  icone: string;               // Material Symbols
}