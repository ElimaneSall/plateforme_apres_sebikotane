// src/app/feature/pages/devenir-membre/service/adhesion.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import {
  AdhesionPayload,
  AdhesionResult,
  AvantageAdhesion,
  EtapeAdhesion
} from '../models/adhesion.model';
import { BenevolatPayload, BenevolatResult } from '../models/benevolat.model';

@Injectable({ providedIn: 'root' })
export class AdhesionService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getAvantages(): AvantageAdhesion[] {
    return [
      { icone: 'volunteer_activism', titre: 'Participer aux initiatives',
        description: 'Prendre part aux actions citoyennes, éducatives et solidaires sur le terrain.' },
      { icone: 'location_city', titre: 'Contribuer au développement',
        description: 'Agir concrètement pour l\'essor durable et la propreté de Sébikotane.' },
      { icone: 'school', titre: 'Développer ses compétences',
        description: 'Bénéficier des ateliers, formations Xaran Lab et retours d\'expérience.' },
      { icone: 'groups', titre: 'Intégrer une communauté',
        description: 'Collaborer avec des habitants, jeunes et professionnels engagés.' },
      { icone: 'account_tree', titre: 'Participer aux commissions',
        description: 'S\'impliquer dans nos commissions thématiques selon vos affinités.' },
      { icone: 'lightbulb', titre: 'Contribuer aux projets',
        description: 'Proposer et co-construire des solutions utiles pour la commune.' }
    ];
  }

  getEtapes(): EtapeAdhesion[] {
    return [
      { numero: 1, label: 'Identité' },
      { numero: 2, label: 'Compétences' },
      { numero: 3, label: 'Engagement' },
      { numero: 4, label: 'Validation' }
    ];
  }

  getDomainesInteret(): string[] {
    return [
      'Éducation & Orientation',
      'Santé & Solidarité',
      'Environnement & Reboisement',
      'Numérique & Xaran Lab',
      'Autonomisation des femmes',
      'Civisme & Citoyenneté'
    ];
  }

  getDisponibilites(): string[] {
    return [
      'Week-ends uniquement',
      'En semaine (après-midi)',
      'Actions ponctuelles'
    ];
  }

  getPreferences(): string[] {
    return [
      'Membre actif en commission',
      'Bénévole sur le terrain',
      'Mentor / Formateur'
    ];
  }

  soumettreAdhesion(payload: AdhesionPayload): Observable<AdhesionResult> {
    // En prod :
    // return this.http.post<AdhesionResult>(`${this.apiUrl}/adhesions`, payload);

    const result: AdhesionResult = {
      id: `ADH-${Date.now()}`,
      statut: 'en-attente',
      dateDepot: new Date().toISOString()
    };
    return of(result).pipe(delay(400));
  }

  soumettreBenevolat(payload: BenevolatPayload): Observable<BenevolatResult> {
    // return this.http.post<BenevolatResult>(`${this.apiUrl}/benevolats`, payload);

    const result: BenevolatResult = {
      id: `BEN-${Date.now()}`,
      dateEnregistrement: new Date().toISOString()
    };
    return of(result).pipe(delay(300));
  }
}