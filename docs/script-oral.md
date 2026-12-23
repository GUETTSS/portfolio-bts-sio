# Script de l’oral — 10 minutes

Présentation du portfolio d’Imad Guettouche, BTS SIO option SISR.

**Principe** : je parle en naviguant sur le site, une rubrique après l’autre, dans l’ordre du menu.
Les indications **→ entre flèches** disent quelle page ouvrir. Tout le contenu vient de mes
vraies réalisations (je ne dois rien inventer).

| Temps         | Partie                     | Page du site                        |
| ------------- | -------------------------- | ----------------------------------- |
| 0:00 – 1:30   | Introduction et parcours   | Accueil                             |
| 1:30 – 2:30   | Entreprise et école        | Accueil (bas de page)               |
| 2:30 – 4:00   | Épreuves E5 et E6          | Épreuves                            |
| 4:00 – 4:30   | Atelier professionnel      | Atelier professionnel               |
| 4:30 – 7:30   | Expérience professionnelle | Expérience → Déploiement des postes |
| 7:30 – 9:00   | Veille                     | Veille                              |
| 9:00 – 9:30   | Certifications             | Certifications                      |
| 9:30 – 10:00  | Conclusion                 | Accueil                             |

Rythme visé : environ 130 mots par minute. Si je suis en retard, je raccourcis la partie
« autres missions » (4 phrases au lieu de 8), jamais le projet phare.

---

## 1. Introduction et parcours — 1 min 30

**→ Accueil**

> Bonjour, je m’appelle Imad Guettouche. Je suis étudiant en BTS SIO, option SISR, en alternance
> chez Ingetis, et je suis technicien IT et assistant DSI à l’Hôtel Costes depuis 2025.
>
> Je vais vous présenter mon portfolio. Il suit le plan demandé par l’école : l’accueil, les
> épreuves, l’atelier professionnel, la veille, les certifications et mon expérience
> professionnelle. Je vais le parcourir avec vous dans cet ordre.

**→ descendre sur « Qui suis-je ? » et le parcours**

> Mon parcours en quelques dates : j’ai obtenu un bac général en 2024 au lycée Eugène Hénaff,
> avec les spécialités mathématiques et SES. En 2025, j’ai commencé le BTS SIO en alternance.
> En parallèle, j’ai aussi travaillé comme agent de nuit à l’Hôtel de La Trémoille, ce qui m’a
> appris à gérer les imprévus en autonomie.
>
> Mon objectif après le BTS, c’est un Bachelor Ingénierie No Code, IA et Business Solutions à
> l’ESGI, en alternance, à la rentrée 2027, pour concevoir des automatisations et des outils
> utiles aux équipes métier.

## 2. L’entreprise et l’école — 1 min

**→ descendre sur « L’entreprise : Hôtel Costes »**

> L’Hôtel Costes est un hôtel 5 étoiles à Paris. Le service informatique gère un parc de plus de
> 78 postes, répartis sur deux bâtiments, avec Microsoft 365 entièrement dans le cloud.
>
> Mon rôle, c’est technicien IT et assistant DSI : je déploie et j’administre les postes,
> je gère une partie de Microsoft 365, je participe à la supervision du réseau et j’assiste
> les équipes de l’hôtel.

**→ descendre sur « L’école : Ingetis »**

> À l’école, les labs complètent ce que je fais en entreprise : Windows Server 2022 et Active
> Directory sur VMware, Cisco Packet Tracer pour le réseau, et la gestion d’Active Directory et
> d’Intune en PowerShell.

## 3. Épreuves E5 et E6 — 1 min 30

**→ Épreuves**

> Pour l’épreuve E5, le tableau de synthèse relie mes réalisations aux six compétences du bloc 1 :
> gérer le patrimoine informatique, répondre aux incidents, développer la présence en ligne,
> travailler en mode projet, mettre à disposition un service et organiser son développement
> professionnel.
>
> Le voici : une ligne par réalisation, en entreprise et en formation, et une colonne par
> compétence. Par exemple, le déploiement Autopilot couvre quatre compétences : la gestion du
> parc (C1), les incidents (C2), le mode projet (C4) et la mise à disposition d’un service (C5).

**→ descendre sur « E6 — Situations professionnelles »**

