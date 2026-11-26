import { describe, expect, it } from 'vitest'
import { buildMascotPrompt } from '../application/useCases/mascotPrompt'
import { staticContentRepository as content } from '../infrastructure/content/staticContentRepository'

// Maskotun (Libra) bilgisi site içeriğinden üretiliyor. Bu testler, içeriğe
// eklenen bir kaydın talimat metnine de girdiğini ve metnin Groq'un ücretsiz
// plan sınırlarını zorlayacak kadar büyümediğini denetliyor.
const knowledge = {
  profile: content.getProfile(),
  experiences: content.getExperiences('tr'),
  educations: content.getEducations('tr'),
  skillCategories: content.getSkillCategories('tr'),
  projects: content.getProjects('tr'),
  languages: content.getLanguages('tr'),
}
const prompt = buildMascotPrompt(knowledge)

describe('maskot bilgi metni', () => {
  it('her deneyim, okul, yetenek, proje ve dil metinde geçiyor', () => {
    const facts = [
      ...knowledge.experiences.flatMap((e) => [e.company, e.role, e.period]),
      ...knowledge.educations.map((e) => e.institution),
      ...knowledge.skillCategories.flatMap((c) => c.skills),
      ...knowledge.projects.map((p) => p.title),
      ...knowledge.languages.map((l) => l.name),
    ]
    expect(facts.filter((fact) => !prompt.includes(fact))).toEqual([])
  })

  it('iletişim bilgileri metinde geçiyor', () => {
    expect(prompt).toContain(knowledge.profile.email)
    expect(prompt).toContain('github.com/NurKumbasar')
    expect(prompt).toContain('linkedin.com/in/nur-kumbasar')
  })

  it('metin kısa kalıyor', () => {
    expect(prompt.length).toBeLessThan(4000)
  })
})
