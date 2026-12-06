// src/app/feature/pages/association/models/association.model.ts

export interface TimelineEvenement {
  annee: string;             // '9 déc. 2018', '2020'…
  titre: string;
  description: string;
  highlight?: boolean;       // pour le style « 2026 » en bleu-profond
}

export interface Valeur {
  icone: string;             // Material Symbols
  titre: string;
  description: string;
}

export interface MembreBureau {
  id: string;
  nom: string;
  role: string;
  description: string;
  photo: string;
}

export interface Commission {
  nom: string;
  couleur?: 'vert' | 'jaune';
}

export interface DocumentInstitutionnel {
  id: string;
  titre: string;
  description: string;
  format: string;            // 'PDF · Version officielle'
  icone: string;             // Material Symbols
  url: string;
}

export interface Levier {
  icone: string;
  titre: string;
  description: string;
}

export interface AssociationInfo {
  nomComplet: string;
  nomCourt: string;
  dateCreation: string;       // '9 décembre 2018'
  devise: string;
  vision: string;
  missionIntro: string;
  leviers: Levier[];
  histoireTexte: string;
  timeline: TimelineEvenement[];
  valeurs: Valeur[];
  organigramme: {
    assemblee: string;
    bureau: string;
    commissions: Commission[];
  };
  bureau: MembreBureau[];
  documents: DocumentInstitutionnel[];
}