> Pour l’épreuve E6, je présente deux situations.
>
> La situation réseau est un TP de formation : la mise en place des services réseau d’une
> infrastructure Windows Server. J’avais trois serveurs Windows Server 2022 et deux réseaux,
> LAN01 et LAN02. TP-SRV2 sert de routeur entre les deux réseaux, avec du NAT pour l’accès à
> Internet. TP-SRV1 et TP-SRV3 gèrent le DNS, avec deux zones, guettouche.local et imad.lan, et
> le DHCP.
>
> Deux points importants : le DHCP ne traverse pas un routeur, donc j’ai mis un agent de relais
> DHCP sur TP-SRV2 ; et j’ai configuré le basculement DHCP entre TP-SRV1 et TP-SRV3, pour que
> les postes reçoivent toujours une adresse si un serveur tombe en panne.

**→ montrer la capture du test final**

> Pour valider, un client de chaque réseau obtient automatiquement son adresse, sa passerelle et
> son serveur DNS, et un ping vers 8.8.8.8 prouve que l’accès à Internet fonctionne.
>
> La situation système, c’est mon projet en entreprise : le déploiement automatisé des postes
> avec Windows Autopilot et Intune, que je vais détailler dans la partie expérience.

## 4. Atelier professionnel — 30 s

**→ Atelier professionnel**

> En formation, j’ai trois ateliers, présentés sur cette page :
> A1, Active Directory, sur Windows Server 2022 virtualisé sous VMware, administré en PowerShell ;
> A2, GLPI, pour la gestion de parc et les tickets d’assistance ;
> et A3, la cybersécurité, avec trois attestations de l’ANSSI, de la CNIL et de Cybermalveillance.
>
> Ces ateliers sont des projets de formation, à ne pas confondre avec mes missions en
> entreprise, que je vous présente maintenant.

## 5. Expérience professionnelle — 3 min

**→ Expérience**

> En entreprise, mes missions se regroupent en cinq domaines : le déploiement des postes,
> Intune et Microsoft 365, l’automatisation, le réseau et le parc, et le support.

### Le projet phare : le déploiement automatisé des postes — 1 min 30

**→ cliquer sur « Déploiement automatisé des postes »**

> Mon projet phare, c’est le déploiement automatisé des postes avec Windows Autopilot et Intune.
> L’objectif : qu’un poste Windows soit prêt à l’emploi dès son premier démarrage, sans
> configuration manuelle poste par poste.
>
> J’ai configuré les profils Autopilot et des groupes dynamiques dans Entra ID, avec le retrait
> des droits administrateur locaux pour les utilisateurs.
>
> Pour enregistrer les postes, j’utilise trois commandes PowerShell : la première autorise les
> scripts dans la fenêtre, la deuxième télécharge le script officiel Get-WindowsAutopilotInfo,
> et la troisième envoie le hash matériel du poste directement dans Intune.
>
> Ensuite, on a mis en production progressivement, service par service, avec des tests, un suivi
> d’avancement et de la documentation.
>
> La difficulté principale, ce sont les échecs d’enrôlement : un poste bloqué à la page d’état
> d’inscription, l’ESP, ou un numéro de série absent. Dans ce cas, je diagnostique l’échec et
> j’escalade au constructeur si besoin.
>
> Résultat : plus de 30 postes déployés de cette façon.

### Les autres missions — 1 min

**→ « Mission suivante », ou revenir à Expérience**

> Sur Intune et Microsoft 365, je fais du packaging d’applications Win32, comme Firefox, Webex,
> VLC, 7-Zip ou TeamViewer, avec des scripts de détection. Je suis aussi la conformité BitLocker,
> et je gère Exchange Online et SharePoint : boîtes partagées, délégations et incidents de
> messagerie.
>
> En automatisation, en plus du script d’enregistrement des postes, j’ai mis en place une
> synchronisation automatique d’un enregistreur audio vers SharePoint, et j’ai réalisé un
> prototype d’assistant IA sous Copilot Studio.
>
> Côté réseau, je supervise les switchs Alcatel avec OmniVista 2500, j’ai créé un modèle d’audit
> technique des chambres, qui couvre le Wi-Fi, les switchs, l’IPTV et la VoIP, et j’ai participé
> à la cartographie du SI, avec plus de 20 prestataires.
>
> Enfin, le support : j’assiste les équipes de l’hôtel, je suis les tickets des prestataires et
> j’accompagne les utilisateurs sur les applications hôtelières comme OPERA Cloud et Simphony.

