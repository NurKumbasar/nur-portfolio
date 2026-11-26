import type { Locale } from '../../domain/entities/Locale'

// Her arayüz metni için TR ve EN karşılığı bir arada.
// Kullanımı: translations.experienceTitle[locale]
// `[locale]` kısmı YENİ bir şey: obje.sabitIsim yerine obje[degisken]
// kullanıyoruz — `locale` değişkeninin DEĞERİNE göre ('tr' ya da 'en')
// hangi alana erişileceği ÇALIŞMA ZAMANINDA belirleniyor.
export const translations = {
  introSummary: {
    tr: "KoçSistem'de ürün ve yazılım geliştirme alanında yarı zamanlı çalışan bir bilgisayar mühendisliği öğrencisiyim. Web uygulamaları, yazılım testi ve proje yönetimi alanlarında deneyimim var.",
    en: 'I am a computer engineering student working part-time in product and software development at KoçSistem, with experience in web applications, software testing and project management.',
  },
  journeyTitle: { tr: 'Yolculuğum', en: 'My Journey' },
  journeyCurrentBadge: { tr: 'Şu an', en: 'Current' },
  experienceTitle: { tr: 'Deneyim', en: 'Experience' },
  educationTitle: { tr: 'Eğitim', en: 'Education' },
  skillsTitle: { tr: 'Yetenekler', en: 'Skills' },
  projectsTitle: { tr: 'Projeler', en: 'Projects' },
  projectCode: { tr: 'Kod', en: 'Code' },
  projectDemo: { tr: 'Demo', en: 'Demo' },
  languagesTitle: { tr: 'Diller', en: 'Languages' },
  contactTitle: { tr: 'İletişim', en: 'Contact' },
  formName: { tr: 'Ad Soyad', en: 'Full Name' },
  formEmail: { tr: 'E-posta', en: 'Email' },
  formTopic: { tr: 'Konu', en: 'Subject' },
  formMessage: { tr: 'Mesaj', en: 'Message' },
  formSubmit: { tr: 'Mesajı gönder', en: 'Send message' },
  formSending: { tr: 'Gönderiliyor...', en: 'Sending...' },
  formSuccess: {
    tr: 'Mesajınız gönderildi, teşekkürler.',
    en: 'Your message has been sent. Thank you.',
  },
  formError: {
    tr: 'Mesaj gönderilemedi. Lütfen tekrar deneyin.',
    en: 'Your message could not be sent. Please try again.',
  },
  languageToggleLabel: { tr: 'EN', en: 'TR' },
  appsLabel: { tr: 'Uygulamalar', en: 'Apps' },
  contactHeading: {
    tr: 'İletişime geçin',
    en: 'Get in touch',
  },
  contactIntro: {
    tr: 'İş fırsatları, iş birliği veya CV talebi için mesaj gönderebilirsiniz.',
    en: 'Send a message about opportunities, collaboration or to request my résumé.',
  },
  contactEmail: { tr: 'E-posta gönder', en: 'Send an email' },
  linkConfirmTitle: {
    tr: 'Emin misiniz?',
    en: 'Are you sure?',
  },
  linkConfirmSite: { tr: 'Yeni sekmede açılacak.', en: 'It will open in a new tab.' },
  linkConfirmMail: { tr: 'E-posta uygulaman açılacak.', en: 'Your email app will open.' },
  linkConfirmYes: { tr: 'Evet, aç', en: 'Yes, open' },
  linkConfirmNo: { tr: 'Vazgeç', en: 'Cancel' },
  cvRequest: { tr: 'CV talep et', en: 'Request résumé' },
  cvRequestSubject: { tr: 'CV talebi', en: 'Résumé request' },
  guideText: {
    tr: 'Ben Libra, portfolyo asistanıyım. Size nasıl yardımcı olabilirim?',
    en: "I'm Libra, the portfolio assistant. How can I help you?",
  },
  guidePet: {
    tr: 'Libra',
    en: 'Libra',
  },
  guideOpened: { tr: 'sağda açıldı.', en: 'is now open on the right.' },
  guideInputLabel: {
    tr: "Libra'ya sorun",
    en: 'Ask Libra',
  },
  guideSuggestion1: {
    tr: 'Projeleri göster',
    en: 'Show projects',
  },
  guideSuggestion2: {
    tr: 'Güncel görevi nedir?',
    en: 'What is the current role?',
  },
  guideSuggestion3: {
    tr: 'İletişim bilgileri',
    en: 'Contact details',
  },
  mascotChatGreeting: {
    tr: 'Merhaba, ben Libra. Nur hakkında sorularınızı yanıtlayabilirim.',
    en: "Hello, I'm Libra. I can answer your questions about Nur.",
  },
  mascotChatPlaceholder: {
    tr: 'Nur hakkında bir soru sorun',
    en: 'Ask a question about Nur',
  },
  mascotChatSend: { tr: 'Sor', en: 'Ask' },
  mascotChatError: {
    tr: 'Şu anda yanıt veremiyorum. Lütfen biraz sonra tekrar deneyin.',
    en: "I can't reply right now. Please try again shortly.",
  },
}

export type TranslationKey = keyof typeof translations

export function translate(key: TranslationKey, locale: Locale): string {
  return translations[key][locale]
}
