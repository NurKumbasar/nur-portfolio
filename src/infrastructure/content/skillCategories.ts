import type { Locale } from '../../domain/entities/Locale.js'
import type { SkillCategory } from '../../domain/entities/SkillCategory.js'

// Gerçek yetenek verisi — güncel CV'den taşındı, dile göre `skillCategories[locale]`.
export const skillCategories: Record<Locale, SkillCategory[]> = {
  tr: [
    {
      title: 'Programlama Dilleri',
      skills: ['C++', 'Java', 'C#', 'Python', 'TypeScript'],
    },
    {
      title: 'Framework ve Kütüphaneler',
      skills: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'JavaFX'],
    },
    {
      title: 'Yazılım ve Araçlar',
      skills: ['Git', 'GitHub', 'Jira', 'MySQL', 'SQL Server', 'Microsoft Entra ID', 'Wireshark', 'MATLAB', 'Simulink', 'AutoCAD'],
    },
    {
      title: 'Kavramlar',
      skills: ['Nesne Yönelimli Programlama (OOP)', 'Test Güdümlü Geliştirme (TDD)', 'Yazılım Testi ve Kalite Güvencesi'],
    },
  ],
  en: [
    {
      title: 'Programming Languages',
      skills: ['C++', 'Java', 'C#', 'Python', 'TypeScript'],
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['.NET', 'ASP.NET Core', 'Entity Framework Core', 'React', 'JavaFX'],
    },
    {
      title: 'Software & Tools',
      skills: ['Git', 'GitHub', 'Jira', 'MySQL', 'SQL Server', 'Microsoft Entra ID', 'Wireshark', 'MATLAB', 'Simulink', 'AutoCAD'],
    },
    {
      title: 'Concepts',
      skills: ['Object-Oriented Programming (OOP)', 'Test-Driven Development (TDD)', 'Software Testing & Quality Assurance'],
    },
  ],
}