### Le projet personnel — 30 s

**→ descendre sur « Projet personnel »**

> À titre personnel, je développe Costes IT Universe, une application web interne pour l’équipe
> informatique : un point d’accès central à nos outils et à nos informations. Je la développe
> avec l’assistance de l’IA. Deux évolutions sont en cours : un module de tickets basé sur GLPI,
> et un outil d’aide à la mise à jour des packages Intune.

## 6. Veille — 1 min 30

**→ Veille**

> Ma veille est organisée en quatre thèmes : la 5G et l’IA, le RGPD et la CNIL, les
> cryptomonnaies et la cybersécurité. J’ai créé une alerte Google Alertes par thème : je reçois
> les nouveaux articles par e-mail chaque semaine, puis je vérifie l’information sur la source
> officielle. Pour chaque thème, j’ai un article daté, avec ses sources
> officielles : l’IA dans les antennes 5G de Bouygues Telecom, une sanction de la CNIL, la fin de
> la période de transition MiCA pour les cryptomonnaies, et une alerte du CERT-FR sur OpenSSH.
>
> Je vais vous en présenter un.

**→ cliquer sur « Mots de passe stockés en clair »**

> Le 18 novembre 2026, la CNIL a sanctionné une entreprise de 5 millions d’euros.
> Elle conservait en clair, donc lisibles par n’importe qui, les mots de passe des espaces de
> ses clients. La CNIL a aussi relevé des identifiants partagés entre plusieurs salariés, et des
> données de contact conservées depuis plus de dix ans.
>
> Ce que j’en retiens : la sécurité fait partie du RGPD. Une fuite de mots de passe en clair
> donnerait directement accès aux comptes des clients. Pour un technicien, les règles sont
> simples : jamais de mot de passe dans un fichier ou un e-mail, un compte personnel par
> utilisateur plutôt qu’un compte partagé, et supprimer les données dont on n’a plus besoin.

**Si le jury demande un autre article** : ouvrir celui du thème demandé et suivre le même plan
(sujet et date → ce qu’il faut retenir → mon analyse). Les quatre articles sont résumés en
annexe, à la fin de ce document.

## 7. Certifications — 30 s

**→ Certifications**

> En complément de la formation, j’ai obtenu trois attestations en 2025 : SecNumacadémie de
> l’ANSSI, sur les bases de la cybersécurité ; L’Atelier RGPD de la CNIL, sur la protection des
> données personnelles ; et SensCyber, de Cybermalveillance.gouv.fr.

## 8. Conclusion — 30 s

**→ revenir à l’Accueil**

> Pour conclure : cette alternance m’a permis de travailler sur un vrai projet de déploiement,
> de la configuration jusqu’à la mise en production, dans un environnement exigeant.
> Elle m’a donné envie d’aller plus loin vers l’automatisation, le no code et l’IA, d’où mon projet de
> Bachelor à l’ESGI.
>
> Merci de votre attention, je suis prêt à répondre à vos questions.

---

## Questions probables du jury (réponses courtes)

Réponses à dire avec mes mots, en deux ou trois phrases. Si je ne sais pas, je le dis et
j’explique comment je chercherais.

### Projet Autopilot (E6 Système, expérience)

- **Pourquoi Autopilot plutôt qu’une image (master) classique ?** → Avec une image, il faut
  maintenir un master et passer sur chaque poste pour l’installer. Avec Autopilot, le poste
  part de la version de Windows déjà installée : à la première connexion à Internet, il
  s’enregistre et récupère automatiquement sa configuration et ses applications depuis Intune.
  C’est adapté à un environnement 100 % cloud comme celui de l’hôtel, et chaque poste est
  configuré de la même façon.
- **Que se passe-t-il si un poste échoue à l’enrôlement ?** → Je diagnostique l’échec sur la
  page d’état d’inscription (ESP), je vérifie que le poste est bien enregistré avec son numéro
  de série et son hash matériel, puis j’escalade au constructeur si besoin.
- **C’est quoi le hash matériel ?** → Une empreinte unique de l’ordinateur, calculée à partir
  de ses composants. C’est grâce à elle que le service Autopilot reconnaît le poste.
