export interface AvantageAdhesion {
  icone: string;
  titre: string;
  description: string;
}

export type StatutDossier = 'en-attente' | 'acceptee' | 'refusee';

export interface EtapeAdhesion {
  numero: number;
  label: string;
}

/** Données du formulaire multi-étapes (payload final) */
export interface AdhesionPayload {
  // Étape 1 — Identité
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  quartier: string;
  statut: string;
  mineur: boolean;
  tuteurNom?: string;
  tuteurTelephone?: string;

  // Étape 2 — Compétences
  competences: string;
  domaineInteret: string;
  experiences: string;

  // Étape 3 — Engagement
  motivation: string;
  disponibilites: string;
  preference: string;

  // Étape 4 — Validation
  accepteStatuts: boolean;
  accepteDonnees: boolean;
}

export interface AdhesionResult {
  id: string;
  statut: StatutDossier;
  dateDepot: string;
}