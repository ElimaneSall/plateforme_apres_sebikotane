// src/app/feature/pages/publication/service/publication.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Publication } from '../models/publication.model';
import { PublicationFilter, TriPublication } from '../models/publication-filter.model';

@Injectable({ providedIn: 'root' })
export class PublicationService {
  private readonly apiUrl = '/api/publications';

  constructor(private http: HttpClient) {}

  getAll(filter?: PublicationFilter): Observable<Publication[]> {
    // En prod :
    // let params = new HttpParams();
    // if (filter?.q) params = params.set('q', filter.q);
    // if (filter?.annee !== 'all') params = params.set('annee', filter.annee);
    // if (filter?.auteur !== 'all') params = params.set('auteur', filter.auteur);
    // if (filter?.categorie !== 'all') params = params.set('categorie', filter.categorie);
    // if (filter?.tri) params = params.set('tri', filter.tri);
    // return this.http.get<Publication[]>(this.apiUrl, { params });

    return of(this.applyFilter(this.mockPublications(), filter)).pipe(delay(150));
  }

  getById(id: string): Observable<Publication | undefined> {
    // return this.http.get<Publication>(`${this.apiUrl}/${id}`);
    return of(this.mockPublications().find(p => p.id === id)).pipe(delay(150));
  }

  getAnnees(): string[] { return ['2026', '2025', '2024']; }

  getAuteurs(): string[] {
    return [
      'Bureau Exécutif APRES',
      'Observatoire Citoyen',
      'Xaran Lab',
      'Commission Environnement',
      'Commission Santé & Social'
    ];
  }

  getCategories(): { value: string; label: string }[] {
    return [
      { value: 'rapports',        label: 'Rapports d\'activités' },
      { value: 'scientifiques',   label: 'Études scientifiques' },
      { value: 'territoriales',   label: 'Études territoriales' },
      { value: 'recherche',       label: 'Notes de recherche' },
      { value: 'enquetes',        label: 'Enquêtes' },
      { value: 'guides',          label: 'Guides pratiques' },
      { value: 'infographies',    label: 'Infographies' },
      { value: 'institutionnels', label: 'Documents institutionnels' }
    ];
  }

  private applyFilter(list: Publication[], filter?: PublicationFilter): Publication[] {
    if (!filter) return list;
    const q = filter.q.trim().toLowerCase();
    let result = list.filter(p => {
      const okQ = !q || p.titre.toLowerCase().includes(q) ||
                  p.resume.toLowerCase().includes(q) ||
                  (p.motsCles ?? []).some(k => k.toLowerCase().includes(q));
      const okYear = filter.annee === 'all' || String(p.annee) === filter.annee;
      const okAuthor = filter.auteur === 'all' || p.auteur === filter.auteur;
      const okCat = filter.categorie === 'all' || p.categorie === filter.categorie;
      return okQ && okYear && okAuthor && okCat;
    });

    const tri: TriPublication = filter.tri ?? 'date-desc';
    result.sort((a, b) =>
      tri === 'relevance'
        ? b.pertinence - a.pertinence
        : b.date.localeCompare(a.date)
    );
    return result;
  }

