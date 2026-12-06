// src/app/features/actions/services/action.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Action } from '../models/action.model';
import { ActionFilter } from '../models/action-filter.model';

@Injectable({ providedIn: 'root' })
export class ActionService {
  private readonly apiUrl = '/api/actions';

  constructor(private http: HttpClient) {}

  getAll(filter?: ActionFilter): Observable<Action[]> {
    // En prod :
    // let params = new HttpParams();
    // if (filter?.q)      params = params.set('q', filter.q);
    // if (filter?.annee && filter.annee !== 'all')     params = params.set('annee', filter.annee);
    // if (filter?.domaine && filter.domaine !== 'all') params = params.set('domaine', filter.domaine);
    // if (filter?.type && filter.type !== 'all')       params = params.set('type', filter.type);
    // return this.http.get<Action[]>(this.apiUrl, { params });

    return of(this.filterMock(this.mockActions(), filter)).pipe(delay(150));
  }

  getById(id: string): Observable<Action | undefined> {
    // return this.http.get<Action>(`${this.apiUrl}/${id}`);
    return of(this.mockActions().find(a => a.id === id)).pipe(delay(150));
  }

  // ---------- filtrage local (démo) ----------
  private filterMock(list: Action[], filter?: ActionFilter): Action[] {
    if (!filter) return list;
    const q = filter.q.trim().toLowerCase();
    return list.filter(a => {
      const okQ = !q || a.titre.toLowerCase().includes(q) || a.resume.toLowerCase().includes(q);
      const okYear = filter.annee === 'all' || a.date.startsWith(filter.annee);
      const okDom = filter.domaine === 'all' || a.domaine === filter.domaine;
      const okType = filter.type === 'all' || a.type === filter.type;
      return okQ && okYear && okDom && okType;
    });
  }

