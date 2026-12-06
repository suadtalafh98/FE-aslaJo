import type { Localized } from '@/shared/i18n'

/** Copy for the site chrome (header, footer, skip link). Page copy lives next to each page. */
export const navItems = [
  { path: '/', key: 'home' },
  { path: '/about', key: 'about' },
  { path: '/activities', key: 'activities' },
  { path: '/contact', key: 'contact' },
] as const

type NavKey = (typeof navItems)[number]['key']

interface LayoutCopy {
  skipToContent: string
  mainNav: string
  footerNav: string
  menu: string
  closeMenu: string
  nav: Record<NavKey, string>
  switchLanguage: string
  homeLink: string
  footer: {
    about: string
    motto: string
    explore: string
    follow: string
    contact: string
    contactSoon: string
    rights: string
  }
  newTab: string
}

export const layoutContent = {
  ar: {
    skipToContent: 'تخطَّ إلى المحتوى',
    mainNav: 'التنقل الرئيسي',
    footerNav: 'روابط الموقع',
    menu: 'القائمة',
    closeMenu: 'إغلاق القائمة',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      activities: 'أنشطتنا ومبادراتنا',
      contact: 'تواصل معنا',
    },
    switchLanguage: 'Switch to English',
    homeLink: '، الصفحة الرئيسية',
    footer: {
      about: 'جمعية بيئية واجتماعية في الأردن تعمل على حماية البيئة ونشر الوعي والمعرفة العلمية.',
      motto: 'متجذّرون في الطبيعة، ننمو من أجل المستقبل.',
      explore: 'استكشف',
      follow: 'تابعنا',
      contact: 'التواصل',
      contactSoon: 'معلومات التواصل ستُضاف قريباً.',
      rights: 'جميع الحقوق محفوظة.',
    },
    newTab: '(يفتح في نافذة جديدة)',
  },
  en: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    footerNav: 'Site links',
    menu: 'Menu',
    closeMenu: 'Close menu',
    nav: {
      home: 'Home',
      about: 'About',
      activities: 'Activities',
      contact: 'Contact',
    },
    switchLanguage: 'التبديل إلى العربية',
    homeLink: ', home page',
    footer: {
      about:
        'An environmental and social association in Jordan working to protect the environment and spread awareness and scientific knowledge.',
      motto: 'Rooted in Nature. Growing for Tomorrow.',
      explore: 'Explore',
      follow: 'Follow',
      contact: 'Contact',
      contactSoon: 'Contact details coming soon.',
      rights: 'All rights reserved.',
    },
    newTab: '(opens in a new tab)',
  },
} satisfies Localized<LayoutCopy>