  private mockPublications(): Publication[] {
    return [
      {
        id: 'rapport-annuel-2026',
        titre: 'Rapport annuel d\'impact 2026',
        categorie: 'rapports',
        categorieLabel: 'Rapports d\'activités',
        annee: 2026,
        date: '2026-11',
        dateLabel: 'Nov. 2026',
        auteur: 'Bureau Exécutif APRES',
        resume: 'Bilan consolidé des actions citoyennes, éducatives et environnementales menées à Sébikotane.',
        format: 'PDF',
        taille: '4,2 Mo',
        pages: 48,
        langue: 'Français',
        reference: 'APRES-RAP-2026-01',
        pertinence: 98,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrCRx3x1dfoo71t6mSvlu0ck3be5mo-O1wbN_I80y4UaHLx1keLKEEBIHg2zq9bYtlrlz5KRfkQYkF9fz294G5BhTARiD4gaWFP88BBv9T-3mlLOIwX4n700uDngiqaXcxpehAPE34vTYE_OYGJc0_AtkwA1tug4lhZe4ny-_Ea78EqGhuPS12e6GQ7L9ZSCbNaKmBnAU7npoBxzuP6gqAWOhRdeOxCiQFAn2aXMaf0a4NwMc4RMKzRZD--J4xbVHwmx',
        pdfUrl: '/assets/docs/rapport-2026.pdf',
        motsCles: ['Sébikotane', 'Transparence', 'Jeunesse', 'Reboisement', 'Xaran Lab'],
        apercuHtml: `
          <h3>1. Synthèse de l'engagement citoyen 2026</h3>
          <p>Au cours de l'exercice 2026, les commissions thématiques d'APRES ont coordonné 28 initiatives de terrain dans les quartiers de Sébikotane, mobilisant plus de 1 400 habitants, élèves, professionnels de santé et partenaires locaux.</p>
          <h3>2. Résultats clés par axe prioritaire</h3>
          <ul>
            <li>Éducation &amp; Numérique : 320 jeunes formés aux outils bureautiques, à la robotique et à l'intelligence artificielle via Xaran Lab.</li>
            <li>Environnement : 1 250 plants mis en terre lors de la campagne « Sébikotane Verte » avec suivi communautaire.</li>
            <li>Santé &amp; Solidarité : 4 journées de dépistage et de sensibilisation (« 5 min de la santé ») au Centre Tadjabone.</li>
          </ul>
        `,
        publicationsSimilaires: [
          { id: 'diagnostic-urbain-2026', titre: 'Diagnostic urbain et mobilités', categorieLabel: 'Études territoriales', auteur: 'Observatoire Citoyen', taille: '6,8 Mo' },
          { id: 'sebikotane-verte-chiffres-2025', titre: 'Sébikotane Verte en chiffres', categorieLabel: 'Infographies', auteur: 'Observatoire Citoyen', taille: '1,4 Mo' },
          { id: 'statuts-charte-apres-2024', titre: 'Statuts et Charte éthique APRES', categorieLabel: 'Documents institutionnels', auteur: 'Bureau Exécutif APRES', taille: '1,2 Mo' }
        ]
      },
      {
        id: 'diagnostic-urbain-2026',
        titre: 'Diagnostic urbain et mobilités',
        categorie: 'territoriales',
        categorieLabel: 'Études territoriales',
        annee: 2026,
        date: '2026-10',
        dateLabel: 'Oct. 2026',
        auteur: 'Observatoire Citoyen',
        resume: 'Analyse des dynamiques d\'urbanisation, des axes de transport et des équipements publics locaux.',
        format: 'PDF',
        taille: '6,8 Mo',
        pages: 72,
        langue: 'Français',
        reference: 'APRES-ETU-2026-02',
        pertinence: 95,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrBHjnR1Ns6FDYW9vumUZZ4QGmIb_Fr4Wb1yuWrGgeVaGPRCeXiqSUUj6GqfSHR2oL6j6AzwtyreEnK2fIwsE4-VRV7MDRIOu8RtlxeS1wW5QtQxFXqU9L_x06eJ9jnWzasaX-o4yyCbl-7A456Gv92CMYUFPtBRENYcyeaM8_njcj9e7hxEWSV86sch7JKqhNYujTrEfMwG0P1BWRMvOL0iMOG-1XdRfvLA1kjua-IIZSr4GjhyNQgDqO2z',
        pdfUrl: '/assets/docs/diagnostic-urbain-2026.pdf',
        motsCles: ['Urbanisation', 'Mobilités', 'TER', 'Équipements publics']
      },
      {
        id: 'biodiversite-foret-2026',
        titre: 'Biodiversité de la forêt classée',
        categorie: 'scientifiques',
        categorieLabel: 'Études scientifiques',
        annee: 2026,
        date: '2026-09',
        dateLabel: 'Sept. 2026',
        auteur: 'Commission Environnement',
        resume: 'Inventaire botanique et recommandations écologiques pour la préservation du couvert forestier.',
        format: 'PDF',
        taille: '5,1 Mo',
        pages: 56,
        langue: 'Français',
        reference: 'APRES-SCI-2026-03',
        pertinence: 92,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrDKyPMBjI3eXtqW4SA3nlpCeFxQws-v-Vb_Xx5HHRKQ2Q9OeezBd6U_iIs4i5nbcSpc_Zaoawb0Wy3wh_hlVBVPX90ZiF0RvWSV3CAdDTQ0FOIsI5gUztLRNgZh6GWNeN4k7VECgUfJlgILZI5yS_86A0Ju-KQMkImbL3ABoSjPQ3eBkxgeLa3vZkL34WCeCvfsIqIZAE0K4UTtEQBZ4cjnNgaq2_Tf_3_bbO92IS6GsyJZUZrFLShGGQWs',
        pdfUrl: '/assets/docs/biodiversite-foret-2026.pdf',
        motsCles: ['Forêt classée', 'Biodiversité', 'Écologie']
      },
      {
        id: 'inclusion-numerique-2026',
        titre: 'Inclusion numérique des jeunes',
        categorie: 'recherche',
        categorieLabel: 'Notes de recherche',
        annee: 2026,
        date: '2026-07',
        dateLabel: 'Juil. 2026',
        auteur: 'Xaran Lab',
        resume: 'Retour d\'expérience des ateliers robotique et bureautique auprès des lycéens de la commune.',
        format: 'PDF',
        taille: '2,4 Mo',
        pages: 28,
        langue: 'Français',
        reference: 'APRES-NOT-2026-04',
        pertinence: 90,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrAV0s-8bgttO4l_-HsctFQnb4PsI6y1eM-MOP0DTIB6L1-7YiMbTeQxg7SSyfyD8Z5oq4pUU1Wz_78vn6kyVkiu7QiUojQw3u8MMn8mtwwZR8U-EodaqTo6CPvs1saAS-co8J08GkGo9T4OPOVIA0x1356riz436nKJcGkEvBIxcPhWi_wAlXlyUfw0K2RfLY5Xw7_b4Af9nZ5cKRspBZ_kYp7i4JzA_Fu91DY9bPyGLhgEEsiDI3vitEiF589MIU8',
        pdfUrl: '/assets/docs/inclusion-numerique-2026.pdf',
        motsCles: ['Xaran Lab', 'Robotique', 'Jeunesse']
      },
      {
        id: 'enquete-sante-familiale-2025',
        titre: 'Enquête besoins en santé familiale',
        categorie: 'enquetes',
        categorieLabel: 'Enquêtes',
        annee: 2025,
        date: '2025-12',
        dateLabel: 'Déc. 2025',
        auteur: 'Commission Santé & Social',
        resume: 'Données de terrain recueillies auprès de 420 ménages sur la prévention et l\'accès aux soins.',
        format: 'PDF',
        taille: '3,1 Mo',
        pages: 36,
        langue: 'Français',
        reference: 'APRES-ENQ-2025-05',
        pertinence: 88,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrC6YR3mGZNrfzxiKMqdN6oZEwQ0W05KylYHjhucET8JgqhUd9Qt0r4T1DG3tLRAn0Mx3MRhRFn18RYkpr2ca1vLx3x3kCSD8cl8cQHvsk6bJwkWDWtHnEG_xcay6MFbkH7MvPszcynVQUv5t9df0xhwtMAVnLyf2cO11l6fFnHKJoWHfUHu7-m3BTtB1zpCSnr_U0--nL8RvhrMaMh5Ol_Oi71n6Pe-jW6zTo860c_vIcf6KX-ZIch9HLH2LA',
        pdfUrl: '/assets/docs/enquete-sante-2025.pdf',
        motsCles: ['Santé', 'Ménages', 'Prévention']
      },
      {
        id: 'guide-transformation-cereales-2025',
        titre: 'Guide transformation des céréales',
        categorie: 'guides',
        categorieLabel: 'Guides pratiques',
        annee: 2025,
        date: '2025-09',
        dateLabel: 'Sept. 2025',
        auteur: 'Bureau Exécutif APRES',
        resume: 'Manuel d\'hygiène, de conditionnement et de gestion coopérative pour les groupements féminins.',
        format: 'PDF',
        taille: '1,9 Mo',
        pages: 24,
        langue: 'Français',
        reference: 'APRES-GUI-2025-06',
        pertinence: 85,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrCA2Enk1MDkGGNYJjklgNsz24inNVPylOmB9Pu0EjX5aSK4YCBtL6hfivKoF_79AQ_DDGFwSKDmtF1CvTAD3UMGunX1fHD38anh6Q38LVIdzQjPyysNFjjCYOummD6rfFJH-K3JF7QQiLo-FjCkYqqraZ7xCG97X-D0OjWZxe7Ecn4yUBfpGxjQ2vlxlC3LMAfjYyirniCAQ729vRuMGo1YfMJLtkizTXTOT4-bXbJRGahCJslqOVkQqw',
        pdfUrl: '/assets/docs/guide-cereales-2025.pdf',
        motsCles: ['Femmes', 'Transformation', 'Coopérative']
      },
      {
        id: 'sebikotane-verte-chiffres-2025',
        titre: 'Sébikotane Verte en chiffres',
        categorie: 'infographies',
        categorieLabel: 'Infographies',
        annee: 2025,
        date: '2025-06',
        dateLabel: 'Juin 2025',
        auteur: 'Observatoire Citoyen',
        resume: 'Synthèse visuelle des campagnes de reboisement, taux de survie des plants et quartiers couverts.',
        format: 'PDF',
        taille: '1,4 Mo',
        pages: 8,
        langue: 'Français',
        reference: 'APRES-INF-2025-07',
        pertinence: 82,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrBHptpoRWcNdvv7ftyoM453G8bexvNniorl5k3W8rLGmKj6CC_VSGy6xgecUypyPqfSYmbNObtYl_5gBwjJrnEBYDG9DZyDQHXWKMVuTCEGpG5uRBMhwFz13m1thN3EY56qWUQJ0_DeCQkSC4dauHp6M77qH6vNG-JcsDSeZQp80oy0qld5JC2Dn8ebqBex1ITe44MmMESj0iOB6ymBs_GLdJLT7g2-OxgL98S-KAZwvgFdsCsOjknqscqOVhIHAlGWzw',
        pdfUrl: '/assets/docs/sebikotane-verte-chiffres-2025.pdf',
        motsCles: ['Reboisement', 'Environnement', 'Chiffres']
      },
      {
        id: 'statuts-charte-apres-2024',
        titre: 'Statuts et Charte éthique APRES',
        categorie: 'institutionnels',
        categorieLabel: 'Documents institutionnels',
        annee: 2024,
        date: '2024-12',
        dateLabel: 'Déc. 2024',
        auteur: 'Bureau Exécutif APRES',
        resume: 'Textes fondateurs, règlement intérieur et principes de gouvernance transparente de l\'association.',
        format: 'PDF',
        taille: '1,2 Mo',
        pages: 32,
        langue: 'Français',
        reference: 'APRES-INS-2024-08',
        pertinence: 80,
        imageCouverture: 'https://lh3.googleusercontent.com/aida/ALJJyrBTKw86Ep7QGIBoHkDAQsoSMGn0TTTwQNyl9Og6cW-1AUPDoOA3gACaU-3Kd0MEZaqIJc9I6DRC-ApsjZ2Fw2w-m52MKVXhOb7YkgUwpP-9J5yJub2xSB-ldtcYZO5cV3y6Ohu0Sm8LXlo3CPgYyxM7Xv3PgTybuqVtmn4w0zmx7xaR-HLWNoR8PS1DtlCfk_4QsSIiNppUUiSsrj8iBSUI2jgdJd54Q5nYXTCfyMsDQlt-1f1oZ14-XnVxjemmAg',
        pdfUrl: '/assets/docs/statuts-charte-2024.pdf',
        motsCles: ['Gouvernance', 'Transparence', 'Statuts']
      }
    ];
  }
}