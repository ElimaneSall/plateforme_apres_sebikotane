export type CategoriePublication =
  | 'rapports'
  | 'scientifiques'
  | 'territoriales'
  | 'recherche'
  | 'enquetes'
  | 'guides'
  | 'infographies'
  | 'institutionnels';

export interface PublicationSimilaire {
  id: string;
  titre: string;
  categorieLabel: string;
  auteur: string;
  taille: string;
}

export interface Publication {
  id: string;
  titre: string;
  categorie: CategoriePublication;
  categorieLabel: string;
  annee: number;
  date: string;              // ISO '2026-11'
  dateLabel: string;         // 'Nov. 2026'
  auteur: string;
  resume: string;
  format: 'PDF' | 'DOCX';
  taille: string;            // '4,2 Mo'
  pages: number;
  langue: string;
  reference: string;         // 'APRES-RAP-2026-01'
  pertinence: number;        // 0-100 pour le tri
  imageCouverture: string;
  pdfUrl: string;

  // Champs détail (optionnels pour la liste)
  motsCles?: string[];
  apercuHtml?: string;
  publicationsSimilaires?: PublicationSimilaire[];
}