- **Comment un poste neuf sait-il qu’il appartient à l’hôtel ?** → Son hash matériel est
  enregistré dans Intune. Au premier démarrage connecté à Internet, Windows interroge le
  service Autopilot, qui le reconnaît et affiche directement la connexion au compte de
  l’entreprise.
- **Que font les 3 commandes ?** → Set-ExecutionPolicy Bypass autorise les scripts, seulement
  pour la fenêtre ouverte ; Install-Script télécharge le script officiel
  Get-WindowsAutopilotInfo ; Get-WindowsAutopilotInfo -Online envoie le hash matériel dans
  Intune.
- **Bypass, ce n’est pas dangereux ?** → Non, grâce à -Scope Process : le blocage des scripts
  n’est levé que dans cette fenêtre PowerShell. Dès qu’on la ferme, la sécurité normale
  revient. Et le script vient de la source officielle de Microsoft, la PowerShell Gallery.
- **Comment lancer les commandes sur un poste neuf ?** → À l’écran d’installation de Windows,
  Maj + F10 ouvre une invite de commandes ; on tape « powershell » puis les 3 commandes.
- **C’est quoi l’ESP ?** → La page d’état d’inscription : l’écran qui s’affiche pendant la
  première configuration et qui bloque l’accès au poste tant que les applications et paramètres
  obligatoires ne sont pas installés.
- **Pourquoi retirer les droits administrateur locaux ?** → C’est le principe du moindre
  privilège : l’utilisateur ne peut pas installer de logiciel non autorisé ni désactiver les
  protections, et un logiciel malveillant lancé par l’utilisateur a beaucoup moins de pouvoir
  sur le poste. Les applications nécessaires sont installées par Intune à la place.
- **Qu’est-ce qu’un groupe dynamique Entra ID ?** → Un groupe dont les membres sont ajoutés et
  retirés automatiquement selon une règle sur leurs propriétés. Par exemple, une règle peut
  regrouper tous les appareils enregistrés dans Autopilot : chaque nouveau poste entre dans le
  groupe et reçoit automatiquement les bons profils, sans action manuelle.
- **Comment fonctionne la règle de détection d’une application Win32 ?** → Après
  l’installation, Intune vérifie que l’application est bien présente : un fichier ou un dossier
  (par exemple l’exécutable et sa version), une clé de registre, un code produit MSI ou un
  script PowerShell. Si la règle ne trouve rien, l’installation est considérée en échec ; si
  l’application est déjà là, Intune ne la réinstalle pas.
- **À quoi sert BitLocker ?** → À chiffrer le disque : si un ordinateur est perdu ou volé, ses
  données restent illisibles. Je suis la conformité BitLocker des postes dans Intune.
- **Quelle compétence du bloc 1 illustre le mieux ce projet ?** → Surtout « mettre à disposition
  des utilisateurs un service informatique » (C5) : des postes prêts à l’emploi. Et aussi
  « travailler en mode projet » (C4) : mise en production progressive, suivi et documentation.
  (À garder cohérent avec mon tableau de synthèse.)
- **Différence entre Active Directory et Entra ID ?** → Active Directory est l’annuaire installé
  sur un serveur local de l’entreprise ; Entra ID est l’annuaire de Microsoft dans le cloud,
  utilisé avec Microsoft 365 et Intune. À l’hôtel, tout est dans le cloud, donc avec Entra ID ;
  Active Directory, je le pratique en formation.

### Situation réseau (E6 Réseau)

- **Pourquoi un agent de relais DHCP ?** → Les demandes DHCP sont envoyées en diffusion
  (broadcast), et un routeur ne transmet pas la diffusion : le relais les fait passer d’un
  réseau à l’autre.
- **À quoi sert le basculement DHCP ?** → Deux serveurs partagent les mêmes étendues : si l’un
  tombe en panne, l’autre continue de distribuer les adresses.
- **Différence entre zone DNS principale et secondaire ?** → La principale est modifiable ; la
  secondaire est une copie en lecture seule, qui sert de secours.
- **À quoi sert le NAT ?** → À faire sortir sur Internet plusieurs machines d’un réseau privé
  avec une seule adresse : le routeur remplace l’adresse privée par la sienne. C’est ce qui
  permet le ping vers 8.8.8.8 depuis le LAN01.
