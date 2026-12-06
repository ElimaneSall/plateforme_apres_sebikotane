// src/app/feature/pages/faire-don/models/don.model.ts

export type Affectation = 'general' | 'education' | 'sante' | 'environnement' | 'numerique' | 'solidarite';

export type MoyenPaiement = 'wave' | 'orange-money' | 'carte-bancaire';

export interface AffectationOption {
  value: Affectation;
  label: string;
}

export interface PaiementOption {
  value: MoyenPaiement;
  label: string;
  icone: string;
}

export interface DonPayload {
  montant: number;
  affectation: Affectation;
  moyenPaiement: MoyenPaiement;
  anonyme: boolean;
}

export interface DonResult {
  id: string;
  montant: number;
  affectation: Affectation;
  moyenPaiement: MoyenPaiement;
  anonyme: boolean;
  statut: 'en-attente' | 'confirme' | 'annule';
  dateCreation: string;
}

export interface MontantPredefini {
  valeur: number;
  label: string;
}