  // ---------- données de démonstration ----------
  private mockActions(): Action[] {
    return [
      {
        id: 'sebikotane-verte-2026',
        titre: 'Campagne « Sébikotane Verte »',
        domaine: 'environnement',
        domaineLabel: 'Environnement',
        type: 'campagne',
        typeLabel: 'Campagne terrain',
        date: '2026-10-18',
        dateLabel: '18 oct. 2026',
        lieu: 'Axes scolaires & Forêt classée',
        resume: 'Plantation communautaire et sensibilisation des jeunes à l’entretien des arbres.',
        beneficiaires: 'Données à vérifier (Admin)',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDjzKBOhnyAs3pzvj5ue_F4IVfSTGhELQ3azRo3DGumI9eIuZUJxAQVmtOtBFML04yQwmn2fwkIlOmS3NLAuhCvzmrE0HZtPCfZYZo7oWBBStoFFyysOzHHQu39ztJ0dgG0e2jxndSiY7_-v9VmxnnlqbxZPVE3jyibYUDomZhDH4b0Um4beOMbrjKNa_4tiqjwaSxBaY2I-Iz8--MWUpOwD_m8om2IZGWjNapY3NbQp18Ifao4NjzWRF55hAd7Qcwq6g',
        presentation: 'La campagne « Sébikotane Verte » mobilise chaque année les bénévoles d’APRES, les élèves et les comités de quartier pour renforcer la couverture végétale autour des établissements scolaires et en lisière de la forêt classée.',
        contexteObjectifs: 'Face aux îlots de chaleur urbains et à la pression sur les espaces verts, l’objectif est de planter des essences adaptées tout en assurant un suivi participatif d’arrosage et de protection sur 12 mois.',
        deroulementResultats: 'Accueil des équipes à 08h00, briefing technique avec les agents forestiers, mise en terre par brigades de quartier et désignation des parrains d’arbres dans chaque école participante.',
        impact: 'Écoles primaires, lycéens et riverains des axes reboisés.',
        partenaires: [
          'Associations de parents d’élèves',
          'Comités de quartier de Sébikotane',
          'Bénévoles et jeunes volontaires'
        ],
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrDjzKBOhnyAs3pzvj5ue_F4IVfSTGhELQ3azRo3DGumI9eIuZUJxAQVmtOtBFML04yQwmn2fwkIlOmS3NLAuhCvzmrE0HZtPCfZYZo7oWBBStoFFyysOzHHQu39ztJ0dgG0e2jxndSiY7_-v9VmxnnlqbxZPVE3jyibYUDomZhDH4b0Um4beOMbrjKNa_4tiqjwaSxBaY2I-Iz8--MWUpOwD_m8om2IZGWjNapY3NbQp18Ifao4NjzWRF55hAd7Qcwq6g',
          'https://lh3.googleusercontent.com/aida/ALJJyrDf90cgP8kcNzQUBQjj-MysdbS7O4rREjQipzg_k7m9o6STA857_w7DM_KEcLQmBd8XZxC4aTd0eAOA9EccTLU0NdT1v4zbmPARJZhckFfhlaNVdQqkUxB9XLuPEV9A3wrMvlnFjnkmxhlTXl_ke0Nh1mHXTkDd-HTUn2HhVFA-uYLMII9_LYJKHmazdjyihQnveo3z4FBwA4baSoHZ7__zNUwZOETgLMnM7ReO2t3xwI-IbafN24hH'
        ],
        videoUrl: 'https://lh3.googleusercontent.com/aida/ALJJyrALL963ChencerUPzWD_40Pa9WJnb2BAvLFzuQWNzUGRp1ygKPjFfD5yZTdthqE-4EcVT7EsJ-btzZjJlOGkMLMsyZxEJ6vf1U6MPTXOzc2yy60Kr8cTKJgAmVU9vzQFPtN2pN6Ym7JOOgOKrk9ccJeOpl1zoKAlifYjoPea7zr5xXWzLsjxaEjOarVKwwcBagrKF1ZgmvlwfmY70_Bsy7KuMM6It_MBEKWb57UUt_BFoTBdbFx8SRMVU9i',
        pdfCompteRendu: '/assets/docs/compte-rendu-sebikotane-verte-2026.pdf',
        activitesSimilaires: [
          { id: 'vacances-citoyennes-2025', titre: 'Vacances citoyennes & Set Setal', categorie: 'Citoyenneté',
            image: 'https://lh3.googleusercontent.com/aida/ALJJyrDf90cgP8kcNzQUBQjj-MysdbS7O4rREjQipzg_k7m9o6STA857_w7DM_KEcLQmBd8XZxC4aTd0eAOA9EccTLU0NdT1v4zbmPARJZhckFfhlaNVdQqkUxB9XLuPEV9A3wrMvlnFjnkmxhlTXl_ke0Nh1mHXTkDd-HTUn2HhVFA-uYLMII9_LYJKHmazdjyihQnveo3z4FBwA4baSoHZ7__zNUwZOETgLMnM7ReO2t3xwI-IbafN24hH' },
          { id: 'camp-numerique-2026', titre: 'Camp Numérique Xaran Lab', categorie: 'Numérique',
            image: 'https://lh3.googleusercontent.com/aida/ALJJyrBXhTZD846V2kk38e9B8inu6NrKZe7wIdSZBJf99P5aZ9c4cdRgHJxUMSjEKzw55lPDXj5R-X_aSewrJfFg-SYrkjLPttyRjvtaW6pRcydWBWtrJ-EjsGRTUY_bOrIYetuzi72hc68clTXIralvf8sZ1DWb6MxUnVIu5brjzdhA1cFKVxf7HiMSp1w7DYGFh7LIDC6L1qVclVVQWp76cEt_rg75iPCs8X64prJcglJDkYOosj2R5aWYKfmZz0BYOsQ' }
        ]
      },
      {
        id: 'camp-numerique-2026',
        titre: 'Camp Numérique Xaran Lab',
        domaine: 'numerique',
        domaineLabel: 'Numérique',
        type: 'atelier',
        typeLabel: 'Atelier / Formation',
        date: '2026-09-14',
        dateLabel: '14 sept. 2026',
        lieu: 'Centre Tadjabone, Sébikotane',
        resume: 'Initiation pratique à la bureautique, à la robotique et à l’intelligence artificielle.',
        beneficiaires: 'Données à vérifier (Admin)',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAV0s-8bgttO4l_-HsctFQnb4PsI6y1eM-MOP0DTIB6L1-7YiMbTeQxg7SSyfyD8Z5oq4pUU1Wz_78vn6kyVkiu7QiUojQw3u8MMn8mtwwZR8U-EodaqTo6CPvs1saAS-co8J08GkGo9T4OPOVIA0x1356riz436nKJcGkEvBIxcPhWi_wAlXlyUfw0K2RfLY5Xw7_b4Af9nZ5cKRspBZ_kYp7i4JzA_Fu91DY9bPyGLhgEEsiDI3vitEiF589MIU8'
      },
      {
        id: '5-min-sante-2026',
        titre: 'Journée « 5 min de la santé »',
        domaine: 'sante',
        domaineLabel: 'Santé',
        type: 'campagne',
        typeLabel: 'Campagne terrain',
        date: '2026-08-22',
        dateLabel: '22 août 2026',
        lieu: 'Quartiers de Sébikotane',
        resume: 'Prévention du cancer du sein, santé alimentaire, secourisme et don de sang.',
        beneficiaires: 'Données à vérifier (Admin)',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrC6YR3mGZNrfzxiKMqdN6oZEwQ0W05KylYHjhucET8JgqhUd9Qt0r4T1DG3tLRAn0Mx3MRhRFn18RYkpr2ca1vLx3x3kCSD8cl8cQHvsk6bJwkWDWtHnEG_xcay6MFbkH7MvPszcynVQUv5t9df0xhwtMAVnLyf2cO11l6fFnHKJoWHfUHu7-m3BTtB1zpCSnr_U0--nL8RvhrMaMh5Ol_Oi71n6Pe-jW6zTo860c_vIcf6KX-ZIch9HLH2LA'
      },
      {
        id: 'olympiades-sebi-2025',
        titre: 'Olympiades de Sébi',
        domaine: 'education',
        domaineLabel: 'Éducation',
        type: 'evenement',
        typeLabel: 'Événement / Concours',
        date: '2025-06-12',
        dateLabel: '12 juin 2025',
        lieu: 'Lycée de Sébikotane',
        resume: 'Épreuves académiques, dictée, débats citoyens et remise des prix d’excellence.',
        beneficiaires: 'Données à vérifier (Admin)',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBHjnR1Ns6FDYW9vumUZZ4QGmIb_Fr4Wb1yuWrGgeVaGPRCeXiqSUUj6GqfSHR2oL6j6AzwtyreEnK2fIwsE4-VRV7MDRIOu8RtlxeS1wW5QtQxFXqU9L_x06eJ9jnWzasaX-o4yyCbl-7A456Gv92CMYUFPtBRENYcyeaM8_njcj9e7hxEWSV86sch7JKqhNYujTrEfMwG0P1BWRMvOL0iMOG-1XdRfvLA1kjua-IIZSr4GjhyNQgDqO2z'
      },
      {
        id: 'vacances-citoyennes-2025',
        titre: 'Vacances citoyennes & Set Setal',
        domaine: 'citoyennete',
        domaineLabel: 'Citoyenneté',
        type: 'campagne',
        typeLabel: 'Campagne terrain',
        date: '2025-09-10',
        dateLabel: '10 sept. 2025',
        lieu: 'Place centrale, Sébikotane',
        resume: 'Mobilisation civique, sensibilisation juridique et nettoiement participatif.',
        beneficiaires: 'Données à vérifier (Admin)',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrCTdJR9DL_SR3m2GoNl-fw-3WXStt5QSWw2qs0KE7ygKL4mnvA41hYUpG4n0Wp-0T06jpszHvqCRNH3vstPp1p-D45Sm4wrhvEcI9Psa6YZ2sXjuIm2oVLMHeItN8KUOGAmV724VPgUOErPctuq6vNndcBqj_8neWhY13KW3K0VI9IlX5ShibY_e19KIz-YfjRV0qo9qjQJGEoXm342pas3DmWtbj9wTp2PVK64195C7wodylRwqE9k'
      },
      {
        id: 'tournois-inter-ecoles-2024',
        titre: 'Tournois inter-écoles',
        domaine: 'sport',
        domaineLabel: 'Sport et culture',
        type: 'evenement',
        typeLabel: 'Événement / Concours',
        date: '2024-05-04',
        dateLabel: '04 mai 2024',
        lieu: 'Terrain municipal, Sébikotane',
        resume: 'Rencontres sportives scolaires et animations culturelles pour la jeunesse.',
        beneficiaires: 'Données à vérifier (Admin)',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDuciouq4ROqGehTmO2WmCByhKccYygv47rFH-nMZx26xZItof_GHJZWZnVpm25KueEQEDYhCnzlQTn9qjBt4eT_oajUqovUTGPNmU8Hw31APsNIjbJ9Gu566vmyzd9yo7aI2JoSeGW_Madj-WL1v9CWEandgTMgb6Pi9kXhXcu5yG19sFK-ZvetdAgPFB_S0at5m127sQx5Of1VAPEb5BeFE_LeSflXIqn0DjYkgYhYvxrqrWAcSDB'
      }
    ];
  }
}