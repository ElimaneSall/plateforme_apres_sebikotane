// src/app/feature/pages/actualites/models/actualite-filter.model.ts
import { CategorieActualite } from './actualite.model';

export interface ActualiteFilter {
  q: string;
  categorie: CategorieActualite | 'all';
  archiveYM: string;          // 'all' ou '2026-11'
}

export const DEFAULT_FILTER: ActualiteFilter = {
  q: '',
  categorie: 'all',
  archiveYM: 'all'
};