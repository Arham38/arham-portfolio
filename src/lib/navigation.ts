export interface NavItem {
  id: string
  label: string
  href: string
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
] as const

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id)
