import { ateliers } from '../../data/ateliers'
import { certifications, certificationStatusLabels, certificationTracks } from '../../data/certifications'
import { experiences, missions } from '../../data/experience'
import { navigation } from '../../data/navigation'
import { projectStatusLabels } from '../../data/projects'
import { fullName, headlineSentence, site } from '../../data/site'
import { skillCategories, skillLevels } from '../../data/skills'
import { veilleArticles, veilleCategories } from '../../data/veille'
import { asset } from '../../lib/assets'
import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import { visibleProjects } from '../../lib/projects'
import { atelierPath, paths, projectPath } from '../../lib/routes'

/**
 * Commandes du terminal interactif. Toutes les réponses proviennent des fichiers
 * de données du portfolio : rien n'est simulé ni inventé.
 */

export type LineTone = 'default' | 'muted' | 'accent' | 'error' | 'success'

export interface OutputLine {
  text: string
  tone?: LineTone
}

export type TerminalAction =
  | { type: 'navigate'; to: string }
  | { type: 'theme'; theme: 'dark' | 'light' }
  | { type: 'open'; href: string }
  | { type: 'clear' }
  | { type: 'close' }

export interface CommandResult {
  lines: OutputLine[]
  action?: TerminalAction
}

interface Command {
  name: string
  aliases?: string[]
  usage?: string
  description: string
  run: (args: string[], context: { history: string[] }) => CommandResult
}

/** Pages du site : les rubriques du synoptique et les deux épreuves. */
const routes = [
  ...navigation.map((group) => ({ path: group.to, label: group.label })),
  { path: paths.e5, label: 'E5 — Tableau de synthèse' },
  { path: paths.e6, label: 'E6 — Situations professionnelles' },
].sort((a, b) => a.path.localeCompare(b.path))

/** Raccourcis de « cd » : codes d'épreuve et anciennes adresses. */
const routeAliases: Record<string, string> = {
  e5: paths.e5,
  e6: paths.e6,
  projets: paths.experience,
  realisations: paths.experience,
  'parcours-bts': paths.epreuves,
}

const line = (text: string, tone: LineTone = 'default'): OutputLine => ({ text, tone })

/** Fiche désignée par son numéro (Get-Projets), son code d'atelier (A1 à A4) ou son identifiant. */
function findSheet(query: string): { title: string; to: string } | undefined {
  const q = query.toLowerCase()
  const atelier = ateliers.find((item) => item.code.toLowerCase() === q || item.slug === q)
  if (atelier) return { title: atelier.title, to: atelierPath(atelier.slug) }
  const index = Number.parseInt(q, 10)
  const project =
    !Number.isNaN(index) && String(index) === q
      ? visibleProjects[index - 1]
      : visibleProjects.find((item) => item.slug === q)
  return project && { title: project.title, to: projectPath(project.slug) }
}

