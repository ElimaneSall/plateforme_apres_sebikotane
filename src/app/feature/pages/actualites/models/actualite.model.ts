// src/app/feature/pages/actualites/models/actualite.model.ts
export type CategorieActualite =
  | 'education'
  | 'sante'
  | 'environnement'
  | 'jeunesse'
  | 'innovation'
  | 'solidarite'
  | 'vie-associative';

export interface ArticleSimilaire {
  id: string;
  titre: string;
  categorie: string;
  image: string;
}

export interface Actualite {
  id: string;
  titre: string;
  categorie: CategorieActualite;
  categorieLabel: string;
  date: string;              // ISO '2026-11-20'
  dateLabel: string;         // '20 novembre 2026'
  auteur: string;            // 'La Rédaction APRES DIGITAL'
  resume: string;            // carte
  image: string;
  aLaUne: boolean;

  // Champs détail (optionnels pour la liste)
  contenuHtml?: string;      // corps de l'article
  galerie?: { image: string; legende?: string }[];
  documentPdf?: { titre: string; url: string; label: string };
  articlesSimilaires?: ArticleSimilaire[];
}