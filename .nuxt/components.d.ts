
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const AiDefiIntersectSection: typeof import("../components/AiDefiIntersectSection.vue")['default']
export const BookShowcaseSection: typeof import("../components/BookShowcaseSection.vue")['default']
export const CookieConsent: typeof import("../components/CookieConsent.vue")['default']
export const Dashboard: typeof import("../components/Dashboard.vue")['default']
export const FAQSection: typeof import("../components/FAQSection.vue")['default']
export const FooterSection: typeof import("../components/FooterSection.vue")['default']
export const HeroSection: typeof import("../components/HeroSection.vue")['default']
export const JourneySection: typeof import("../components/JourneySection.vue")['default']
export const OfferSection: typeof import("../components/OfferSection.vue")['default']
export const PasswordProtection: typeof import("../components/PasswordProtection.vue")['default']
export const ReportsGrid: typeof import("../components/ReportsGrid.vue")['default']
export const ReportsSection: typeof import("../components/ReportsSection.vue")['default']
export const SocialLinks: typeof import("../components/SocialLinks.vue")['default']
export const TimelineSection: typeof import("../components/TimelineSection.vue")['default']
export const WorkHighlights: typeof import("../components/WorkHighlights.vue")['default']
export const ChatMessage: typeof import("../components/chat/ChatMessage.vue")['default']
export const ChatWidget: typeof import("../components/chat/ChatWidget.vue")['default']
export const TradingAboutSection: typeof import("../components/trading/AboutSection.vue")['default']
export const TradingCollaborationSection: typeof import("../components/trading/CollaborationSection.vue")['default']
export const TradingDifferentiatorsSection: typeof import("../components/trading/DifferentiatorsSection.vue")['default']
export const TradingFooterSection: typeof import("../components/trading/FooterSection.vue")['default']
export const TradingHeroSection: typeof import("../components/trading/HeroSection.vue")['default']
export const TradingPerformanceSection: typeof import("../components/trading/PerformanceSection.vue")['default']
export const TradingProjectsSection: typeof import("../components/trading/ProjectsSection.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAiDefiIntersectSection: LazyComponent<typeof import("../components/AiDefiIntersectSection.vue")['default']>
export const LazyBookShowcaseSection: LazyComponent<typeof import("../components/BookShowcaseSection.vue")['default']>
export const LazyCookieConsent: LazyComponent<typeof import("../components/CookieConsent.vue")['default']>
export const LazyDashboard: LazyComponent<typeof import("../components/Dashboard.vue")['default']>
export const LazyFAQSection: LazyComponent<typeof import("../components/FAQSection.vue")['default']>
export const LazyFooterSection: LazyComponent<typeof import("../components/FooterSection.vue")['default']>
export const LazyHeroSection: LazyComponent<typeof import("../components/HeroSection.vue")['default']>
export const LazyJourneySection: LazyComponent<typeof import("../components/JourneySection.vue")['default']>
export const LazyOfferSection: LazyComponent<typeof import("../components/OfferSection.vue")['default']>
export const LazyPasswordProtection: LazyComponent<typeof import("../components/PasswordProtection.vue")['default']>
export const LazyReportsGrid: LazyComponent<typeof import("../components/ReportsGrid.vue")['default']>
export const LazyReportsSection: LazyComponent<typeof import("../components/ReportsSection.vue")['default']>
export const LazySocialLinks: LazyComponent<typeof import("../components/SocialLinks.vue")['default']>
export const LazyTimelineSection: LazyComponent<typeof import("../components/TimelineSection.vue")['default']>
export const LazyWorkHighlights: LazyComponent<typeof import("../components/WorkHighlights.vue")['default']>
export const LazyChatMessage: LazyComponent<typeof import("../components/chat/ChatMessage.vue")['default']>
export const LazyChatWidget: LazyComponent<typeof import("../components/chat/ChatWidget.vue")['default']>
export const LazyTradingAboutSection: LazyComponent<typeof import("../components/trading/AboutSection.vue")['default']>
export const LazyTradingCollaborationSection: LazyComponent<typeof import("../components/trading/CollaborationSection.vue")['default']>
export const LazyTradingDifferentiatorsSection: LazyComponent<typeof import("../components/trading/DifferentiatorsSection.vue")['default']>
export const LazyTradingFooterSection: LazyComponent<typeof import("../components/trading/FooterSection.vue")['default']>
export const LazyTradingHeroSection: LazyComponent<typeof import("../components/trading/HeroSection.vue")['default']>
export const LazyTradingPerformanceSection: LazyComponent<typeof import("../components/trading/PerformanceSection.vue")['default']>
export const LazyTradingProjectsSection: LazyComponent<typeof import("../components/trading/ProjectsSection.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
