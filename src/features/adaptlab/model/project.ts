import type { Picture } from '@/shared/assets'
import type { Localized } from '@/shared/i18n'
import { brandLogo } from '@/shared/ui'

import interviewCentralValley from '../assets/interview-central-valley.jpg?responsive'
import logoAnnaLindh from '../assets/logo-anna-lindh-foundation.png'
import logoEu from '../assets/logo-eu-cofunded.png'
import sessionAqabaOg from '../assets/session-aqaba.jpg?og'
import sessionAqaba from '../assets/session-aqaba.jpg?responsive'
import sessionNorthernValley from '../assets/session-northern-valley.jpg?responsive'

/**
 * AdaptLab Youth – Youth in Climate Action. Content from the project's closing-ceremony
 * presentation (AdaptLab_Youth.pptx): the Arabic is the slides' wording, the English a
 * translation. Photos and logos are the presentation's own.
 */

export const projectPhotos = {
  /** Slide 3: the Aqaba dialogue session (Qatar and Rahma municipality hall). */
  hero: sessionAqaba,
  /** Slide 5: participants in a Northern Jordan Valley session. */
  objectives: sessionNorthernValley,
  /** Slide 6: a field interview in the Central Jordan Valley. */
  methodology: interviewCentralValley,
} satisfies Record<string, Picture>

/** 1200px JPEG for link previews. */
export const projectSocialImage = sessionAqabaOg

export const partnerLogos = {
  asla: brandLogo,
  annaLindh: { src: logoAnnaLindh, width: 617, height: 324 },
  eu: { src: logoEu, width: 270, height: 148 },
} as const

export interface NumberedItem {
  title: string
  body?: string
}

export interface ProjectCopy {
  name: string
  tagline: string
  implementedBy: string
  supportedBy: string
  photoAlt: { hero: string; objectives: string; methodology: string }
  why: { title: string; items: NumberedItem[]; conclusion: string }
  objectives: { title: string; items: string[] }
  methodology: { title: string; items: NumberedItem[] }
  phases: { title: string; subtitle: string; items: NumberedItem[] }
  ceremony: { title: string; intro: string; items: NumberedItem[] }
  implementer: { title: string; body: string; approachTitle: string; approach: string[] }
  partners: {
    implementer: string
    supporters: string
    logos: { asla: string; annaLindh: string; eu: string }
  }
}

