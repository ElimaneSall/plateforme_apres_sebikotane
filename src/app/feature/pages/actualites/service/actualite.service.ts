// src/app/feature/pages/actualites/service/actualite.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Actualite } from '../models/actualite.model';
import { ActualiteFilter } from '../models/actualite-filter.model';

@Injectable({ providedIn: 'root' })
export class ActualiteService {
  private readonly apiUrl = '/api/actualites';

  constructor(private http: HttpClient) {}

  getAll(filter?: ActualiteFilter): Observable<Actualite[]> {
    // En prod :
    // let params = new HttpParams();
    // if (filter?.q) params = params.set('q', filter.q);
    // if (filter?.categorie !== 'all') params = params.set('categorie', filter.categorie);
    // if (filter?.archiveYM !== 'all') params = params.set('ym', filter.archiveYM);
    // return this.http.get<Actualite[]>(this.apiUrl, { params });

    return of(this.filterMock(this.mockActualites(), filter)).pipe(delay(150));
  }

  getUne(): Observable<Actualite | undefined> {
    // return this.http.get<Actualite>(`${this.apiUrl}/une`);
    return of(this.mockActualites().find(a => a.aLaUne)).pipe(delay(100));
  }

  getById(id: string): Observable<Actualite | undefined> {
    // return this.http.get<Actualite>(`${this.apiUrl}/${id}`);
    return of(this.mockActualites().find(a => a.id === id)).pipe(delay(150));
  }

  getArchivesCount(): { annee: string; count: number }[] {
    return [
      { annee: '2026', count: 18 },
      { annee: '2025', count: 24 },
      { annee: '2024', count: 19 }
    ];
  }

  private filterMock(list: Actualite[], filter?: ActualiteFilter): Actualite[] {
    if (!filter) return list;
    const q = filter.q.trim().toLowerCase();
    return list.filter(a => {
      const okQ = !q ||
        a.titre.toLowerCase().includes(q) ||
        a.resume.toLowerCase().includes(q);
      const okCat = filter.categorie === 'all' || a.categorie === filter.categorie;
      const okYM = filter.archiveYM === 'all' || a.date.startsWith(filter.archiveYM);
      return okQ && okCat && okYM;
    });
  }

