import { describe, expect, it } from 'vitest'
import { findGuideIntent } from './guide'

describe('findGuideIntent', () => {
  it('gezinme isteğini tanır', () => {
    expect(findGuideIntent('Projelerini göster')).toEqual({ app: 'projects', isCommand: true })
    expect(findGuideIntent('İLETİŞİM')).toEqual({ app: 'contact', isCommand: true })
    expect(findGuideIntent('show me the skills')).toEqual({ app: 'skills', isCommand: true })
    expect(findGuideIntent('Nasıl ulaşırım?')).toEqual({ app: 'contact', isCommand: true })
  })

  it('gerçek soruda sekmeyi bulur ama cevabı sohbete bırakır', () => {
    expect(findGuideIntent("Nur'un deneyimleri neler?")).toEqual({ app: 'journey', isCommand: false })
    expect(findGuideIntent('What projects has Nur worked on?')).toEqual({ app: 'projects', isCommand: false })
  })

  it('konuşulan dilleri yolculuğa, programlama dillerini yeteneklere yönlendirir', () => {
    expect(findGuideIntent('Hangi dilleri konuşuyor?')?.app).toBe('journey')
    expect(findGuideIntent('Programlama dilleri neler?')?.app).toBe('skills')
  })

  it('ilgisiz soruda sekme açmaz', () => {
    expect(findGuideIntent('Bugün nasılsın?')).toBeNull()
    expect(findGuideIntent('dilek')).toBeNull()
  })
})
