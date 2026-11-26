import { useEffect, useRef } from 'react'

export type ComputerMood = 'idle' | 'thinking' | 'happy'

// Ekrandaki yüzün merkezden en fazla kayacağı mesafe (SVG birimi).
const LOOK = 4

// Mini bilgisayar Libra. Ekrandaki yüz imlece doğru kayar; düşünürken üç
// nokta gösterir, sevinince gülümsemesi büyür ve zıplar. Konumu CSS
// değişkeniyle güncelliyoruz ki her fare hareketinde React yeniden çizim yapmasın.
export function Computer(props: { mood: ComputerMood; label: string; onPet: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function look(e: PointerEvent) {
      const computer = ref.current
      if (!computer) return
      const box = computer.getBoundingClientRect()
      const dx = e.clientX - (box.left + box.width / 2)
      const dy = e.clientY - (box.top + box.height / 2)
      const distance = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, distance / 200) * LOOK
      computer.style.setProperty('--look-x', `${(dx / distance) * reach}px`)
      computer.style.setProperty('--look-y', `${(dy / distance) * reach}px`)
    }
    window.addEventListener('pointermove', look)
    return () => window.removeEventListener('pointermove', look)
  }, [])

  return (
    <button ref={ref} type="button" className={`pc pc-${props.mood}`} aria-label={props.label} onClick={props.onPet}>
      <svg viewBox="16 12 88 96" aria-hidden="true">
        <rect className="pc-case" x="18" y="14" width="84" height="72" rx="14" />
        <rect className="pc-screen" x="28" y="24" width="64" height="48" rx="8" />
        {props.mood === 'thinking' ? (
          <g className="pc-dots">
            <circle cx="46" cy="48" r="4" />
            <circle cx="60" cy="48" r="4" />
            <circle cx="74" cy="48" r="4" />
          </g>
        ) : (
          <g className="pc-face">
            <path d="M42 44 q5 -7 10 0 M68 44 q5 -7 10 0" />
            <path d={props.mood === 'happy' ? 'M46 54 q14 17 28 0' : 'M48 56 q12 11 24 0'} />
          </g>
        )}
        <rect className="pc-neck" x="50" y="86" width="20" height="10" />
        <rect className="pc-case" x="32" y="96" width="56" height="10" rx="5" />
      </svg>
    </button>
  )
}
