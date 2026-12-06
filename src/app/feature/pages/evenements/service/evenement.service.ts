// src/app/feature/pages/evenements/service/evenement.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import {
  Evenement, EvenementFilter, InscriptionPayload, InscriptionResult
} from '../models/evenement.model';

@Injectable({ providedIn: 'root' })
export class EvenementService {
  private readonly apiUrl = '/api/evenements';

  constructor(private http: HttpClient) {}

  getAll(filter?: EvenementFilter): Observable<Evenement[]> {
    // return this.http.get<Evenement[]>(this.apiUrl, { params });
    return of(this.applyFilter(this.mockEvenements(), filter)).pipe(delay(150));
  }

  getById(id: string): Observable<Evenement | undefined> {
    // return this.http.get<Evenement>(`${this.apiUrl}/${id}`);
    return of(this.mockEvenements().find(e => e.id === id)).pipe(delay(150));
  }

  getDomaines(): { value: string; label: string }[] {
    return [
      { value: 'citoyennete',   label: 'Civisme & Citoyenneté' },
      { value: 'numerique',     label: 'Numérique & Innovation' },
      { value: 'sante',         label: 'Santé' },
      { value: 'environnement', label: 'Environnement' },
      { value: 'education',     label: 'Éducation' },
      { value: 'solidarite',    label: 'Solidarité' },
      { value: 'sport',         label: 'Sport & Culture' }
    ];
  }

  getPeriodes(): { value: string; label: string }[] {
    return [
      { value: 'dec2026', label: 'Décembre 2026' },
      { value: 'jan2027', label: 'Janvier 2027' },
      { value: 'fev2027', label: 'Février 2027' }
    ];
  }

  inscrire(evenementId: string, payload: InscriptionPayload): Observable<InscriptionResult> {
    // return this.http.post<InscriptionResult>(`${this.apiUrl}/${evenementId}/inscriptions`, payload);

    const result: InscriptionResult = {
      id: `INS-${Date.now()}`,
      evenementId,
      nomComplet: payload.nomComplet,
      nombreParticipants: payload.nombreParticipants,
      qrCode: `APRES-${evenementId}-${Date.now()}`,
      dateInscription: new Date().toISOString(),
      statut: 'inscriptions-ouvertes'
    };
    return of(result).pipe(delay(400));
  }

  private applyFilter(list: Evenement[], filter?: EvenementFilter): Evenement[] {
    if (!filter) return list;
    return list.filter(e => {
      const okDom = filter.domaine === 'all' || e.domaine === filter.domaine;
      const okPer = filter.periode === 'all' || this.periodeOf(e.date) === filter.periode;
      return okDom && okPer;
    });
  }

  private periodeOf(iso: string): string {
    const [y, m] = iso.split('-');
    const moisMap: Record<string, string> = {
      '12': 'dec', '01': 'jan', '02': 'fev'
    };
    return `${moisMap[m] ?? m}${y}`;
  }

