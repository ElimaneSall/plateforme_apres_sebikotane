import { CategoriePublication } from './publication.model';

export type TriPublication = 'date-desc' | 'relevance';

export interface PublicationFilter {
  q: string;
  annee: string | 'all';
  auteur: string | 'all';
  categorie: CategoriePublication | 'all';
  tri: TriPublication;
}

export const DEFAULT_FILTER: PublicationFilter = {
  q: '',
  annee: 'all',
  auteur: 'all',
  categorie: 'all',
  tri: 'date-desc'
};