  private mockActualites(): Actualite[] {
    return [
      {
        id: 'forum-citoyen-2026',
        titre: 'Forum citoyen 2026 : restitutions et priorités pour la jeunesse de Sébikotane',
        categorie: 'vie-associative',
        categorieLabel: 'Vie associative',
        date: '2026-11-20',
        dateLabel: '20 novembre 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: true,
        resume: 'Plus de 200 habitants, enseignants et bénévoles ont contribué aux ateliers de diagnostic territorial pour orienter les projets associatifs de 2027.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrClTilAmS0i-5YnNWHRIlLKmuENSRSo8KaIABEE9VOeii94tdooaHkL356cEl1L9l8Dd3o08MxjzQi1mPa-LGDCM2Hwc8368Chwwm_KYRSIzCjQtQWUwdFxHf1N4xUt2NS-UuLTi-dk2OihFKnd6nf4LL4h1bMnVYQY1lW_c23BdgiPnIKopA3tsge4NOtVTK6sBF-KD8_iXdhRWZUTTevLbJVZwe_kD_xBS358ABTsFUeBC61oiZVL',
        contenuHtml: `
          <p>Réunis au Centre Tadjabone, plus de 200 habitants, enseignants, jeunes entrepreneurs et responsables associatifs ont dressé le bilan des initiatives menées en 2026 et co-construit les priorités citoyennes pour l'année à venir.</p>
          <h2>Des ateliers thématiques orientés solutions</h2>
          <p>Les commissions Éducation, Environnement et Numérique ont présenté leurs synthèses : extension du programme Xaran Lab, suivi des zones reboisées et renforcement du soutien aux groupements féminins.</p>
        `,
        galerie: [
          { image: 'https://lh3.googleusercontent.com/aida/ALJJyrBljIFDGUTwYDpFCJQzv0R1R-FlXG2iETB4DqvHwAZSW6_Y_lHADMiH8Mscpja1IilkfBM-CPJGX1pbd8Bq3n9MLW-lirpuGs4vYQIq_yTT12P57AmeUDvwMJ5dnBsPVgiizK49Cq4L6Dmvc1hWLaruMd4Ikmbx1EwFW77AXH-sdlPUPlg8AlH0zydf34imhgaCu2vY5gP_rYevi0g0sNfseFDceQKm_KmO2buBXcnWpLuGwK6ZHb3Pm6Jbv6JkXuqA', legende: 'Atelier participatif' }
        ],
        documentPdf: {
          titre: 'Synthèse officielle du Forum 2026',
          url: '/assets/docs/synthese-forum-2026.pdf',
          label: 'Document PDF'
        },
        articlesSimilaires: [
          { id: 'sebi-innovation-day-2026', titre: 'Sebi Innovation Day : cap sur la robotique et l\'IA', categorie: 'Innovation',
            image: 'https://lh3.googleusercontent.com/aida/ALJJyrBXhTZD846V2kk38e9B8inu6NrKZe7wIdSZBJf99P5aZ9c4cdRgHJxUMSjEKzw55lPDXj5R-X_aSewrJfFg-SYrkjLPttyRjvtaW6pRcydWBWtrJ-EjsGRTUY_bOrIYetuzi72hc68clTXIralvf8sZ1DWb6MxUnVIu5brjzdhA1cFKVxf7HiMSp1w7DYGFh7LIDC6L1qVclVVQWp76cEt_rg75iPCs8X64prJcglJDkYOosj2R5aWYKfmZz0BYOsQ' },
          { id: 'bilan-sebikotane-verte-2026', titre: 'Bilan d\'étape de la campagne « Sébikotane Verte »', categorie: 'Environnement',
            image: 'https://lh3.googleusercontent.com/aida/ALJJyrDjzKBOhnyAs3pzvj5ue_F4IVfSTGhELQ3azRo3DGumI9eIuZUJxAQVmtOtBFML04yQwmn2fwkIlOmS3NLAuhCvzmrE0HZtPCfZYZo7oWBBStoFFyysOzHHQu39ztJ0dgG0e2jxndSiY7_-v9VmxnnlqbxZPVE3jyibYUDomZhDH4b0Um4beOMbrjKNa_4tiqjwaSxBaY2I-Iz8--MWUpOwD_m8om2IZGWjNapY3NbQp18Ifao4NjzWRF55hAd7Qcwq6g' }
        ]
      },
      {
        id: 'sebi-innovation-day-2026',
        titre: 'Sebi Innovation Day : cap sur la robotique et l\'IA',
        categorie: 'innovation',
        categorieLabel: 'Innovation',
        date: '2026-11-12',
        dateLabel: '12 nov. 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: false,
        resume: 'Les jeunes du Xaran Lab présentent leurs prototypes numériques.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAV0s-8bgttO4l_-HsctFQnb4PsI6y1eM-MOP0DTIB6L1-7YiMbTeQxg7SSyfyD8Z5oq4pUU1Wz_78vn6kyVkiu7QiUojQw3u8MMn8mtwwZR8U-EodaqTo6CPvs1saAS-co8J08GkGo9T4OPOVIA0x1356riz436nKJcGkEvBIxcPhWi_wAlXlyUfw0K2RfLY5Xw7_b4Af9nZ5cKRspBZ_kYp7i4JzA_Fu91DY9bPyGLhgEEsiDI3vitEiF589MIU8'
      },
      {
        id: 'bilan-sebikotane-verte-2026',
        titre: 'Bilan d\'étape de la campagne « Sébikotane Verte »',
        categorie: 'environnement',
        categorieLabel: 'Environnement',
        date: '2026-11-04',
        dateLabel: '04 nov. 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: false,
        resume: 'Suivi écologique des plants mis en terre avec les comités.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBHptpoRWcNdvv7ftyoM453G8bexvNniorl5k3W8rLGmKj6CC_VSGy6xgecUypyPqfSYmbNObtYl_5gBwjJrnEBYDG9DZyDQHXWKMVuTCEGpG5uRBMhwFz13m1thN3EY56qWUQJ0_DeCQkSC4dauHp6M77qH6vNG-JcsDSeZQp80oy0qld5JC2Dn8ebqBex1ITe44MmMESj0iOB6ymBs_GLdJLT7g2-OxgL98S-KAZwvgFdsCsOjknqscqOVhIHAlGWzw'
      },
      {
        id: 'octobre-rose-2026',
        titre: 'Octobre Rose : sensibilisation et dépistage local',
        categorie: 'sante',
        categorieLabel: 'Santé',
        date: '2026-10-25',
        dateLabel: '25 oct. 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: false,
        resume: 'Mobilisation des femmes et professionnels de santé.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrC6YR3mGZNrfzxiKMqdN6oZEwQ0W05KylYHjhucET8JgqhUd9Qt0r4T1DG3tLRAn0Mx3MRhRFn18RYkpr2ca1vLx3x3kCSD8cl8cQHvsk6bJwkWDWtHnEG_xcay6MFbkH7MvPszcynVQUv5t9df0xhwtMAVnLyf2cO11l6fFnHKJoWHfUHu7-m3BTtB1zpCSnr_U0--nL8RvhrMaMh5Ol_Oi71n6Pe-jW6zTo860c_vIcf6KX-ZIch9HLH2LA'
      },
      {
        id: 'olympiades-sebi-2027-preparation',
        titre: 'Préparation des Olympiades de Sébi 2027',
        categorie: 'education',
        categorieLabel: 'Éducation',
        date: '2026-10-14',
        dateLabel: '14 oct. 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: false,
        resume: 'Réunion de cadrage avec les chefs d\'établissements.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBHjnR1Ns6FDYW9vumUZZ4QGmIb_Fr4Wb1yuWrGgeVaGPRCeXiqSUUj6GqfSHR2oL6j6AzwtyreEnK2fIwsE4-VRV7MDRIOu8RtlxeS1wW5QtQxFXqU9L_x06eJ9jnWzasaX-o4yyCbl-7A456Gv92CMYUFPtBRENYcyeaM8_njcj9e7hxEWSV86sch7JKqhNYujTrEfMwG0P1BWRMvOL0iMOG-1XdRfvLA1kjua-IIZSr4GjhyNQgDqO2z'
      },
      {
        id: 'appui-groupements-feminins-2026',
        titre: 'Appui aux groupements féminins de transformation',
        categorie: 'solidarite',
        categorieLabel: 'Solidarité',
        date: '2026-09-29',
        dateLabel: '29 sept. 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: false,
        resume: 'Session de formation en gestion et conditionnement.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrCA2Enk1MDkGGNYJjklgNsz24inNVPylOmB9Pu0EjX5aSK4YCBtL6hfivKoF_79AQ_DDGFwSKDmtF1CvTAD3UMGunX1fHD38anh6Q38LVIdzQjPyysNFjjCYOummD6rfFJH-K3JF7QQiLo-FjCkYqqraZ7xCG97X-D0OjWZxe7Ecn4yUBfpGxjQ2vlxlC3LMAfjYyirniCAQ729vRuMGo1YfMJLtkizTXTOT4-bXbJRGahCJslqOVkQqw'
      },
      {
        id: 'assemblee-rentree-2026',
        titre: 'Assemblée de rentrée des commissions APRES',
        categorie: 'vie-associative',
        categorieLabel: 'Vie associative',
        date: '2026-09-15',
        dateLabel: '15 sept. 2026',
        auteur: 'La Rédaction APRES DIGITAL',
        aLaUne: false,
        resume: 'Feuille de route citoyenne et accueil des nouveaux bénévoles.',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBTAReHKpnkSFQLl0Kd-DRH4ez6LebcwfRRWcVWi3epkp1WyktHUlCpajBUzylIzS9UyOCPJMtHOfXsbMVAoEY3JHx4Uh8nrkXI_obPSocATtURsw9wZWkweyo8uNRrlj0xNFqtyJxLOXejaNTwYSij0ysErVkihV3Knx7FO66Wg75SXqA5oWhgqT4toFpkuwmhhcTw2y3xfTyrKoajX7YGWtAHcpyP9AHCPj6jlpqYbfrW2dM_UPGf2FKPpDnSXnO_'
      }
    ];
  }
}