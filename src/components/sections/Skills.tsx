import { motion, useReducedMotion } from 'framer-motion'
import type { IconType } from 'react-icons'
import { FaInfinity, FaJava } from 'react-icons/fa6'
import { LuBrainCircuit, LuChartLine, LuChartScatter } from 'react-icons/lu'
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { BlurFade, Container } from '@/components/ui'
import { skillPillNames, type SkillPillName } from '@/data/skills'

const SKILL_ICON_MAP: Record<SkillPillName, { icon: IconType; colorClass: string }> = {
  React: { icon: SiReact, colorClass: 'text-[#087EA4] dark:text-[#61DAFB]' },
  'Next.js': { icon: SiNextdotjs, colorClass: 'text-text' },
  TypeScript: { icon: SiTypescript, colorClass: 'text-[#3178C6]' },
  JavaScript: { icon: SiJavascript, colorClass: 'text-[#D97706] dark:text-[#F7DF1E]' },
  'Node.js': { icon: SiNodedotjs, colorClass: 'text-[#339933] dark:text-[#5FA04E]' },
  'Express.js': { icon: SiExpress, colorClass: 'text-text' },
  MongoDB: { icon: SiMongodb, colorClass: 'text-[#13AA52] dark:text-[#47A248]' },
  PostgreSQL: { icon: SiPostgresql, colorClass: 'text-[#336791] dark:text-[#699ECA]' },
  Supabase: { icon: SiSupabase, colorClass: 'text-[#16A34A] dark:text-[#3ECF8E]' },
  Python: { icon: SiPython, colorClass: 'text-[#3776AB] dark:text-[#60A5FA]' },
  Java: { icon: FaJava, colorClass: 'text-[#EA580C] dark:text-[#FB923C]' },
  'Tailwind CSS': { icon: SiTailwindcss, colorClass: 'text-[#0284C7] dark:text-[#38BDF8]' },
  'Redux Toolkit': { icon: SiRedux, colorClass: 'text-[#764ABC] dark:text-[#A78BFA]' },
  Git: { icon: SiGit, colorClass: 'text-[#F05032]' },
  GitHub: { icon: SiGithub, colorClass: 'text-text' },
  Postman: { icon: SiPostman, colorClass: 'text-[#FF6C37]' },
  Vite: { icon: SiVite, colorClass: 'text-[#646CFF] dark:text-[#A5B4FC]' },
  DevOps: { icon: FaInfinity, colorClass: 'text-[#0284C7] dark:text-[#38BDF8]' },
  Docker: { icon: SiDocker, colorClass: 'text-[#2496ED] dark:text-[#38BDF8]' },
  'Machine Learning': { icon: LuBrainCircuit, colorClass: 'text-[#7C3AED] dark:text-[#A78BFA]' },
  'Scikit-learn': { icon: SiScikitlearn, colorClass: 'text-[#F7931E] dark:text-[#FBBF24]' },
  Pandas: { icon: SiPandas, colorClass: 'text-[#150458] dark:text-[#818CF8]' },
  NumPy: { icon: SiNumpy, colorClass: 'text-[#2563EB] dark:text-[#60A5FA]' },
  Matplotlib: { icon: LuChartLine, colorClass: 'text-[#0369A1] dark:text-[#38BDF8]' },
  Seaborn: { icon: LuChartScatter, colorClass: 'text-[#0D9488] dark:text-[#2DD4BF]' },
}

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-6 sm:py-8">
      <Container className="space-y-4">
        <BlurFade delay={0.04}>
          <h2
            id="skills-heading"
            className="text-xl font-bold tracking-tight text-text sm:text-2xl"
          >
            Skills
          </h2>
        </BlurFade>

        <ul className="flex flex-wrap gap-2">
          {skillPillNames.map((name, index) => {
            const { icon: Icon, colorClass } = SKILL_ICON_MAP[name]
            return (
              <motion.li
                key={name}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.25,
                  delay: prefersReducedMotion ? 0 : index * 0.02,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="inline-flex cursor-default items-center gap-2 rounded-full border border-border bg-bg px-3.5 py-1.5 text-xs font-medium text-text shadow-sm transition-[transform,border-color,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:border-muted/50 hover:shadow motion-reduce:hover:translate-y-0 sm:text-sm dark:bg-surface"
              >
                <Icon size={15} className={`shrink-0 ${colorClass}`} aria-hidden="true" />
                <span>{name}</span>
              </motion.li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
