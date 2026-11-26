import type { Language } from '../../domain/entities/Language.js'
import type { Locale } from '../../domain/entities/Locale.js'

// Gerçek dil verisi — güncel CV'den taşındı, dile göre `languages[locale]`.
export const languages: Record<Locale, Language[]> = {
  tr: [
    { name: 'Türkçe', level: 'Ana dil' },
    { name: 'İngilizce', level: 'Orta-İleri Seviye (B2)' },
  ],
  en: [
    { name: 'Turkish', level: 'Native' },
    { name: 'English', level: 'Upper-Intermediate (B2)' },
  ],
}
