// Rehber (Libra) bir soruda hangi sekmeden söz edildiğini buradan anlar.
// Yapay zekâya gitmeden, anında çalışır.
export type AppId = 'journey' | 'projects' | 'skills' | 'contact'

export type GuideIntent = {
  app: AppId
  /** true: "projeleri göster" gibi bir gezinme isteği; sekmeyi açmak yeterli.
   *  false: gerçek bir soru; sekme açılır, cevabı sohbet servisi verir. */
  isCommand: boolean
}

// Sıra önemli: "iletişim için proje" bir iletişim isteğidir.
const KEYWORDS: [AppId, RegExp][] = [
  ['contact', /\b(iletisim|ulas|mail|e-?posta|cv\b|ozgecmis|contact|reach|resume)/],
  ['projects', /\b(proje|project)/],
  ['journey', /\b(deneyim|(?<!programlama )diller|(?<!programming )language|gorev|pozisyon|current role|staj|egitim|okul|universite|yolculu|experience|internship|education|journey)/],
  ['skills', /\b(yetenek|beceri|teknoloji|programlama|programming|skill|technolog)/],
]

const COMMAND = /\b(goster|show|open)|\bac(ar misin|abilir misin)?\b/

// "İletişim", "iletisim" ve "ILETISIM" aynı sayılsın.
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/ı/g, 'i')
    .trim()
}

export function findGuideIntent(text: string): GuideIntent | null {
  const normalized = normalize(text)
  const match = KEYWORDS.find(([, pattern]) => pattern.test(normalized))
  if (!match) return null
  return { app: match[0], isCommand: COMMAND.test(normalized) || normalized.split(/\s+/).length <= 2 }
}
