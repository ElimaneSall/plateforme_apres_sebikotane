// src/app/feature/pages/association/service/association.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { AssociationInfo, DocumentInstitutionnel } from '../models/association.model';

@Injectable({ providedIn: 'root' })
export class AssociationService {
  private readonly apiUrl = '/api/association';

  constructor(private http: HttpClient) {}

  getInfo(): Observable<AssociationInfo> {
    // return this.http.get<AssociationInfo>(this.apiUrl);
    return of(this.mockInfo()).pipe(delay(150));
  }

  getDocuments(): Observable<DocumentInstitutionnel[]> {
    // return this.http.get<DocumentInstitutionnel[]>(`${this.apiUrl}/documents`);
    return of(this.mockInfo().documents).pipe(delay(100));
  }

  private mockInfo(): AssociationInfo {
    return {
      nomComplet: 'Alliance Patriotique pour la Revalorisation et l’Essor de Sébikotane',
      nomCourt: 'APRES',
      dateCreation: '9 décembre 2018',
      devise: 'Sébikotane sera ce que l’on en fera !',
      vision: 'Faire de Sébikotane une commune dynamique, inclusive, solidaire et tournée vers l’avenir.',
      missionIntro: 'APRES agit au quotidien autour de cinq leviers complémentaires pour renforcer la cohésion et l’autonomie de notre commune :',
      leviers: [
        { icone: 'campaign',           titre: 'Mobilisation citoyenne', description: 'Fédérer les habitants et la diaspora autour d’initiatives d’intérêt général.' },
        { icone: 'school',             titre: 'Éducation & Formation',  description: 'Soutenir la réussite scolaire et l’employabilité des jeunes.' },
        { icone: 'volunteer_activism', titre: 'Solidarité locale',      description: 'Accompagner les familles et promouvoir la santé communautaire.' },
        { icone: 'lightbulb',          titre: 'Innovation & Territoire', description: 'Produire des études utiles et encourager la transition numérique.' }
      ],
      histoireTexte: 'Fondée le 9 décembre 2018 à Sébikotane, l’Alliance Patriotique pour la Revalorisation et l’Essor de Sébikotane (APRES) est née de la volonté de citoyens engagés d’unir leurs compétences au service du développement local, dans un esprit d’indépendance, de solidarité et d’action concrète.',
      timeline: [
        { annee: '9 déc. 2018', titre: 'Création d’APRES',      description: 'Assemblée constitutive à Sébikotane et adoption de la devise fondatrice.', highlight: true },
        { annee: '2020',         titre: 'Solidarité & Santé',   description: 'Mobilisation sanitaire, kits d’hygiène et soutien aux familles vulnérables.' },
        { annee: '2022',         titre: 'Reboisement',          description: 'Lancement des appuis scolaires et des campagnes annuelles « Sébikotane Verte ».' },
        { annee: '2024',         titre: 'Commissions',          description: 'Structuration des commissions thématiques et ateliers numériques pour la jeunesse.' },
        { annee: '2026',         titre: 'APRES DIGITAL',        description: 'Lancement du portail numérique institutionnel et participatif.', highlight: true }
      ],
      valeurs: [
        { icone: 'handshake',     titre: 'Engagement',              description: 'Agir avec constance et dévouement sur le terrain pour des résultats durables.' },
        { icone: 'diversity_1',   titre: 'Solidarité',              description: 'Placer l’entraide et l’inclusion au cœur de chaque action communautaire.' },
        { icone: 'stars',         titre: 'Patriotisme',             description: 'Aimer son territoire et œuvrer activement à son rayonnement collectif.' },
        { icone: 'verified_user', titre: 'Transparence',            description: 'Rendre compte de nos ressources, bilans et projets avec rigueur.' },
        { icone: 'rocket_launch', titre: 'Innovation',              description: 'Mobiliser les outils numériques et les idées nouvelles au service du local.' },
        { icone: 'balance',       titre: 'Responsabilité citoyenne', description: 'Cultiver le civisme, le respect du bien commun et l’exemplarité.' }
      ],
      organigramme: {
        assemblee: 'Assemblée Générale des Membres',
        bureau: 'Bureau Exécutif',
        commissions: [
          { nom: 'Commission Éducation & Jeunesse' },
          { nom: 'Commission Santé & Solidarité' },
          { nom: 'Commission Environnement & Civisme' },
          { nom: 'Commission Études & Numérique' }
        ]
      },
      bureau: [
        {
          id: 'president',
          nom: 'Ibrahima Fall',
          role: 'Président',
          description: 'Cadre territorial engagé depuis 2018 pour la coordination stratégique d’APRES.',
          photo: 'https://lh3.googleusercontent.com/aida/ALJJyrAzMHBtXBukdj6_EvxQPIIZymTHspkC0Ur_ZwejO6Y_8Diu8ePBzsm9DPazjmaLDtik0gxWbK3DAwNs7reckovSDuom_hU8FvHB9kYQWBl2KH56_1CNVJBrnA4x2soCw_qoqeCH7pYTc2WMQkWvz_bc5rv0XoYWQAB3YjjF8A2QMvg8L4MZHC2csk1l70OgIkZCaxvGaPYn7K9No7r0jRUPYAxJw0kGCNffcG775VdsjQIJvP2s-5a4hq0'
        },
        {
          id: 'secretaire',
          nom: 'Fatou Sow',
          role: 'Secrétaire Générale',
          description: 'En charge de la gouvernance administrative et du suivi des commissions.',
          photo: 'https://lh3.googleusercontent.com/aida/ALJJyrDgn_N5nLQU2EGZNKNBhf3sOA6mByVl3VTCK8vIVlIyO1cv2ODSEyaeTaKWEZK21x68C-odHqtSjb78aN8CMSMmMY6sAVnFHJZdBE5zO_UcXpeZtp_rEnm9d1fzBUq99JlC7YAdvjE2GnScCaK7y_ttSIpZ7xv1D2asT-G0y-6u-Uli2MFBmfKu0gMlFPG7dKCuy-YK0bftZqfDKRxfi7MRX6crAt4mrtGWrGGz-oZFYN0SMIXZ-fwQL5_v'
        },
        {
          id: 'tresoriere',
          nom: 'Aminata Diallo',
          role: 'Trésorière Générale',
          description: 'Garante de la transparence financière et de la gestion des dons.',
          photo: 'https://lh3.googleusercontent.com/aida/ALJJyrDmHY_5NLI73CRsrhrRfTiL1OVf_Ibi8Bub6riP2FzQMAzf1lZbCghC0prt9VSmUKPP-dAfiD7vsayRCW52OJzqTFTZP9w-YcitoV-AjypKBew5d8VPSdAmE3EfSAyFp48xgbunkipHn52eb4ms-w1aE_2I3IziJqWZZlqLuKsvpgL_GZC68PiRGYRcsUhS2m5vUwHzUhXeAFAjjcGgKmreU-5ZcWpEj3Qj6_OA892tLkZu1-Qxf5OJ'
        },
        {
          id: 'projets',
          nom: 'Moussa Ndiaye',
          role: 'Responsable Projets & Jeunesse',
          description: 'Animation des volontaires et pilotage des activités de terrain.',
          photo: 'https://lh3.googleusercontent.com/aida/ALJJyrCSzkSbo5tv9nS3ncp6kBnGH-QJHR9chkeGLres61mBbDZYvXjnBAiyMNJFeTTDurP37MZKKMq7TMWD_LhAGTtU-UkJHX5eLoCZaJssVDeYNCu8faXem_AeVX5vD0cT1LsUH7ntz_BixUAb8XhwPy0Jt-KyZWTxOQXi8KUnkVV4_zV-1JgsDeYHB6RUXmdCq0hR8DtNMTLZO2BRdTY__2XZFk3LNVUZDABPYDhHDSA0krXM9vTQVO2O'
        }
      ],
      documents: [
        {
          id: 'statuts',
          titre: 'Statuts de l’association',
          description: 'PDF · Version officielle',
          format: 'PDF',
          icone: 'description',
          url: '/assets/docs/statuts-apres.pdf'
        },
        {
          id: 'reglement',
          titre: 'Règlement intérieur',
          description: 'PDF · Gouvernance',
          format: 'PDF',
          icone: 'gavel',
          url: '/assets/docs/reglement-interieur.pdf'
        },
        {
          id: 'charte',
          titre: 'Charte éthique',
          description: 'PDF · Engagements citoyens',
          format: 'PDF',
          icone: 'verified',
          url: '/assets/docs/charte-ethique.pdf'
        },
        {
          id: 'rapports',
          titre: 'Rapports d’activités',
          description: 'PDF · Bilans annuels 2018–2026',
          format: 'PDF',
          icone: 'summarize',
          url: '/assets/docs/rapports-activites.pdf'
        },
        {
          id: 'officiels',
          titre: 'Documents officiels',
          description: 'PDF · Récépissé & attestations',
          format: 'PDF',
          icone: 'folder_open',
          url: '/assets/docs/documents-officiels.pdf'
        }
      ]
    };
  }
}