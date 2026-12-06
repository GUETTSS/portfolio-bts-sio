import {
  Award,
  BadgeCheck,
  BookOpen,
  Boxes,
  Briefcase,
  Building2,
  Cloud,
  Coins,
  Compass,
  Container,
  FileText,
  Fingerprint,
  GraduationCap,
  Headset,
  KeyRound,
  Laptop,
  Layers,
  MonitorCog,
  Network,
  Newspaper,
  RadioTower,
  Route,
  Scale,
  Server,
  ShieldCheck,
  SquareTerminal,
  Target,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { IconKey } from '../../types/content'

const icons: Record<IconKey, LucideIcon> = {
  laptop: Laptop,
  shield: ShieldCheck,
  fingerprint: Fingerprint,
  key: KeyRound,
  terminal: SquareTerminal,
  container: Container,
  server: Server,
  network: Network,
  cloud: Cloud,
  workflow: Workflow,
  wrench: Wrench,
  headset: Headset,
  monitor: MonitorCog,
  users: Users,
  boxes: Boxes,
  layers: Layers,
  graduation: GraduationCap,
  briefcase: Briefcase,
  target: Target,
  book: BookOpen,
  award: Award,
  newspaper: Newspaper,
  file: FileText,
  compass: Compass,
  radio: RadioTower,
  scale: Scale,
  coins: Coins,
  badge: BadgeCheck,
  route: Route,
  building: Building2,
}

interface IconProps {
  name: IconKey
  className?: string
  strokeWidth?: number
}

/** Icône Lucide à partir d'une clé déclarée dans les fichiers de données. */
export function Icon({ name, className, strokeWidth = 1.25 }: IconProps) {
  const Component = icons[name]
  return <Component aria-hidden="true" className={className} strokeWidth={strokeWidth} />
}
