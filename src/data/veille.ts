import type { VeilleArticle, VeilleCategory } from '../types/content'

/** Les quatre thèmes de veille. */
export const veilleCategories: VeilleCategory[] = [
  {
    id: '5g-ia',
    label: '5G et IA',
    description: 'Réseaux mobiles de cinquième génération et usages de l’intelligence artificielle dans l’IT.',
  },
  {
    id: 'rgpd-cnil',
    label: 'RGPD et CNIL',
    description: 'Protection des données personnelles : obligations du RGPD et décisions de la CNIL.',
  },
  {
    id: 'cryptomonnaies',
    label: 'Cryptomonnaies',
    description: 'Fonctionnement des cryptomonnaies et de la blockchain, sécurité et réglementation.',
  },
  {
    id: 'cybersecurite',
    label: 'Cybersécurité',
    description: 'Menaces, vulnérabilités, incidents et recommandations de sécurité.',
  },
]

/** Ma méthode de veille : outils réellement utilisés. */
export const veilleMethode: string[] = [
  'Google Alertes : une alerte par thème (« 5G intelligence artificielle », « CNIL sanction », « MiCA cryptoactifs », « CERT-FR alerte »), reçue par e-mail chaque semaine.',
  'Vérification sur les sources officielles : CNIL, AMF, CERT-FR, et communiqués des entreprises.',
  'Pour chaque article retenu : la date, la source, ce qu’il faut retenir et mon analyse.',
]

/**
 * Articles de veille : un sujet réel, daté, avec le lien d'origine de chaque source.
 * Aucune source ni publication ne doit être inventée. Le site les classe par thème et par date.
 *
 * Modèle :
 * {
 *   slug: 'titre-court-sans-accent',
 *   category: 'cybersecurite',             // 5g-ia | rgpd-cnil | cryptomonnaies | cybersecurite
 *   title: 'Sujet de la veille',
 *   date: '2026-11-15',                    // date de publication de la source (AAAA-MM-JJ)
 *   sources: [{ label: 'Nom du média', url: 'https://…' }],
 *   summary: 'Résumé de l’information, avec vos mots.',
 *   keyPoints: ['Information importante 1', 'Information importante 2'],
 *   analysis: 'Ce que vous en retenez pour votre métier.',
 * },
 */