  private mockEvenements(): Evenement[] {
    return [
      {
        id: 'journee-citoyenne-nettoiement-2026-12-12',
        titre: 'Journée citoyenne de nettoiement',
        domaine: 'citoyennete',
        domaineLabel: 'Civisme',
        statut: 'inscriptions-ouvertes',
        statutLabel: 'Inscriptions ouvertes',
        statutBadgeClass: 'bg-light-success text-light-on-success',
        date: '2026-12-12',
        dateLabel: '12 déc. 2026',
        heure: '08h30',
        lieu: 'Centre Tadjabone, Sébikotane',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDf90cgP8kcNzQUBQjj-MysdbS7O4rREjQipzg_k7m9o6STA857_w7DM_KEcLQmBd8XZxC4aTd0eAOA9EccTLU0NdT1v4zbmPARJZhckFfhlaNVdQqkUxB9XLuPEV9A3wrMvlnFjnkmxhlTXl_ke0Nh1mHXTkDd-HTUn2HhVFA-uYLMII9_LYJKHmazdjyihQnveo3z4FBwA4baSoHZ7__zNUwZOETgLMnM7ReO2t3xwI-IbafN24hH',
        resume: 'Grande mobilisation citoyenne pour l\'entretien des abords scolaires et la sensibilisation à la gestion durable des déchets.',
        placesDisponibles: 35,
        placesTotal: 50,
        inscrits: 15,
        description: 'Grande mobilisation citoyenne pour l\'entretien des abords scolaires et la sensibilisation à la gestion durable des déchets dans les quartiers de Sébikotane.',
        objectifs: 'Sensibiliser les habitants à la gestion durable des déchets et renforcer la propreté des abords scolaires.',
        programme: [
          { heure: '08h30', description: 'Accueil des volontaires et distribution du matériel' },
          { heure: '09h00', description: 'Déploiement des équipes par quartier' },
          { heure: '12h00', description: 'Synthèse citoyenne et rafraîchissement' }
        ],
        intervenants: 'Commission Environnement & Civisme d\'APRES',
        infosPratiques: 'Gants et outils fournis sur place. Tenue confortable conseillée.'
      },
      {
        id: 'atelier-robotique-ia-2026-12-19',
        titre: 'Atelier Robotique & IA — Xaran Lab',
        domaine: 'numerique',
        domaineLabel: 'Numérique',
        statut: 'liste-attente',
        statutLabel: 'Liste d\'attente',
        statutBadgeClass: 'bg-jaune-apres text-bleu-profond',
        date: '2026-12-19',
        dateLabel: '19 déc. 2026',
        heure: '10h00',
        lieu: 'Maison des Jeunes',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBXhTZD846V2kk38e9B8inu6NrKZe7wIdSZBJf99P5aZ9c4cdRgHJxUMSjEKzw55lPDXj5R-X_aSewrJfFg-SYrkjLPttyRjvtaW6pRcydWBWtrJ-EjsGRTUY_bOrIYetuzi72hc68clTXIralvf8sZ1DWb6MxUnVIu5brjzdhA1cFKVxf7HiMSp1w7DYGFh7LIDC6L1qVclVVQWp76cEt_rg75iPCs8X64prJcglJDkYOosj2R5aWYKfmZz0BYOsQ',
        resume: 'Initiation à la robotique et à l\'intelligence artificielle par les formateurs du Xaran Lab.',
        placesDisponibles: 0,
        placesTotal: 40,
        inscrits: 40,
        description: 'Atelier pratique animé par Xaran Lab pour initier les jeunes à la robotique et à l\'IA.',
        objectifs: 'Familiariser les jeunes avec les concepts de robotique et d\'intelligence artificielle.',
        programme: [
          { heure: '10h00', description: 'Introduction à la robotique' },
          { heure: '11h30', description: 'Atelier pratique sur Arduino' },
          { heure: '13h00', description: 'Démonstration IA et Q&A' }
        ],
        intervenants: 'Formateurs Xaran Lab',
        infosPratiques: 'Ordinateurs fournis. Places limitées.'
      },
      {
        id: 'formation-secourisme-2026-12-26',
        titre: 'Formation aux gestes de secourisme',
        domaine: 'sante',
        domaineLabel: 'Santé',
        statut: 'complet',
        statutLabel: 'Complet',
        statutBadgeClass: 'bg-light-error text-light-on-error',
        date: '2026-12-26',
        dateLabel: '26 déc. 2026',
        heure: '09h30',
        lieu: 'Centre Tadjabone',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAvyT3h7ZKez8lXaBq24NAD9yLXgmxPtOoIsOIZz7MGRQvamBlREOGB6qQiZFtz7i5dNHVWTP0wpTj14ZTHDGIsLq4oeRHisgWIJDWfJVLRRS2ndICI1bQDSQnX1sshfi0iQyaH0RIFt-A8upWnQJJz_LFNfsNix6h3l5ddnvPOJtI57FEjdjU7_x1E98-YLe5jBVTzDi8mVgSDppYMiNSqFUCutIVYZeSjSFbLvBUus_WipkhFSrw62gmK_w',
        resume: 'Formation certifiante aux gestes qui sauvent, encadrée par des professionnels de santé.',
        placesDisponibles: 0,
        placesTotal: 30,
        inscrits: 30,
        description: 'Formation pratique aux gestes de premiers secours.',
        objectifs: 'Rendre les participants capables d\'intervenir en cas d\'urgence.',
        programme: [
          { heure: '09h30', description: 'Théorie : chaîne de survie' },
          { heure: '11h00', description: 'Pratique : massage cardiaque, PLS' },
          { heure: '13h00', description: 'Évaluation et remise des attestations' }
        ],
        intervenants: 'Professionnels de santé bénévoles',
        infosPratiques: 'Attestation remise en fin de formation.'
      },
      {
        id: 'comite-suivi-foret-2027-01-09',
        titre: 'Comité de suivi Forêt classée',
        domaine: 'environnement',
        domaineLabel: 'Environnement',
        statut: 'inscriptions-cloturees',
        statutLabel: 'Inscriptions clôturées',
        statutBadgeClass: 'bg-light-outline-variant text-vert-fonce',
        date: '2027-01-09',
        dateLabel: '09 janv. 2027',
        heure: '09h00',
        lieu: 'Sébikotane',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDjzKBOhnyAs3pzvj5ue_F4IVfSTGhELQ3azRo3DGumI9eIuZUJxAQVmtOtBFML04yQwmn2fwkIlOmS3NLAuhCvzmrE0HZtPCfZYZo7oWBBStoFFyysOzHHQu39ztJ0dgG0e2jxndSiY7_-v9VmxnnlqbxZPVE3jyibYUDomZhDH4b0Um4beOMbrjKNa_4tiqjwaSxBaY2I-Iz8--MWUpOwD_m8om2IZGWjNapY3NbQp18Ifao4NjzWRF55hAd7Qcwq6g',
        resume: 'Session de travail interne du comité de suivi de la forêt classée.',
        description: 'Réunion de travail interne entre les membres du comité de suivi.',
        objectifs: 'Faire le point sur les actions de préservation de la forêt classée.',
        programme: [
          { heure: '09h00', description: 'Bilan des actions passées' },
          { heure: '10h30', description: 'Planification 2027' },
          { heure: '12h00', description: 'Clôture' }
        ],
        intervenants: 'Commission Environnement & Civisme',
        infosPratiques: 'Réservé aux membres du comité.'
      }
    ];
  }
}