export const projectContent = {
  ar: {
    name: 'AdaptLab Youth',
    tagline: 'الشباب في العمل المناخي',
    implementedBy: 'تنفيذ جمعية أرض السنديان للتنمية البيئية',
    supportedBy: 'بدعم من مؤسسة آنا ليند',
    photoAlt: {
      hero: 'جلسة حوارية مجتمعية لمشروع AdaptLab Youth في قاعة بلدية قطر ورحمة في العقبة',
      objectives: 'مشاركون يستمعون خلال جلسة نقاش في وادي الأردن الشمالي',
      methodology:
        'متطوعة من فريق المشروع تجري مقابلة ميدانية مع سيدات من المجتمع المحلي في وادي الأردن الأوسط',
    },
    why: {
      title: 'لماذا مشروع AdaptLab Youth؟',
      items: [
        {
          title: 'تحديات مناخية متزايدة',
          body: 'يواجه القطاع الزراعي الأردني تحديات متزايدة نتيجة التغيرات المناخية، بما في ذلك ارتفاع درجات الحرارة، وشح المياه، والصقيع، والتقلبات الجوية المتسارعة.',
        },
        {
          title: 'استجابات ليست مضمونة الفعالية',
          body: 'يلجأ المزارعون إلى ممارسات وإجراءات مختلفة للتكيف مع هذه التحديات، إلا أنها ليست بالضرورة فعّالة أو مستدامة.',
        },
        {
          title: 'آثار سلبية غير مقصودة',
          body: 'قد تؤدي بعض إجراءات التكيف إلى آثار سلبية غير مقصودة على الموارد الطبيعية والإنتاج الزراعي وسبل عيش المزارعين.',
        },
        {
          title: 'الحاجة إلى التوثيق وربط السياسات',
          body: 'تبرز الحاجة إلى توثيق هذه الممارسات وفهم آثارها، وربط واقع المجتمعات الزراعية بأولويات السياسات الوطنية للتكيف مع التغير المناخي.',
        },
      ],
      conclusion:
        'رصد ممارسات التكيف الزراعي، واستكشاف مخاطر سوء التكيف، وتحويل التجارب المحلية إلى أدلة تدعم تطوير السياسات المناخية.',
    },
    objectives: {
      title: 'أهداف المشروع',
      items: [
        'رصد وتوثيق ممارسات التكيف التي يتبناها المزارعون لمواجهة التغيرات المناخية.',
        'استكشاف الآثار قصيرة المدى لهذه الممارسات على الإنتاج الزراعي والموارد وسبل العيش.',
        'تحديد الممارسات التي قد تنطوي على مخاطر سوء التكيف.',
        'مقارنة النتائج الميدانية مع أولويات الخطة الوطنية للتكيف في الأردن.',
        'تطوير توصيات سياساتية قائمة على الأدلة لتعزيز التكيف الزراعي المستدام.',
        'تدريب وتأهيل الشباب على مفاهيم التكيف مع التغير المناخي وسوء التكيف، وأدوات البحث والعمل الميداني، ودعم مشاركتهم في عملية تقييم السياسات.',
      ],
    },
    methodology: {
      title: 'منهجية العمل',
      items: [
        { title: 'المنهجية المختلطة', body: 'الجمع بين البيانات الكمية والنوعية.' },
        {
          title: 'استبيانات المزارعين',
          body: 'جمع البيانات حول التحديات المناخية وممارسات التكيف الزراعي.',
        },
        {
          title: 'الزيارات الميدانية',
          body: 'توثيق الممارسات والاستماع إلى تجارب المزارعين وملاحظاتهم.',
        },
        {
          title: 'إشراك أصحاب المصلحة',
          body: 'الاستفادة من آراء الجمعيات الزراعية والخبراء والجهات المعنية.',
        },
        {
          title: 'الاستناد إلى منهجية IPCC',
          body: 'الاسترشاد بمعايير الهيئة الحكومية الدولية المعنية بتغير المناخ في تقييم سوء التكيف، عند تصميم أداة الدراسة وتحليل الممارسات.',
        },
      ],
    },
    phases: {
      title: 'مراحل تنفيذ المشروع',
      subtitle: 'من بناء قدرات الشباب إلى تطوير السياسات المناخية',
      items: [
        {
          title: 'بناء قدرات الشباب',
          body: 'تدريب 10 شباب وشابات على مفاهيم التكيف مع التغير المناخي وسوء التكيف، وأدوات البحث والعمل الميداني.',
        },
        {
          title: 'تصميم أدوات البحث وجمع البيانات',
          body: 'إعداد استبيانات المزارعين وأدوات جمع المعلومات وتنفيذ عملية المسح الميداني.',
        },
        {
          title: 'الزيارات الميدانية والمشاركة المجتمعية',
          body: 'عقد لقاءات مع المزارعين في المناطق المستهدفة لرصد التحديات المناخية وممارسات التكيف الزراعي.',
        },
        {
          title: 'تحليل البيانات وإعداد موجز السياسات',
          body: 'تحليل النتائج الكمية والنوعية، ومقارنتها بأولويات الخطة الوطنية للتكيف، وصياغة التوصيات السياساتية.',
        },
        {
          title: 'تطوير المنصة الرقمية',
          body: 'تطوير منصة متخصصة لتوثيق والإبلاغ عن حالات الأضرار المرتبطة بالمخاطر والتغيرات المناخية، لرصد مخاطر التغير المناخي، وفهم فجوات التكيف وسوء التكيف، وتحديد احتياجات المجتمعات المحلية، وتحويلها إلى معلومات قابلة للاستخدام في تصميم التدخلات التنموية والإنسانية وتطوير مقترحات التمويل المناخي.',
        },
        {
          title: 'الحوار السياساتي ونشر النتائج',
          body: 'مشاركة النتائج وموجز السياسات مع الخبراء وصنّاع القرار والمجتمع المحلي.',
        },
      ],
    },
    ceremony: {
      title: 'الحفل الختامي للمشروع',
      intro: 'أهداف الجلسة',
      items: [
        {
          title: 'استعراض نتائج الرصد الميداني',
          body: 'استعراض أبرز نتائج الرصد الميداني واستبيانات المزارعين، والتحديات المناخية وممارسات التكيّف وسوء التكيّف المرصودة في المناطق المستهدفة.',
        },
        {
          title: 'مشاركة نتائج موجز السياسات',
          body: 'مشاركة أبرز نتائج موجز السياسات مع الخبراء وصنّاع القرار والمجتمع المحلي، وجمع الملاحظات والتوصيات الإضافية لتعزيز الاستجابة الوطنية لفجوات التكيّف الزراعي.',
        },
        {
          title: 'التكيّف وسوء التكيّف',
          body: 'مناقشة كيفية تحليل الممارسات الزراعية وآثارها ضمن مفاهيم التكيّف وسوء التكيّف، وربط التجارب المحلية بأطر العمل المناخي الوطنية والعالمية.',
        },
        {
          title: 'إطلاق منصة الرصد المجتمعي',
          body: 'التعريف بالمنصة وآليات استخدامها في توثيق الأضرار والمخاطر المناخية، ورصد ممارسات التكيّف والاحتياجات وتحديد البؤر الساخنة.',
        },
      ],
    },
    implementer: {
      title: 'التعريف بالجمعية',
      body: 'جمعية شبابية بيئية، مقرها الرئيسي في محافظة إربد. تهدف إلى تمكين النساء والشباب والفئات الأكثر هشاشة في المجتمع الأردني من التكيّف مع التغيرات المناخية الحالية والمتوقعة.',
      approachTitle: 'منهجية متكاملة',
      approach: [
        'رفع الوعي وبناء القدرات',
        'متابعة وتقييم السياسات والخطط الوطنية',
        'المشاركة في صنع السياسات والقرارات المناخية',
      ],
    },
    partners: {
      implementer: 'تنفيذ',
      supporters: 'بدعم من',
      logos: {
        asla: 'جمعية أرض السنديان للتنمية البيئية (ASLA)',
        annaLindh: 'مؤسسة آنا ليند',
        eu: 'بتمويل مشترك من الاتحاد الأوروبي',
      },
    },
  },
  en: {
    name: 'AdaptLab Youth',
    tagline: 'Youth in Climate Action',
    implementedBy: 'Implemented by Ard Al-Sindyan for Environmental Development',
    supportedBy: 'Supported by the Anna Lindh Foundation',
    photoAlt: {
      hero: 'An AdaptLab Youth community dialogue session in the Qatar and Rahma municipality hall, Aqaba',
      objectives:
        'Participants listening during a discussion session in the Northern Jordan Valley',
      methodology:
        'A project volunteer interviewing local women during a field visit in the Central Jordan Valley',
    },
    why: {
      title: 'Why AdaptLab Youth?',
      items: [
        {
          title: 'Growing climate challenges',
          body: "Jordan's agricultural sector faces growing challenges from climate change, including rising temperatures, water scarcity, frost and increasingly rapid weather swings.",
        },
        {
          title: 'Responses that may not work',
          body: 'Farmers turn to a range of practices and measures to adapt to these challenges, but they are not necessarily effective or sustainable.',
        },
        {
          title: 'Unintended harm',
          body: "Some adaptation measures can have unintended negative effects on natural resources, agricultural production and farmers' livelihoods.",
        },
        {
          title: 'The need to document and link to policy',
          body: 'These practices need to be documented and their effects understood, and the reality of farming communities needs to be linked to national climate adaptation policy priorities.',
        },
      ],
      conclusion:
        'Monitoring agricultural adaptation practices, exploring the risks of maladaptation, and turning local experience into evidence that supports climate policy.',
    },
    objectives: {
      title: 'Project objectives',
      items: [
        'Monitor and document the adaptation practices farmers adopt in response to climate change.',
        'Explore the short-term effects of these practices on agricultural production, resources and livelihoods.',
        'Identify practices that may carry risks of maladaptation.',
        "Compare field findings with the priorities of Jordan's National Adaptation Plan.",
        'Develop evidence-based policy recommendations to strengthen sustainable agricultural adaptation.',
        'Train and qualify young people in the concepts of climate change adaptation and maladaptation and in research and fieldwork tools, and support their participation in policy evaluation.',
      ],
    },
    methodology: {
      title: 'Methodology',
      items: [
        { title: 'Mixed methods', body: 'Combining quantitative and qualitative data.' },
        {
          title: 'Farmer surveys',
          body: 'Collecting data on climate challenges and agricultural adaptation practices.',
        },
        {
          title: 'Field visits',
          body: "Documenting practices and listening to farmers' experiences and observations.",
        },
        {
          title: 'Stakeholder engagement',
          body: 'Drawing on the views of agricultural associations, experts and relevant authorities.',
        },
        {
          title: 'Grounded in the IPCC approach',
          body: "Guided by the Intergovernmental Panel on Climate Change's criteria for assessing maladaptation, in designing the study tool and analysing practices.",
        },
      ],
    },
    phases: {
      title: 'Project phases',
      subtitle: 'From building young people’s skills to shaping climate policy',
      items: [
        {
          title: 'Building young people’s capacity',
          body: 'Training 10 young women and men in the concepts of climate change adaptation and maladaptation, and in research and fieldwork tools.',
        },
        {
          title: 'Designing research tools and collecting data',
          body: 'Preparing farmer surveys and data-collection tools, and carrying out the field survey.',
        },
        {
          title: 'Field visits and community engagement',
          body: 'Meeting farmers in the target areas to document climate challenges and agricultural adaptation practices.',
        },
        {
          title: 'Data analysis and the policy brief',
          body: 'Analysing the quantitative and qualitative results, comparing them with the priorities of the National Adaptation Plan, and drafting policy recommendations.',
        },
        {
          title: 'Developing the digital platform',
          body: 'Building a dedicated platform to document and report damage linked to climate hazards and change: to monitor climate risks, understand adaptation and maladaptation gaps, identify local community needs, and turn them into information that can inform development and humanitarian interventions and climate finance proposals.',
        },
        {
          title: 'Policy dialogue and sharing results',
          body: 'Sharing the findings and the policy brief with experts, decision-makers and the local community.',
        },
      ],
    },
    ceremony: {
      title: 'Project closing ceremony',
      intro: 'Session objectives',
      items: [
        {
          title: 'Presenting the field monitoring results',
          body: 'Presenting the main results of the field monitoring and farmer surveys, and the climate challenges and adaptation and maladaptation practices observed in the target areas.',
        },
        {
          title: 'Sharing the policy brief findings',
          body: 'Sharing the main findings of the policy brief with experts, decision-makers and the local community, and gathering further feedback and recommendations to strengthen the national response to agricultural adaptation gaps.',
        },
        {
          title: 'Adaptation and maladaptation',
          body: 'Discussing how to analyse agricultural practices and their effects through the concepts of adaptation and maladaptation, and linking local experience to national and global climate frameworks.',
        },
        {
          title: 'Launching the community monitoring platform',
          body: 'Introducing the platform and how to use it to document climate damage and risks, track adaptation practices and needs, and identify hotspots.',
        },
      ],
    },
    implementer: {
      title: 'About the association',
      body: 'A youth environmental association based in Irbid Governorate. It aims to enable women, young people and the most vulnerable groups in Jordanian society to adapt to current and expected climate change.',
      approachTitle: 'An integrated approach',
      approach: [
        'Raising awareness and building capacity',
        'Monitoring and evaluating national policies and plans',
        'Taking part in climate policy and decision-making',
      ],
    },
    partners: {
      implementer: 'Implemented by',
      supporters: 'Supported by',
      logos: {
        asla: 'Ard Al-Sindyan for Environmental Development (ASLA)',
        annaLindh: 'Anna Lindh Foundation',
        eu: 'Co-funded by the European Union',
      },
    },
  },
} satisfies Localized<ProjectCopy>
