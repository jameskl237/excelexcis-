import type { IconComponent } from './Icons'
import { Brain, Search, Code, Archive, Megaphone, GraduationCap, ShoppingBag, BarChart, Newspaper, Car, Cloud, CatHead } from './Icons'

const icons: Record<string, IconComponent> = {
  brain: Brain,
  search: Search,
  code: Code,
  archive: Archive,
  megaphone: Megaphone,
  cap: GraduationCap,
  shop: ShoppingBag,
  chart: BarChart,
  newspaper: Newspaper,
  car: Car,
  cloud: Cloud,
  cat: CatHead,
}

/** Icône d'un pôle de service ou d'une solution, à partir de son nom. */
export function PoleIcon({ name }: { name: string }) {
  const Icon = icons[name]
  return Icon ? <Icon /> : null
}
