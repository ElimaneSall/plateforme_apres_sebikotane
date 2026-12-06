// src/app/feature/pages/faire-don/service/don.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import {
  DonPayload, DonResult, AffectationOption, PaiementOption, MontantPredefini
} from '../models/don.model';
import { CampagneFinancement } from '../models/campagne.model';

@Injectable({ providedIn: 'root' })
export class DonService {
  private readonly apiUrl = '/api';

  constructor(private http: HttpClient) {}

  getMontantsPredefinis(): MontantPredefini[] {
    return [
      { valeur: 1000,  label: '1 000 FCFA' },
      { valeur: 2500,  label: '2 500 FCFA' },
      { valeur: 5000,  label: '5 000 FCFA' },
      { valeur: 10000, label: '10 000 FCFA' },
      { valeur: 25000, label: '25 000 FCFA' }
    ];
  }

  getAffectations(): AffectationOption[] {
    return [
      { value: 'general',       label: 'Don général' },
      { value: 'education',     label: 'Éducation' },
      { value: 'sante',         label: 'Santé' },
      { value: 'environnement', label: 'Environnement' },
      { value: 'numerique',     label: 'Numérique' },
      { value: 'solidarite',    label: 'Solidarité' }
    ];
  }

  getPaiements(): PaiementOption[] {
    return [
      { value: 'wave',            label: 'Wave',            icone: 'smartphone' },
      { value: 'orange-money',    label: 'Orange Money',    icone: 'account_balance_wallet' },
      { value: 'carte-bancaire',  label: 'Carte bancaire',  icone: 'credit_card' }
    ];
  }

  getCampagnes(): Observable<CampagneFinancement[]> {
    // return this.http.get<CampagneFinancement[]>(`${this.apiUrl}/campagnes`);
    return of(this.mockCampagnes()).pipe(delay(150));
  }

  soumettreDon(payload: DonPayload): Observable<DonResult> {
    // return this.http.post<DonResult>(`${this.apiUrl}/dons`, payload);

    const result: DonResult = {
      id: `DON-${Date.now()}`,
      montant: payload.montant,
      affectation: payload.affectation,
      moyenPaiement: payload.moyenPaiement,
      anonyme: payload.anonyme,
      statut: 'en-attente',
      dateCreation: new Date().toISOString()
    };
    return of(result).pipe(delay(400));
  }

  private mockCampagnes(): CampagneFinancement[] {
    return [
      {
        id: 'xaran-lab-postes',
        titre: '10 postes pour Xaran Lab',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAV0s-8bgttO4l_-HsctFQnb4PsI6y1eM-MOP0DTIB6L1-7YiMbTeQxg7SSyfyD8Z5oq4pUU1Wz_78vn6kyVkiu7QiUojQw3u8MMn8mtwwZR8U-EodaqTo6CPvs1saAS-co8J08GkGo9T4OPOVIA0x1356riz436nKJcGkEvBIxcPhWi_wAlXlyUfw0K2RfLY5Xw7_b4Af9nZ5cKRspBZ_kYp7i4JzA_Fu91DY9bPyGLhgEEsiDI3vitEiF589MIU8',
        montantCollecte: 1875000,
        objectif: 2500000,
        contributeurs: 74,
        pourcentage: 75,
        categorie: 'Numérique'
      },
      {
        id: 'sebikotane-verte-2000-plants',
        titre: 'Sébikotane Verte : 2 000 plants',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBHptpoRWcNdvv7ftyoM453G8bexvNniorl5k3W8rLGmKj6CC_VSGy6xgecUypyPqfSYmbNObtYl_5gBwjJrnEBYDG9DZyDQHXWKMVuTCEGpG5uRBMhwFz13m1thN3EY56qWUQJ0_DeCQkSC4dauHp6M77qH6vNG-JcsDSeZQp80oy0qld5JC2Dn8ebqBex1ITe44MmMESj0iOB6ymBs_GLdJLT7g2-OxgL98S-KAZwvgFdsCsOjknqscqOVhIHAlGWzw',
        montantCollecte: 820000,
        objectif: 1000000,
        contributeurs: 52,
        pourcentage: 82,
        categorie: 'Environnement'
      },
      {
        id: 'kits-premiers-secours',
        titre: 'Kits de premiers secours scolaires',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrC6YR3mGZNrfzxiKMqdN6oZEwQ0W05KylYHjhucET8JgqhUd9Qt0r4T1DG3tLRAn0Mx3MRhRFn18RYkpr2ca1vLx3x3kCSD8cl8cQHvsk6bJwkWDWtHnEG_xcay6MFbkH7MvPszcynVQUv5t9df0xhwtMAVnLyf2cO11l6fFnHKJoWHfUHu7-m3BTtB1zpCSnr_U0--nL8RvhrMaMh5Ol_Oi71n6Pe-jW6zTo860c_vIcf6KX-ZIch9HLH2LA',
        montantCollecte: 600000,
        objectif: 900000,
        contributeurs: 38,
        pourcentage: 67,
        categorie: 'Santé'
      }
    ];
  }
}