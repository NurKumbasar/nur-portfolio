import '@testing-library/jest-dom/vitest'

// jsdom (testlerin çalıştığı sahte tarayıcı ortamı) matchMedia'yı
// desteklemiyor; tema seçimi sistem tercihini bunun üzerinden okuduğu için
// burada basitçe taklit ediyoruz. Gerçek tarayıcıda bu dosyanın etkisi yok.
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })
}
