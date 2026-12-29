/**
 * Brand photography. Every import is optimised at build time into AVIF, WebP and JPEG
 * at several widths (see vite.config.ts), so pages never ship the 400 KB originals.
 * Render them with <ResponsiveImage> from '@/shared/ui'.
 */
import aqabaSession from './aqab.jpg?responsive'
import about from './about.jpg?responsive'
import activities from './activities.jpg?responsive'
import adaptlabAnalysis from './adaptlab-analysis.jpg?responsive'
import adaptlabClosing from './adaptlab-closing.jpg?responsive'
import adaptlabDialogue from './adaptlab-dialogue.jpg?responsive'
import adaptlabField from './adaptlab-field.jpg?responsive'
import adaptlabResearchTools from './adaptlab-research-tools.jpg?responsive'
import adaptlabTraining from './adaptlab-training.jpg?responsive'
import art from './images/art.jpg?responsive'
import cleanup from './images/cleanup.jpg?responsive'
import closing from './images/closing.jpg?responsive'
import community from './images/community.jpg?responsive'
import contactOak from './images/contact-oak.jpg?responsive'
import contactUs from './contactus.jpg?responsive'
import heroOakOg from './images/hero-oak.jpg?og'
import heroOak from './images/hero-oak.jpg?responsive'
import irbidAgriculture from './irabid.jpg?responsive'
import lecture from './images/lecture.jpg?responsive'
import lcoyAmman from './locaoy.jpg?responsive'
import mashareFarmers from './valley.jpg?responsive'
import knowledgeSession from './mywork/knowleged01.jpg?responsive'
import policySession from './mywork/sharing.jpg?responsive'
import roots from './images/roots.jpg?responsive'
import workshop from './images/workshop.jpg?responsive'
import communityEmpowerment from './mywork/03.jpg?responsive'
import panelDiscussion from './slider/panel-discussion.jpg?responsive'
import visionMission from './vision-mission.jpg?responsive'

export type { Picture } from './picture'

export const images = {
  about,
  activities,
  adaptlabAnalysis,
  adaptlabClosing,
  adaptlabDialogue,
  adaptlabField,
  adaptlabResearchTools,
  adaptlabTraining,
  aqabaSession,
  art,
  cleanup,
  closing,
  community,
  communityEmpowerment,
  contactOak,
  contactUs,
  heroOak,
  irbidAgriculture,
  knowledgeSession,
  lcoyAmman,
  lecture,
  mashareFarmers,
  panelDiscussion,
  policySession,
  roots,
  visionMission,
  workshop,
} as const

/** Default social-share image (Open Graph / Twitter). */
export const socialImage = heroOakOg
