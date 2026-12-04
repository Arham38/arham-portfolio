import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: readonly string[], enabled = true): string {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) {
      setActiveId('')
      return
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) {
      setActiveId('')
      return
    }

    const visibleRatios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio)
          } else {
            visibleRatios.delete(entry.target.id)
          }
        }

        if (window.scrollY < 120) {
          setActiveId('')
          return
        }

        if (visibleRatios.size > 0) {
          let bestId = ''
          let bestRatio = -1
          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id)
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio
              bestId = id
            }
          }
          if (bestId) {
            setActiveId(bestId)
          }
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    const handleScroll = () => {
      if (window.scrollY < 120) {
        setActiveId('')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [enabled, sectionIds])

  return activeId
}