export const commands: Command[] = [
  {
    name: 'help',
    aliases: ['get-help', 'aide', '?'],
    description: 'Affiche la liste des commandes',
    run: () => ({
      lines: [
        line('Commandes disponibles :', 'accent'),
        ...commands.map((command) => line(`  ${(command.usage ?? command.name).padEnd(30)}${command.description}`)),
        line(''),
        line('Astuces : Tab complète une commande, ↑ et ↓ parcourent l’historique.', 'muted'),
      ],
    }),
  },
  {
    name: 'whoami',
    description: 'Présentation du candidat',
    run: () => ({
      lines: [
        line(fullName, 'accent'),
        line(headlineSentence),
        line(site.education),
        ...(site.availability.visible
          ? [
              line(
                `${site.availability.label}${site.availability.detail ? `, ${site.availability.detail}` : ''}`,
                'muted',
              ),
            ]
          : []),
      ],
    }),
  },
  {
    name: 'Get-Competences',
    aliases: ['competences', 'skills'],
    usage: 'Get-Competences [catégorie]',
    description: 'Compétences techniques et niveaux',
    run: (args) => {
      const filter = args.join(' ').toLowerCase()
      const categories = skillCategories.filter(
        (category) => !filter || category.title.toLowerCase().includes(filter) || category.id.includes(filter),
      )
      if (categories.length === 0) {
        return { lines: [line(`Aucune catégorie ne correspond à « ${filter} ».`, 'error')] }
      }
      return {
        lines: categories.flatMap((category) => [
          line(category.title, 'accent'),
          ...category.skills
            .filter((skill) => skill.verified !== false || showPlaceholders)
            .map((skill) => line(`  ${skill.name.padEnd(34)}${skillLevels[skill.level].label}`)),
          line(''),
        ]),
      }
    },
  },
  {
    name: 'Get-Projets',
    aliases: ['projets', 'ls-projets'],
    description: 'Réalisations en entreprise et personnelles',
    run: () => ({
      lines: [
        line('Réf.  Réalisation'.padEnd(64) + 'Cadre', 'accent'),
        ...visibleProjects.map((project, index) => {
          const status = project.status ? ` (${projectStatusLabels[project.status].toLowerCase()})` : ''
          return line(`${String(index + 1).padEnd(6)}${project.title.padEnd(58)}${project.setting}${status}`)
        }),
        line(''),
        line('Ouvrir une fiche : Open-Projet <réf.>   (ex. Open-Projet 1)', 'muted'),
        line('Projets d’atelier de la formation : Get-Ateliers', 'muted'),
      ],
    }),
  },
  {
    name: 'Get-Ateliers',
    aliases: ['ateliers'],
    description: 'Projets d’atelier professionnel (A1 à A4)',
    run: () => ({
      lines: [
        line('Réf.  Atelier professionnel', 'accent'),
        ...ateliers.map((atelier) => {
          const status = atelier.status ? `   (${projectStatusLabels[atelier.status].toLowerCase()})` : ''
          return line(`${atelier.code.padEnd(6)}${atelier.title}${status}`)
        }),
        line(''),
        line('Ouvrir une fiche : Open-Projet <réf.>   (ex. Open-Projet A1)', 'muted'),
      ],
    }),
  },
  {
    name: 'Open-Projet',
    aliases: ['open'],
    usage: 'Open-Projet <réf.>',
    description: 'Ouvre une fiche (réalisation ou atelier)',
    run: (args) => {
      if (!args[0]) return { lines: [line('Précisez la référence : Open-Projet 1   ou   Open-Projet A1', 'error')] }
      const sheet = findSheet(args[0])
      if (!sheet) {
        return { lines: [line(`Fiche « ${args[0]} » introuvable. Tapez Get-Projets ou Get-Ateliers.`, 'error')] }
      }
      return {
        lines: [line(`Ouverture de « ${sheet.title} »…`, 'success')],
        action: { type: 'navigate', to: sheet.to },
      }
    },
  },
  {
    name: 'Get-Experience',
    aliases: ['experience'],
    description: 'Expérience professionnelle',
    run: () => ({
      lines: experiences.flatMap((experience) => [
        line(experience.role, 'accent'),
        line(`${experience.company}, ${experience.location} (${experience.contract.toLowerCase()})`),
        line(''),
        ...experience.domains.flatMap((domain) => [
          line(domain.title, 'muted'),
          ...domain.items.map((item) => line(`  - ${item}`)),
        ]),
        line(''),
        line(`Missions présentées : ${missions.map((mission) => mission.label).join(', ')}.`, 'muted'),
        line('Ouvrir la rubrique : cd experience', 'muted'),
      ]),
    }),
  },
  {
    name: 'Get-Veille',
    aliases: ['veille'],
    description: 'Catégories de veille et articles publiés',
    run: () => ({
      lines: [
        ...veilleCategories.map((category) => {
          const count = veilleArticles.filter((article) => article.category === category.id).length
          return line(`  ${category.title.padEnd(36)}${count} article${count > 1 ? 's' : ''}`)
        }),
        ...(veilleArticles.length === 0 ? [line(''), line('Aucun article publié pour le moment.', 'muted')] : []),
      ],
    }),
  },
  {
    name: 'Get-Certifications',
    aliases: ['certifications'],
    description: 'Certifications et formations (option EF3)',
    run: () => ({
      lines: [
        ...certificationTracks.flatMap((track) => {
          const mine = certifications.filter((certification) => certification.track === track.id)
          return [
            line(track.label, mine.length > 0 ? 'accent' : 'muted'),
            ...mine.map((certification) =>
              line(`  ${certification.name.padEnd(44)}${certificationStatusLabels[certification.status]}`),
            ),
          ]
        }),
        ...(certifications.length === 0
          ? [line(''), line('Aucune certification déclarée pour le moment.', 'muted')]
          : []),
      ],
    }),
  },
  {
    name: 'Get-Contact',
    aliases: ['contact'],
    description: 'Coordonnées professionnelles',
    run: () => {
      const entries = [
        ['E-mail', site.contact.email],
        ['Téléphone', site.contact.phone],
        ['LinkedIn', site.contact.linkedin],
        ['GitHub', site.contact.github],
      ].filter(([, value]) => isFilled(value))
      return {
        lines:
          entries.length > 0
            ? entries.map(([label, value]) => line(`  ${label.padEnd(12)}${value}`))
            : [line('Coordonnées non renseignées pour le moment.', 'muted')],
      }
    },
  },
  {
    name: 'Open-CV',
    aliases: ['cv'],
    description: 'Ouvre le CV au format PDF',
    run: () =>
      isFilled(site.cv.href)
        ? { lines: [line('Ouverture du CV…', 'success')], action: { type: 'open', href: asset(site.cv.href) } }
        : { lines: [line('CV indisponible pour le moment.', 'error')] },
  },
  {
    name: 'Set-Theme',
    aliases: ['theme'],
    usage: 'Set-Theme clair|sombre',
    description: 'Change le thème du site',
    run: (args) => {
      const value = (args[0] ?? '').toLowerCase()
      if (value === 'clair' || value === 'light') {
        return { lines: [line('Thème clair activé.', 'success')], action: { type: 'theme', theme: 'light' } }
      }
      if (value === 'sombre' || value === 'dark') {
        return { lines: [line('Thème sombre activé.', 'success')], action: { type: 'theme', theme: 'dark' } }
      }
      return { lines: [line('Usage : Set-Theme clair   ou   Set-Theme sombre', 'error')] }
    },
  },
  {
    name: 'ls',
    aliases: ['dir', 'get-childitem'],
    description: 'Liste les pages du site',
    run: () => ({
      lines: routes.map((route) => line(`  ${route.path.padEnd(18)}${route.label}`)),
    }),
  },
  {
    name: 'cd',
    aliases: ['set-location'],
    usage: 'cd <page>',
    description: 'Ouvre une page (ex. cd epreuves/e5)',
    run: (args) => {
      const target = (args[0] ?? '/')
        .replace(/^\.?\//, '')
        .replace(/\/$/, '')
        .toLowerCase()
      const path = routeAliases[target] ?? (target === '~' ? '/' : `/${target}`)
      const route = routes.find((r) => r.path === path)
      if (!route) return { lines: [line(`Chemin « ${args[0]} » introuvable. Tapez ls.`, 'error')] }
      return { lines: [line(`→ ${route.label}`, 'success')], action: { type: 'navigate', to: route.path } }
    },
  },
  {
    name: 'Start-Presentation',
    aliases: ['presentation', 'oral'],
    description: 'Lance la visite guidée de l’oral',
    run: () => ({
      lines: [line('Visite guidée : → pour avancer, Échap pour quitter.', 'success')],
      action: { type: 'navigate', to: '/presentation' },
    }),
  },
  {
    name: 'Get-Date',
    aliases: ['date'],
    description: 'Date et heure actuelles',
    run: () => ({
      lines: [line(new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeStyle: 'short' }).format(new Date()))],
    }),
  },
  {
    name: 'history',
    aliases: ['get-history', 'h'],
    description: 'Historique des commandes',
    run: (_args, { history }) => ({
      lines: history.length
        ? history.map((entry, index) => line(`  ${String(index + 1).padStart(3)}  ${entry}`))
        : [line('Historique vide.', 'muted')],
    }),
  },
  {
    name: 'clear',
    aliases: ['cls', 'clear-host'],
    description: 'Efface l’écran',
    run: () => ({ lines: [], action: { type: 'clear' } }),
  },
  {
    name: 'exit',
    aliases: ['quit'],
    description: 'Ferme le terminal',
    run: () => ({ lines: [], action: { type: 'close' } }),
  },
]

/** Exécute une ligne de commande saisie. */
export function runCommand(input: string, history: string[]): CommandResult {
  const [rawName, ...args] = input.trim().split(/\s+/)
  if (!rawName) return { lines: [] }
  const name = rawName.toLowerCase()
  const command = commands.find((c) => c.name.toLowerCase() === name || c.aliases?.includes(name))
  if (!command) {
    return {
      lines: [
        line(`${rawName} : le terme « ${rawName} » n’est pas reconnu comme nom d’applet de commande.`, 'error'),
        line('Tapez help pour afficher la liste des commandes.', 'muted'),
      ],
    }
  }
  return command.run(args, { history })
}

/** Complétion : nom de commande commençant par la saisie. */
export function completeCommand(input: string): string | null {
  const value = input.trim().toLowerCase()
  if (!value || value.includes(' ')) return null
  const names = commands.flatMap((c) => [c.name, ...(c.aliases ?? [])])
  const match = names.find((name) => name.toLowerCase().startsWith(value))
  return match ?? null
}
