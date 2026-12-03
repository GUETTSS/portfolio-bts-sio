import { experiences } from '../../data/experience'
import { projectStatusLabels } from '../../data/projects'
import { fullName, headlineSentence, site } from '../../data/site'
import { skillCategories, skillLevels } from '../../data/skills'
import { veilleArticles, veilleCategories } from '../../data/veille'
import { asset } from '../../lib/assets'
import { showPlaceholders } from '../../lib/config'
import { isFilled } from '../../lib/content'
import { visibleProjects } from '../../lib/projects'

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

const routes = [
  { path: '/', label: 'Accueil' },
  { path: '/projets', label: 'Réalisations' },
  { path: '/parcours-bts', label: 'Parcours BTS SIO' },
  { path: '/veille', label: 'Veille technologique et juridique' },
]

const line = (text: string, tone: LineTone = 'default'): OutputLine => ({ text, tone })

function findProject(query: string) {
  const q = query.toLowerCase()
  const professional = visibleProjects.filter((project) => !project.code)
  const index = Number.parseInt(q, 10)
  if (!Number.isNaN(index) && String(index) === q) return professional[index - 1]
  return visibleProjects.find((project) => project.slug === q || project.code?.toLowerCase() === q)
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
    description: 'Liste des réalisations',
    run: () => {
      let index = 0
      return {
        lines: [
          line('Réf.  Réalisation'.padEnd(64) + 'Cadre', 'accent'),
          ...visibleProjects.map((project) => {
            const ref = project.code ?? String(++index)
            const status = project.status ? ` (${projectStatusLabels[project.status].toLowerCase()})` : ''
            return line(`${ref.padEnd(6)}${project.title.padEnd(58)}${project.setting}${status}`)
          }),
          line(''),
          line('Ouvrir une fiche : Open-Projet <réf.>   (ex. Open-Projet 1)', 'muted'),
        ],
      }
    },
  },
  {
    name: 'Open-Projet',
    aliases: ['open'],
    usage: 'Open-Projet <réf.>',
    description: 'Ouvre la fiche d’une réalisation',
    run: (args) => {
      if (!args[0]) return { lines: [line('Précisez la référence : Open-Projet 1', 'error')] }
      const project = findProject(args[0])
      if (!project) return { lines: [line(`Réalisation « ${args[0]} » introuvable. Tapez Get-Projets.`, 'error')] }
      return {
        lines: [line(`Ouverture de « ${project.title} »…`, 'success')],
        action: { type: 'navigate', to: `/projets/${project.slug}` },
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
      ]),
    }),
  },
  {
    name: 'Get-Veille',
    aliases: ['veille'],
    description: 'Thèmes de veille et articles publiés',
    run: () => ({
      lines: [
        ...veilleCategories.map((category) => {
          const count = veilleArticles.filter((article) => article.category === category.id).length
          return line(`  ${category.label.padEnd(30)}${count} article${count > 1 ? 's' : ''}`)
        }),
        ...(veilleArticles.length === 0 ? [line(''), line('Aucun article publié pour le moment.', 'muted')] : []),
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
        ['LinkedIn', site.contact.linkedin],
        ['GitHub', site.contact.github],
      ].filter(([, value]) => isFilled(value))
      return {
        lines:
          entries.length > 0
            ? entries.map(([label, value]) => line(`  ${label.padEnd(12)}${value}`))
            : [line('Les coordonnées sont disponibles dans la section Contact et sur le CV.', 'muted')],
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
    description: 'Ouvre une page (ex. cd projets)',
    run: (args) => {
      const target = (args[0] ?? '/')
        .replace(/^\.?\//, '')
        .replace(/\/$/, '')
        .toLowerCase()
      const route = routes.find((r) => r.path.slice(1) === target || (target === '~' && r.path === '/'))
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
