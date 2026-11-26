import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { useLocale } from '../../application/state/useLocale'
import { translate } from '../i18n/translations'

type Pending = { href: string; x: number; y: number }

// İçindeki her dış bağlantı ve e-posta bağlantısı için gitmeden önce sorar.
// Soru, sayfayı karartmadan tıklanan yerin yanında küçük bir kutuda çıkar.
export function LinkGuard(props: { children: ReactNode }) {
  const { locale } = useLocale()
  const [pending, setPending] = useState<Pending | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const isMail = pending?.href.startsWith('mailto:') ?? false

  useEffect(() => {
    if (!pending) return
    // Yanlışlıkla Enter'a basılırsa gidilmesin: odak "Vazgeç"te.
    cancelRef.current?.focus()

    // Tıklanan yerin altında dursun; ekrandan taşacaksa içeri çek.
    const box = boxRef.current
    if (box) {
      const margin = 12
      const { offsetWidth: width, offsetHeight: height } = box
      const left = Math.max(margin, Math.min(pending.x - width / 2, window.innerWidth - width - margin))
      const below = pending.y + margin
      const top = below + height > window.innerHeight ? Math.max(margin, pending.y - height - margin) : below
      box.style.left = `${left}px`
      box.style.top = `${top}px`
    }

    function closeOutside(e: PointerEvent) {
      if (!boxRef.current?.contains(e.target as Node)) setPending(null)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [pending])

  function intercept(e: MouseEvent) {
    const link = (e.target as HTMLElement).closest('a')
    const href = link?.getAttribute('href')
    if (!link || !href || !/^(https?:|mailto:)/.test(href)) return
    e.preventDefault()
    // Klavyeyle açıldıysa fare konumu yoktur; bağlantının kendisini kullan.
    const rect = link.getBoundingClientRect()
    setPending({ href, x: e.clientX || rect.left + rect.width / 2, y: e.clientY || rect.bottom })
  }

  function confirm() {
    if (!pending) return
    if (isMail) window.location.href = pending.href
    else window.open(pending.href, '_blank', 'noopener,noreferrer')
    setPending(null)
  }

  return (
    <div className="link-guard" onClickCapture={intercept}>
      {props.children}
      {pending && (
        <div
          ref={boxRef}
          className="confirm"
          role="alertdialog"
          aria-labelledby="confirm-title"
          onKeyDown={(e) => e.key === 'Escape' && setPending(null)}
        >
          <h2 id="confirm-title">{translate('linkConfirmTitle', locale)}</h2>
          <p className="confirm-target">
            {pending.href.replace(/^(mailto:|https?:\/\/(www\.)?)/, '').split('?')[0]}
          </p>
          <p>{translate(isMail ? 'linkConfirmMail' : 'linkConfirmSite', locale)}</p>
          <div className="confirm-actions">
            <button type="button" className="confirm-cancel" ref={cancelRef} onClick={() => setPending(null)}>
              {translate('linkConfirmNo', locale)}
            </button>
            <button type="button" onClick={confirm}>
              {translate('linkConfirmYes', locale)}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