- **Que veut dire /18 dans 172.16.64.1 /18 ?** → Les 18 premiers bits identifient le réseau
  (masque 255.255.192.0) ; le reste sert à numéroter les machines, soit 16 382 adresses
  utilisables.

### Veille

- **Comment faites-vous votre veille ?** → Avec Google Alertes : une alerte par thème, par
  exemple « CNIL sanction » ou « CERT-FR alerte », que je reçois par e-mail chaque semaine.
  Ensuite, je vérifie l’information sur la source officielle : la CNIL pour le RGPD, l’AMF pour
  les cryptomonnaies, le CERT-FR pour la sécurité, et les communiqués des entreprises pour la
  5G. Pour chaque article, je note la date, la source, ce qu’il faut retenir et mon analyse.
- **Pourquoi vérifier sur la source officielle ?** → Google Alertes remonte aussi des articles
  de blogs ou de sites peu fiables : la source officielle garantit que l’information est exacte.
- **Pourquoi la CNIL ne cite pas le nom de l’entreprise ?** → Elle a choisi de ne pas la nommer :
  le but est de rappeler les règles à toutes les entreprises.

## Avant l’oral

- Ouvrir le site une première fois avec du réseau : il reste ensuite consultable hors ligne.
- Tester l’affichage sur l’écran ou le vidéoprojecteur de la salle.
- Répéter avec un chronomètre au moins deux fois, à voix haute.

---

## Annexe — mes quatre articles de veille en 30 secondes

Pour chaque article : **le sujet**, **les chiffres à retenir**, **mon analyse en une phrase**.

### 5G et IA — 4 décembre 2026

Bouygues Telecom et Ericsson ont mis de l’intelligence artificielle dans les antennes 5G. L’IA
choisit en temps réel la meilleure façon d’envoyer les données à chaque téléphone.

- Test du 28 septembre au 9 octobre 2026 dans quatre villes au sud de Paris.
- Débit en hausse de 13 % en moyenne, jusqu’à 21 % par endroits.
- Simple mise à jour logicielle, sans nouvelle antenne ; déploiement national prévu en 2027.

**Mon analyse** : l’IA peut optimiser une infrastructure existante sans racheter de matériel.

### RGPD et CNIL — 18 novembre 2026

La CNIL a sanctionné une entreprise de 5 millions d’euros pour des mots de passe clients
stockés en clair.

- Mots de passe en clair, identifiants partagés entre salariés, données gardées plus de 10 ans.
- Règle de la CNIL : un mot de passe ne doit jamais être stocké en clair.

**Mon analyse** : la sécurité fait partie du RGPD ; pas de mot de passe en clair, pas de compte
partagé, pas de données conservées sans raison.

### Cryptomonnaies — 6 juillet 2026

Depuis le 1er juillet 2026, seules les plateformes agréées par le règlement européen MiCA
peuvent proposer leurs services en France.

- Fin de la période de transition entre la loi Pacte (régime français) et MiCA (règlement
  européen).
- Exercer sans agrément : jusqu’à deux ans de prison et 30 000 € d’amende.
- Conseil de l’AMF : vérifier que sa plateforme est sur la liste des prestataires agréés.

**Mon analyse** : les cryptomonnaies ont désormais un cadre européen commun, plus protecteur
pour les utilisateurs.

### Cybersécurité — 5 novembre 2026

Le CERT-FR (ANSSI) alerte sur une faille d’OpenSSH qui permet, dans certaines configurations
Linux, de se connecter sans le bon mot de passe.

- Alerte CERTFR-2026-ALE-015 ; versions d’OpenSSH antérieures à 10.6p2.
- Solution : mettre à jour ; sinon désactiver l’authentification par mot de passe, puis
  redémarrer sshd.

**Mon analyse** : suivre les alertes du CERT-FR, appliquer vite les correctifs et préférer
l’authentification par clé SSH.

### Vocabulaire à savoir expliquer

- **RGPD** : règlement européen sur la protection des données personnelles.
- **CNIL** : autorité française qui contrôle le respect du RGPD et peut sanctionner.
- **MiCA** : règlement européen qui encadre les cryptomonnaies. **AMF** : le gendarme
  français des marchés financiers.
- **CERT-FR** : équipe de l’ANSSI qui publie les alertes de sécurité.
- **CVE** : identifiant unique d’une faille de sécurité connue.
- **SSH** : protocole de connexion à distance sécurisée à un serveur.
