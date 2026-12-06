// src/app/feature/pages/faire-don/models/campagne.model.ts

export interface CampagneFinancement {
  id: string;
  titre: string;
  image: string;
  montantCollecte: number;
  objectif: number;
  contributeurs: number;
  pourcentage: number;     // 0-100
  categorie?: string;
}