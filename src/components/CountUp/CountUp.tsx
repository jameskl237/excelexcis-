import { useEffect, useRef, useState } from 'react'

/** Chiffre qui se compte quand il apparaît à l'écran (« 16 ans », « 100+ », « 6 »). */
export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : ''
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(match ? 0 : null)

  useEffect(() => {
    if (!match || !ref.current) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(target); return }
    let raf = 0
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setShown(Math.round(eased * target))
        if (t < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    obs.observe(ref.current)
    return () => { obs.disconnect(); cancelAnimationFrame(raf) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  if (!match) return <span>{value}</span>
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{shown}{suffix}</span>
    </span>
  )
}
