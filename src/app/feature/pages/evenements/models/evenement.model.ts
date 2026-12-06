export type DomaineEvenement =
  | 'citoyennete'
  | 'numerique'
  | 'sante'
  | 'environnement'
  | 'education'
  | 'solidarite'
  | 'sport';

export type StatutEvenement =
  | 'inscriptions-ouvertes'
  | 'liste-attente'
  | 'complet'
  | 'inscriptions-cloturees';

export interface ProgrammeEtape {
  heure: string;
  description: string;
}

export interface InscriptionPayload {
  nomComplet: string;
  telephone: string;
  email: string;
  quartier: string;
  nombreParticipants: number;
  accepteConditions: boolean;
}

export interface InscriptionResult {
  id: string;
  evenementId: string;
  nomComplet: string;
  nombreParticipants: number;
  qrCode: string;          // data URL ou identifiant
  dateInscription: string;
  statut: StatutEvenement;
}

export interface Evenement {
  id: string;
  titre: string;
  domaine: DomaineEvenement;
  domaineLabel: string;
  statut: StatutEvenement;
  statutLabel: string;
  statutBadgeClass: string;   // classes Tailwind du badge
  date: string;               // ISO '2026-12-12'
  dateLabel: string;          // '12 déc. 2026'
  heure: string;              // '08h30'
  lieu: string;
  image: string;
  resume: string;             // carte liste
  placesDisponibles?: number;
  placesTotal?: number;
  inscrits?: number;

  // Champs détail
  description?: string;
  objectifs?: string;
  programme?: ProgrammeEtape[];
  intervenants?: string;
  infosPratiques?: string;
}

export interface EvenementFilter {
  domaine: DomaineEvenement | 'all';
  periode: string;            // 'all' | 'dec2026' | 'jan2027'
}