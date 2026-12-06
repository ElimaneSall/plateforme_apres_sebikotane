// src/app/feature/pages/domaines/service/domaine.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Domaine, DomaineId } from '../models/domaine.model';

@Injectable({ providedIn: 'root' })
export class DomaineService {
  private readonly apiUrl = '/api/domaines';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Domaine[]> {
    // return this.http.get<Domaine[]>(this.apiUrl);
    return of(this.mockDomaines()).pipe(delay(150));
  }

  getById(id: string): Observable<Domaine | undefined> {
    // return this.http.get<Domaine>(`${this.apiUrl}/${id}`);
    return of(this.mockDomaines().find(d => d.id === id)).pipe(delay(150));
  }

  getIds(): DomaineId[] {
    return ['education', 'sante', 'environnement', 'numerique', 'femmes',
            'civisme', 'social', 'sport', 'etudes'];
  }

  private mockDomaines(): Domaine[] {
    return [
      {
        id: 'education',
        nom: 'Éducation',
        nomCourt: 'Éducation',
        sousTitre: 'Olympiades de Sébi, journées d’excellence, dictée, débats, orientation scolaire et accompagnement des élèves.',
        presentation: 'Ce programme fédère les enseignants, parents d’élèves et bénévoles de Sébikotane pour élever le niveau scolaire, encourager l’émulation positive et orienter les jeunes vers les filières d’avenir.',
        objectifs: [
          'Valoriser l’excellence et la culture générale des élèves.',
          'Réduire le décrochage grâce à l’accompagnement de proximité.',
          'Faciliter l’orientation post-bac et professionnelle.'
        ],
        activites: [
          'Olympiades de Sébi & Journées d’excellence',
          'Concours de dictée, éloquence et débats citoyens',
          'Ateliers d’orientation scolaire et universitaire'
        ],
        projets: [
          { titre: 'Parrainage des meilleurs lauréats', description: 'Dotation annuelle en fournitures et manuels pour les établissements de la commune.' },
          { titre: 'Tutorat inter-générationnel', description: 'Séances hebdomadaires animées par des étudiants et jeunes cadres bénévoles.' }
        ],
        chiffres: [
          { valeur: '2018', libelle: 'Lancement' },
          { valeur: 'À compléter', libelle: 'Bénéficiaires (Admin)' }
        ],
        actualite: {
          titre: 'Remise des prix d’excellence aux lauréats de Sébikotane',
          categorie: 'Dernière édition',
          id: 'forum-citoyen-2026'
        },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrBnpCpAxZqTHgaFh4Iq9gFMmP5i_04DSFV6CmbAtPbFvHgVPcHch7c3EDj7UZQ5TFQEz9v5nwgRQzucgXcjlhiIjkUNW5KPQZUV4vY884UMkmP6NXAaSyoN_1WDhPWcY9Da67IeVq_1HJ9OIJqg4Ehy7rX4m3-OjlZz-IyI7EJq9ETUT5VxD60OjKnHaKMXGmyF5V_WRBXVkJfIISFjTzxbwSkbKsaMTrAX_mywBz2DYk8k4LDFokfD2jpg',
          'https://lh3.googleusercontent.com/aida/ALJJyrB7lahYMvj7U7QAM5dstAUUsCQLvU0NTX-HOa9osmVbqf7zIDEq3ErfPLInTMiOfpZrCCSO1RN3xBMrMLhKrNcGkRyHnhJNxfSDw-ZybPakbKh--zAoXGLEn8jhfd8qh5Y14r8hi1qDueIGHpD2DEh8f7qZrT2reH1EyAV7IW-oOemEfqTAWPBrciLGOgs6nKq_vI5P4ua__lDUdHIik8KAZx27xzl42jKmoZ7AwrCrUItdjp5Pm7UOvmTgb1VCmgw',
          'https://lh3.googleusercontent.com/aida/ALJJyrBGBeVQe24ZcHWoJ8WfXsDdnGnQwJPOCjmkq_Yjr6LW0-GF91OjV3B82xMTK1O2ACj-AeOFnMgyVDXH6NsHCC98_xTNBDDCtzEMXZzMq6gYKucsteXpuIHyLbfauOIS5Eo-twQsXaSwPPr6BdzoqjaTTxVPJ_5bOBdU3WW5d0ouIWUwUHurJjJgtiKKzgdSuUBxOLikOUx8aB-vw9vaaBxqgDTKa9ZhqBF55IV4ajZ1VwcQihaPzy2EOfme8HRfZn7W'
        ],
        partenaires: ['Établissements locaux', 'Associations de parents', 'Diaspora engagée', 'Fondations éducatives'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrBnpCpAxZqTHgaFh4Iq9gFMmP5i_04DSFV6CmbAtPbFvHgVPcHch7c3EDj7UZQ5TFQEz9v5nwgRQzucgXcjlhiIjkUNW5KPQZUV4vY884UMkmP6NXAaSyoN_1WDhPWcY9Da67IeVq_1HJ9OIJqg4Ehy7rX4m3-OjlZz-IyI7EJq9ETUT5VxD60OjKnHaKMXGmyF5V_WRBXVkJfIISFjTzxbwSkbKsaMTrAX_mywBz2DYk8k4LDFokfD2jpg',
        icone: 'school'
      },
      {
        id: 'sante',
        nom: 'Santé',
        nomCourt: 'Santé',
        sousTitre: 'Sensibilisation, panels, santé alimentaire, lutte contre le cancer du sein, secourisme, don de sang et « 5 min de la santé ».',
        presentation: 'Programme de santé communautaire porté par les bénévoles de Sébikotane : prévention, dépistage et éducation à la santé.',
        objectifs: [
          'Prévenir les maladies non transmissibles.',
          'Promouvoir le don de sang et le secourisme.',
          'Faciliter l’accès à l’information sanitaire.'
        ],
        activites: [
          'Journées « 5 min de la santé »',
          'Campagnes Octobre Rose',
          'Ateliers de secourisme'
        ],
        projets: [
          { titre: 'Kits de premiers secours scolaires', description: 'Dotation dans les écoles de la commune.' }
        ],
        chiffres: [
          { valeur: '2020', libelle: 'Lancement' },
          { valeur: 'À compléter', libelle: 'Bénéficiaires (Admin)' }
        ],
        actualite: {
          titre: 'Octobre Rose : sensibilisation et dépistage local',
          categorie: 'Dernière édition',
          id: 'octobre-rose-2026'
        },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrC6YR3mGZNrfzxiKMqdN6oZEwQ0W05KylYHjhucET8JgqhUd9Qt0r4T1DG3tLRAn0Mx3MRhRFn18RYkpr2ca1vLx3x3kCSD8cl8cQHvsk6bJwkWDWtHnEG_xcay6MFbkH7MvPszcynVQUv5t9df0xhwtMAVnLyf2cO11l6fFnHKJoWHfUHu7-m3BTtB1zpCSnr_U0--nL8RvhrMaMh5Ol_Oi71n6Pe-jW6zTo860c_vIcf6KX-ZIch9HLH2LA'
        ],
        partenaires: ['Hôpitaux locaux', 'ONG santé', 'Professionnels bénévoles'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrC6YR3mGZNrfzxiKMqdN6oZEwQ0W05KylYHjhucET8JgqhUd9Qt0r4T1DG3tLRAn0Mx3MRhRFn18RYkpr2ca1vLx3x3kCSD8cl8cQHvsk6bJwkWDWtHnEG_xcay6MFbkH7MvPszcynVQUv5t9df0xhwtMAVnLyf2cO11l6fFnHKJoWHfUHu7-m3BTtB1zpCSnr_U0--nL8RvhrMaMh5Ol_Oi71n6Pe-jW6zTo860c_vIcf6KX-ZIch9HLH2LA',
        icone: 'medical_services'
      },
      {
        id: 'environnement',
        nom: 'Environnement',
        nomCourt: 'Environnement',
        sousTitre: 'Reboisement, Set Setal, protection de la forêt classée, gestion des déchets et innovation écologique.',
        presentation: 'Préserver le poumon vert de Sébikotane et promouvoir une gestion durable des ressources.',
        objectifs: [
          'Renforcer la couverture végétale.',
          'Sensibiliser à la gestion des déchets.',
          'Protéger la forêt classée.'
        ],
        activites: ['Sébikotane Verte', 'Set Setal', 'Ateliers écologiques'],
        projets: [{ titre: '2 000 plants', description: 'Campagne de reboisement avec suivi communautaire.' }],
        chiffres: [{ valeur: '1 250', libelle: 'Plants mis en terre (2026)' }],
        actualite: { titre: 'Bilan d’étape de la campagne « Sébikotane Verte »', categorie: 'Dernière édition', id: 'bilan-sebikotane-verte-2026' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrBHptpoRWcNdvv7ftyoM453G8bexvNniorl5k3W8rLGmKj6CC_VSGy6xgecUypyPqfSYmbNObtYl_5gBwjJrnEBYDG9DZyDQHXWKMVuTCEGpG5uRBMhwFz13m1thN3EY56qWUQJ0_DeCQkSC4dauHp6M77qH6vNG-JcsDSeZQp80oy0qld5JC2Dn8ebqBex1ITe44MmMESj0iOB6ymBs_GLdJLT7g2-OxgL98S-KAZwvgFdsCsOjknqscqOVhIHAlGWzw'
        ],
        partenaires: ['Comités de quartier', 'Agents forestiers', 'Écoles locales'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrBHptpoRWcNdvv7ftyoM453G8bexvNniorl5k3W8rLGmKj6CC_VSGy6xgecUypyPqfSYmbNObtYl_5gBwjJrnEBYDG9DZyDQHXWKMVuTCEGpG5uRBMhwFz13m1thN3EY56qWUQJ0_DeCQkSC4dauHp6M77qH6vNG-JcsDSeZQp80oy0qld5JC2Dn8ebqBex1ITe44MmMESj0iOB6ymBs_GLdJLT7g2-OxgL98S-KAZwvgFdsCsOjknqscqOVhIHAlGWzw',
        icone: 'eco'
      },
      {
        id: 'numerique',
        nom: 'Numérique & Innovation',
        nomCourt: 'Numérique',
        sousTitre: 'Xaran Lab, bureautique, camps numériques, robotique, intelligence artificielle et Sebi Innovation Day.',
        presentation: 'Xaran Lab forme les jeunes aux compétences numériques et à l’innovation technologique.',
        objectifs: [
          'Réduire la fracture numérique.',
          'Former aux métiers d’avenir.',
          'Encourager l’innovation locale.'
        ],
        activites: ['Camps numériques', 'Ateliers robotique', 'Sebi Innovation Day'],
        projets: [{ titre: '10 postes informatiques', description: 'Équipement du Xaran Lab.' }],
        chiffres: [{ valeur: '320', libelle: 'Jeunes formés (2026)' }],
        actualite: { titre: 'Sebi Innovation Day : cap sur la robotique et l’IA', categorie: 'Dernière édition', id: 'sebi-innovation-day-2026' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrAV0s-8bgttO4l_-HsctFQnb4PsI6y1eM-MOP0DTIB6L1-7YiMbTeQxg7SSyfyD8Z5oq4pUU1Wz_78vn6kyVkiu7QiUojQw3u8MMn8mtwwZR8U-EodaqTo6CPvs1saAS-co8J08GkGo9T4OPOVIA0x1356riz436nKJcGkEvBIxcPhWi_wAlXlyUfw0K2RfLY5Xw7_b4Af9nZ5cKRspBZ_kYp7i4JzA_Fu91DY9bPyGLhgEEsiDI3vitEiF589MIU8'
        ],
        partenaires: ['Xaran Lab', 'Écoles et lycées', 'Entreprises tech'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrAV0s-8bgttO4l_-HsctFQnb4PsI6y1eM-MOP0DTIB6L1-7YiMbTeQxg7SSyfyD8Z5oq4pUU1Wz_78vn6kyVkiu7QiUojQw3u8MMn8mtwwZR8U-EodaqTo6CPvs1saAS-co8J08GkGo9T4OPOVIA0x1356riz436nKJcGkEvBIxcPhWi_wAlXlyUfw0K2RfLY5Xw7_b4Af9nZ5cKRspBZ_kYp7i4JzA_Fu91DY9bPyGLhgEEsiDI3vitEiF589MIU8',
        icone: 'devices'
      },
      {
        id: 'femmes',
        nom: 'Autonomisation des femmes',
        nomCourt: 'Femmes',
        sousTitre: 'Transformation de céréales, autonomie économique, formation en gestion et valorisation des femmes.',
        presentation: 'Programme dédié à l’autonomisation économique et sociale des femmes de Sébikotane.',
        objectifs: [
          'Renforcer les capacités de gestion.',
          'Valoriser les groupements féminins.',
          'Faciliter l’accès aux marchés.'
        ],
        activites: ['Formation en gestion', 'Ateliers de transformation', 'Foires locales'],
        projets: [{ titre: 'Appui aux groupements', description: 'Session de formation en gestion et conditionnement.' }],
        chiffres: [{ valeur: 'À compléter', libelle: 'Femmes accompagnées (Admin)' }],
        actualite: { titre: 'Appui aux groupements féminins de transformation', categorie: 'Dernière édition', id: 'appui-groupements-feminins-2026' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrCA2Enk1MDkGGNYJjklgNsz24inNVPylOmB9Pu0EjX5aSK4YCBtL6hfivKoF_79AQ_DDGFwSKDmtF1CvTAD3UMGunX1fHD38anh6Q38LVIdzQjPyysNFjjCYOummD6rfFJH-K3JF7QQiLo-FjCkYqqraZ7xCG97X-D0OjWZxe7Ecn4yUBfpGxjQ2vlxlC3LMAfjYyirniCAQ729vRuMGo1YfMJLtkizTXTOT4-bXbJRGahCJslqOVkQqw'
        ],
        partenaires: ['Groupements féminins', 'Diaspora engagée', 'Fondations sociales'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrCA2Enk1MDkGGNYJjklgNsz24inNVPylOmB9Pu0EjX5aSK4YCBtL6hfivKoF_79AQ_DDGFwSKDmtF1CvTAD3UMGunX1fHD38anh6Q38LVIdzQjPyysNFjjCYOummD6rfFJH-K3JF7QQiLo-FjCkYqqraZ7xCG97X-D0OjWZxe7Ecn4yUBfpGxjQ2vlxlC3LMAfjYyirniCAQ729vRuMGo1YfMJLtkizTXTOT4-bXbJRGahCJslqOVkQqw',
        icone: 'diversity_3'
      },
      {
        id: 'civisme',
        nom: 'Civisme et citoyenneté',
        nomCourt: 'Civisme',
        sousTitre: 'Vacances citoyennes, droits et devoirs, état civil et sensibilisation juridique de proximité.',
        presentation: 'Former des citoyens responsables et informés de leurs droits et devoirs.',
        objectifs: [
          'Promouvoir la citoyenneté active.',
          'Faciliter l’accès à l’information juridique.',
          'Renforcer la cohésion sociale.'
        ],
        activites: ['Vacances citoyennes', 'Set Setal', 'Ateliers juridiques'],
        projets: [{ titre: 'Sensibilisation état civil', description: 'Campagnes de proximité dans les quartiers.' }],
        chiffres: [{ valeur: 'À compléter', libelle: 'Participants (Admin)' }],
        actualite: { titre: 'Vacances citoyennes & Set Setal', categorie: 'Dernière édition' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrCTdJR9DL_SR3m2GoNl-fw-3WXStt5QSWw2qs0KE7ygKL4mnvA41hYUpG4n0Wp-0T06jpszHvqCRNH3vstPp1p-D45Sm4wrhvEcI9Psa6YZ2sXjuIm2oVLMHeItN8KUOGAmV724VPgUOErPctuq6vNndcBqj_8neWhY13KW3K0VI9IlX5ShibY_e19KIz-YfjRV0qo9qjQJGEoXm342pas3DmWtbj9wTp2PVK64195C7wodylRwqE9k'
        ],
        partenaires: ['Comités de quartier', 'Autorités locales', 'Associations civiques'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrCTdJR9DL_SR3m2GoNl-fw-3WXStt5QSWw2qs0KE7ygKL4mnvA41hYUpG4n0Wp-0T06jpszHvqCRNH3vstPp1p-D45Sm4wrhvEcI9Psa6YZ2sXjuIm2oVLMHeItN8KUOGAmV724VPgUOErPctuq6vNndcBqj_8neWhY13KW3K0VI9IlX5ShibY_e19KIz-YfjRV0qo9qjQJGEoXm342pas3DmWtbj9wTp2PVK64195C7wodylRwqE9k',
        icone: 'how_to_reg'
      },
      {
        id: 'social',
        nom: 'Social et solidarité',
        nomCourt: 'Social',
        sousTitre: 'Kits alimentaires, soutien aux familles vulnérables et accompagnement social de proximité.',
        presentation: 'Soutenir les familles vulnérables et renforcer la solidarité de proximité.',
        objectifs: [
          'Réduire la précarité.',
          'Accompagner les familles vulnérables.',
          'Renforcer les liens sociaux.'
        ],
        activites: ['Distribution de kits', 'Visites à domicile', 'Actions de solidarité'],
        projets: [{ titre: 'Kits alimentaires', description: 'Distribution aux familles identifiées.' }],
        chiffres: [{ valeur: 'À compléter', libelle: 'Familles soutenues (Admin)' }],
        actualite: { titre: 'Solidarité de proximité : bilan des actions', categorie: 'Dernière édition' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrBTAReHKpnkSFQLl0Kd-DRH4ez6LebcwfRRWcVWi3epkp1WyktHUlCpajBUzylIzS9UyOCPJMtHOfXsbMVAoEY3JHx4Uh8nrkXI_obPSocATtURsw9wZWkweyo8uNRrlj0xNFqtyJxLOXejaNTwYSij0ysErVkihV3Knx7FO66Wg75SXqA5oWhgqT4toFpkuwmhhcTw2y3xfTyrKoajX7YGWtAHcpyP9AHCPj6jlpqYbfrW2dM_UPGf2FKPpDnSXnO_'
        ],
        partenaires: ['Familles et quartiers', 'ONG sociales', 'Diaspora'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrBTAReHKpnkSFQLl0Kd-DRH4ez6LebcwfRRWcVWi3epkp1WyktHUlCpajBUzylIzS9UyOCPJMtHOfXsbMVAoEY3JHx4Uh8nrkXI_obPSocATtURsw9wZWkweyo8uNRrlj0xNFqtyJxLOXejaNTwYSij0ysErVkihV3Knx7FO66Wg75SXqA5oWhgqT4toFpkuwmhhcTw2y3xfTyrKoajX7YGWtAHcpyP9AHCPj6jlpqYbfrW2dM_UPGf2FKPpDnSXnO_',
        icone: 'volunteer_activism'
      },
      {
        id: 'sport',
        nom: 'Sport, culture & jeunesse',
        nomCourt: 'Sport & Culture',
        sousTitre: 'Tournois inter-écoles, valorisation du patrimoine et animations culturelles pour la jeunesse.',
        presentation: 'Fédérer la jeunesse autour du sport, de la culture et du patrimoine local.',
        objectifs: [
          'Promouvoir le sport scolaire.',
          'Valoriser le patrimoine culturel.',
          'Encourager les talents locaux.'
        ],
        activites: ['Tournois inter-écoles', 'Animations culturelles', 'Journées du patrimoine'],
        projets: [{ titre: 'Tournois inter-écoles', description: 'Rencontres sportives et animations culturelles.' }],
        chiffres: [{ valeur: 'À compléter', libelle: 'Jeunes participants (Admin)' }],
        actualite: { titre: 'Tournois inter-écoles : retour en images', categorie: 'Dernière édition' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrDuciouq4ROqGehTmO2WmCByhKccYygv47rFH-nMZx26xZItof_GHJZWZnVpm25KueEQEDYhCnzlQTn9qjBt4eT_oajUqovUTGPNmU8Hw31APsNIjbJ9Gu566vmyzd9yo7aI2JoSeGW_Madj-WL1v9CWEandgTMgb6Pi9kXhXcu5yG19sFK-ZvetdAgPFB_S0at5m127sQx5Of1VAPEb5BeFE_LeSflXIqn0DjYkgYhYvxrqrWAcSDB'
        ],
        partenaires: ['Écoles', 'Clubs sportifs', 'Artistes locaux'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrDuciouq4ROqGehTmO2WmCByhKccYygv47rFH-nMZx26xZItof_GHJZWZnVpm25KueEQEDYhCnzlQTn9qjBt4eT_oajUqovUTGPNmU8Hw31APsNIjbJ9Gu566vmyzd9yo7aI2JoSeGW_Madj-WL1v9CWEandgTMgb6Pi9kXhXcu5yG19sFK-ZvetdAgPFB_S0at5m127sQx5Of1VAPEb5BeFE_LeSflXIqn0DjYkgYhYvxrqrWAcSDB',
        icone: 'sports_soccer'
      },
      {
        id: 'etudes',
        nom: 'Études et territoire',
        nomCourt: 'Études',
        sousTitre: 'Études sur le TER, la forêt, les risques industriels, les embouteillages, les inondations et l’insertion.',
        presentation: 'Produire des connaissances utiles au développement du territoire.',
        objectifs: [
          'Documenter les enjeux territoriaux.',
          'Éclairer les politiques locales.',
          'Faciliter l’insertion des jeunes.'
        ],
        activites: ['Diagnostics territoriaux', 'Enquêtes de terrain', 'Publications'],
        projets: [{ titre: 'Diagnostic urbain et mobilités', description: 'Analyse des dynamiques d’urbanisation.' }],
        chiffres: [{ valeur: '8', libelle: 'Études publiées' }],
        actualite: { titre: 'Diagnostic urbain et mobilités : premiers résultats', categorie: 'Dernière édition' },
        galerie: [
          'https://lh3.googleusercontent.com/aida/ALJJyrClTilAmS0i-5YnNWHRIlLKmuENSRSo8KaIABEE9VOeii94tdooaHkL356cEl1L9l8Dd3o08MxjzQi1mPa-LGDCM2Hwc8368Chwwm_KYRSIzCjQtQWUwdFxHf1N4xUt2NS-UuLTi-dk2OihFKnd6nf4LL4h1bMnVYQY1lW_c23BdgiPnIKopA3tsge4NOtVTK6sBF-KD8_iXdhRWZUTTevLbJVZwe_kD_xBS358ABTsFUeBC61oiZVL'
        ],
        partenaires: ['Observatoire Citoyen', 'Universités', 'Collectivités'],
        heroImg: 'https://lh3.googleusercontent.com/aida/ALJJyrClTilAmS0i-5YnNWHRIlLKmuENSRSo8KaIABEE9VOeii94tdooaHkL356cEl1L9l8Dd3o08MxjzQi1mPa-LGDCM2Hwc8368Chwwm_KYRSIzCjQtQWUwdFxHf1N4xUt2NS-UuLTi-dk2OihFKnd6nf4LL4h1bMnVYQY1lW_c23BdgiPnIKopA3tsge4NOtVTK6sBF-KD8_iXdhRWZUTTevLbJVZwe_kD_xBS358ABTsFUeBC61oiZVL',
        icone: 'analytics'
      }
    ];
  }
}