export const veilleArticles: VeilleArticle[] = [
  {
    slug: 'ia-reseau-5g-bouygues-ericsson',
    category: '5g-ia',
    title: 'L’IA augmente les débits de la 5G sans nouvelle antenne',
    date: '2026-12-04',
    sources: [
      {
        label: 'Bouygues Telecom — communiqué de presse du 4 décembre 2026',
        url: 'https://www.corporate.bouyguestelecom.fr/archives-communique-presse/bouygues-telecom-et-ericsson-font-entrer-lia-dans-les-reseaux-mobiles-avec-un-premier-deploiement-en-conditions-reelles-en-france/',
      },
      {
        label: 'Ericsson — communiqué de presse',
        url: 'https://www.ericsson.com/fr/press-releases/3/2026/bouygues-telecom-and-ericsson-bring-ai-into-mobile-networks',
      },
    ],
    summary:
      'Bouygues Telecom et Ericsson ont testé une fonction d’intelligence artificielle directement dans les antennes 5G. L’IA choisit en temps réel la meilleure façon d’envoyer les données à chaque téléphone, selon la qualité du signal. Résultat : des débits plus élevés, simplement grâce à une mise à jour logicielle.',
    keyPoints: [
      'Test du 28 septembre au 9 octobre 2026 sur le réseau 5G de Bouygues Telecom, dans quatre villes au sud de Paris : Cachan, Bagneux, Châtillon et Fontenay-aux-Roses.',
      'Débit descendant en hausse de 13 % en moyenne, et jusqu’à 21 % dans certaines zones.',
      'Aucun nouvel équipement : la fonction est installée par une simple mise à jour logicielle.',
      'Bouygues Telecom prévoit un déploiement dans toute la France en 2027.',
    ],
    analysis:
      'Cet exemple montre que l’IA ne sert pas seulement aux assistants comme ChatGPT : elle peut aussi optimiser une infrastructure réseau. On améliore les performances en mettant à jour le logiciel, sans racheter de matériel, ce qui réduit les coûts. C’est la même logique que dans mon métier : bien configurer et mettre à jour l’existant avant d’acheter du neuf.',
  },
  {
    slug: 'cnil-sanction-mots-de-passe-en-clair',
    category: 'rgpd-cnil',
    title: 'Mots de passe stockés en clair : la CNIL sanctionne une entreprise de 5 millions d’euros',
    date: '2026-11-18',
    sources: [
      {
        label: 'CNIL — Conservation des mots de passe clients en clair : sanction de 5 millions d’euros',
        url: 'https://www.cnil.fr/fr/conservation-des-mots-de-passe-sanction-5-millions-deuros',
      },
      {
        label: 'CNIL — Mots de passe : recommandations pour maîtriser sa sécurité',
        url: 'https://www.cnil.fr/fr/mots-de-passe-recommandations-pour-maitriser-sa-securite',
      },
    ],
    summary:
      'La CNIL a infligé une amende de 5 millions d’euros à une entreprise qui conservait en clair, c’est-à-dire lisibles par n’importe qui, les mots de passe de ses clients. Le RGPD oblige pourtant à protéger les données personnelles par des mesures de sécurité adaptées.',
    keyPoints: [
      'Les mots de passe donnant accès aux espaces clients étaient stockés en clair, sans aucune protection.',
      'Des identifiants et mots de passe étaient partagés entre plusieurs salariés.',
      'Des données du formulaire de contact étaient conservées depuis plus de 10 ans, au-delà de la durée nécessaire.',
      'Le montant tient compte de la gravité des manquements, du nombre de personnes concernées et des moyens financiers de l’entreprise.',
      'La règle de la CNIL est simple : un mot de passe ne doit jamais être stocké en clair.',
    ],
    analysis:
      'Cette sanction montre que la sécurité fait partie du RGPD : une fuite de mots de passe en clair permettrait à un pirate d’accéder directement aux comptes des clients. Pour un technicien, les bonnes pratiques sont claires : ne jamais conserver un mot de passe dans un fichier ou un e-mail, utiliser un compte personnel par utilisateur plutôt qu’un compte partagé, et supprimer les données dont on n’a plus besoin.',
  },
  {
    slug: 'mica-fin-periode-transitoire',
    category: 'cryptomonnaies',
    title: 'Cryptomonnaies : depuis le 1er juillet 2026, seules les plateformes agréées MiCA peuvent exercer en France',
    date: '2026-07-06',
    sources: [
      {
        label: 'AMF — Fin de la période transitoire entre la loi Pacte et le règlement MiCA (communiqué)',
        url: 'https://www.amf-france.org/en/news-publications/news-releases/crypto-assets-end-pacte-law-and-european-mica-regulation-transitional-period-establishes-new-role',
      },
      {
        label: 'AMF — Rappel de la fin de la période transitoire au 1er juillet 2026',
        url: 'https://www.amf-france.org/en/news-publications/news/amf-reminds-digital-asset-service-providers-transitional-period-allowing-them-continue-providing',
      },
    ],
    summary:
      'MiCA est le règlement européen qui encadre les cryptomonnaies. Les plateformes qui étaient seulement enregistrées en France (les PSAN) avaient jusqu’au 1er juillet 2026 pour obtenir le nouvel agrément européen (PSCA). Depuis, une plateforme sans cet agrément n’a plus le droit de proposer ses services en France.',
    keyPoints: [
      'La période de transition entre l’ancien régime français (loi Pacte) et le règlement européen MiCA a pris fin le 1er juillet 2026.',
      'Les plateformes sans dossier d’agrément devaient organiser l’arrêt de leurs activités à partir du 30 mars 2026.',
      'Exercer sans agrément est puni de deux ans d’emprisonnement et de 30 000 € d’amende.',
      'L’AMF et l’autorité européenne (ESMA) conseillent aux épargnants de vérifier que leur plateforme figure sur la liste des prestataires agréés.',
    ],
    analysis:
      'Les cryptomonnaies passent d’un marché peu contrôlé à un cadre européen commun, comme pour les banques. Pour les utilisateurs, c’est plus de sécurité : une plateforme agréée doit respecter des règles de protection des clients et de cybersécurité. Le réflexe à retenir est le même qu’en informatique : vérifier la source avant de faire confiance.',
  },
  {
    slug: 'faille-openssh-alerte-cert-fr',
    category: 'cybersecurite',
    title: 'Faille dans OpenSSH : le CERT-FR alerte sur un contournement de l’authentification',
    date: '2026-11-05',
    sources: [
      {
        label: 'CERT-FR — Alerte CERTFR-2026-ALE-015 : vulnérabilité dans OpenSSH',
        url: 'https://cert.cyber.gouv.fr/alerte/CERTFR-2026-ALE-015/',
      },
      {
        label: 'CERT-FR — Bulletin d’actualité CERTFR-2026-ACT-047',
        url: 'https://www.cert.cyber.gouv.fr/actualite/CERTFR-2026-ACT-047',
      },
    ],
    summary:
      'Le CERT-FR, l’équipe de réponse aux incidents de l’ANSSI, a publié une alerte sur une faille d’OpenSSH, le logiciel qui permet de se connecter à distance à un serveur. Dans certaines configurations, un attaquant peut se connecter sans connaître le bon mot de passe.',
    keyPoints: [
      'Alerte CERTFR-2026-ALE-015 du 5 novembre 2026, faille référencée CVE-2026-123158.',
      'Versions concernées : OpenSSH antérieures à 10.6p2.',
      'Elle touche certains systèmes Linux (bibliothèque musl, sans PAM ou avec PAM désactivé) ; dans ce cas, elle est très facile à exploiter.',
      'Solution : appliquer la mise à jour. Sinon, désactiver l’authentification par mot de passe, ou le service SSH, puis redémarrer sshd.',
    ],
    analysis:
      'SSH est un outil de base de l’administrateur systèmes et réseaux : une faille dessus peut ouvrir la porte d’un serveur entier. Cette alerte rappelle trois bonnes pratiques : suivre les alertes du CERT-FR, appliquer rapidement les correctifs, et préférer l’authentification par clé à l’authentification par mot de passe.',
  },
]
