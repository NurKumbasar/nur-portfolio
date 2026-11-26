import type { Locale } from '../../domain/entities/Locale.js'
import type { Project } from '../../domain/entities/Project.js'

// Gerçek proje verisi — güncel CV'den. Kart bir CV maddesi listesi gibi
// durmasın diye her projede kısa bir özet var; dile göre `projects[locale]`.
export const projects: Record<Locale, Project[]> = {
  tr: [
    {
      title: 'IT Solution Hub',
      tags: ['React', 'TypeScript', 'ASP.NET Core (C#)', 'SQL Server'],
      description:
        'Çalışanların şirket içi BT çözümlerini keşfedip talep edebildiği tam kapsamlı web uygulaması. Rol tabanlı yetkilendirme ve test güdümlü geliştirme.',
      note: 'Şirket projesi (kapalı kaynak)',
    },
    {
      title: 'GreenGrocer E-Ticaret Yönetim Sistemi',
      tags: ['Java', 'JavaFX', 'MySQL'],
      description:
        'Masaüstü market yönetim sistemi. Kullanıcı girişi, sepet ve sipariş akışı, MVC/DAO mimarisi, PDF fatura ve barkodla ürün takibi.',
      note: 'Okul projesi',
    },
    {
      title: 'Flip-Flop Tabanlı RAM Tasarımı ve Simülasyonu',
      tags: ['MATLAB', 'Simulink'],
      description:
        'MATLAB Simulink ile flip-flop tabanlı RAM mimarisi tasarımı ve simülasyonu. Bellek adresleme, kod çözücü ve çoklayıcı bileşenleri.',
      note: 'Okul projesi',
    },
    {
      title: 'Veri Yapıları ve Algoritmalar',
      tags: ['C++', 'Algoritmalar', 'Veri Yapıları'],
      description:
        'C++ ile dizi, bağlı liste, ağaç ve graf uygulamaları. Karmaşıklık analizi ve optimizasyon çalışmaları.',
      note: 'Okul projesi',
    },
  ],
  en: [
    {
      title: 'IT Solution Hub',
      tags: ['React', 'TypeScript', 'ASP.NET Core (C#)', 'SQL Server'],
      description:
        'Full-stack web application that lets employees discover and request internal IT solutions. Role-based access and test-driven development.',
      note: 'Company project (closed source)',
    },
    {
      title: 'GreenGrocer E-Commerce Management System',
      tags: ['Java', 'JavaFX', 'MySQL'],
      description:
        'Desktop grocery management system. Sign-in, cart and order flow, MVC/DAO architecture, PDF invoices and barcode-based product tracking.',
      note: 'School project',
    },
    {
      title: 'Flip-Flop Based RAM Design and Simulation',
      tags: ['MATLAB', 'Simulink'],
      description:
        'Design and simulation of a flip-flop based RAM architecture in MATLAB Simulink, with addressing, decoder and multiplexer components.',
      note: 'School project',
    },
    {
      title: 'Data Structures & Algorithms',
      tags: ['C++', 'Algorithms', 'Data Structures'],
      description:
        'Arrays, linked lists, trees and graphs implemented in C++, with complexity analysis and optimization.',
      note: 'School project',
    },
  ],
}
