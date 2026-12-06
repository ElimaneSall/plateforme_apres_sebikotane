// src/app/features/actions/models/action-filter.model.ts
import { DomaineAction, TypeAction } from './action.model';

export interface ActionFilter {
  q: string;
  annee: string | 'all';
  domaine: DomaineAction | 'all';
  type: TypeAction | 'all';
}

export const DEFAULT_FILTER: ActionFilter = {
  q: '',
  annee: 'all',
  domaine: 'all',
  type: 'all'
};