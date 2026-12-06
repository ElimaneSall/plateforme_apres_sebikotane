// src/app/features/actions/models/action.model.ts
export type DomaineAction =
  | 'education'
  | 'sante'
  | 'environnement'
  | 'numerique'
  | 'social'
  | 'citoyennete'
  | 'sport';

export type TypeAction = 'atelier' | 'campagne' | 'evenement';

export interface Action {
  id: string;
  titre: string;
  domaine: DomaineAction;
  domaineLabel: string;          // « Environnement », « Numérique »…
  type: TypeAction;
  typeLabel: string;             // « Campagne terrain », « Atelier »…
  date: string;                  // ISO '2026-10-18'
  dateLabel: string;             // « 18 oct. 2026 »
  lieu: string;
  resume: string;                // carte
  beneficiaires: string;         // « Données à vérifier (Admin) »
  image: string;

  // Détail
  presentation?: string;
  contexteObjectifs?: string;
  deroulementResultats?: string;
  impact?: string;
  partenaires?: string[];
  galerie?: string[];
  videoUrl?: string;
  pdfCompteRendu?: string;       // lien PDF
  activitesSimilaires?: { id: string; titre: string; categorie: string; image: string }[];
}