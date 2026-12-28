/**
 * UI strings are kept separate from page content so a French (fr) dictionary
 * can be added without touching components. Set document.documentElement.lang
 * and switch the active dictionary when localisation is enabled.
 */
export type Locale = 'en' | 'fr';

export const strings = {
  en: {
    skipToContent: 'Skip to main content',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    donate: 'Donate',
    explorePrograms: 'Explore Our Programs',
    joinOurTeam: 'Join Our Team',
    learnMore: 'Learn More',
    contactAboutProgram: 'Contact About This Program',
    applyNow: 'Apply Now',
    donateNow: 'Donate Now',
    sendMessage: 'Send Message',
    getDirections: 'Get directions',
    readMore: 'Read more',
    showLess: 'Show less',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    pauseSlideshow: 'Pause slideshow',
    playSlideshow: 'Play slideshow',
    slide: 'Slide',
    of: 'of',
    pageNotFoundTitle: 'We could not find that page',
    pageNotFoundBody: 'The page you are looking for may have moved. Let us help you find your way back.',
    backHome: 'Back to Home',
    quickLinks: 'Quick Links',
    getInTouch: 'Get in Touch',
    connectWithUs: 'Connect With Us',
    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved.',
    required: 'required',
    optional: 'optional',
    emailUs: 'Email us',
    callUs: 'Call us',
    sectionNavigation: 'Section navigation',
    backToTop: 'Back to top',
    confirmNotice: 'Pending staff confirmation',
  },
  fr: {} as Record<string, string>,
} as const;

export type StringKey = keyof typeof strings.en;

let activeLocale: Locale = 'en';

export function setLocale(locale: Locale) {
  activeLocale = locale;
}

export function getLocale(): Locale {
  return activeLocale;
}

export function t(key: StringKey): string {
  const dict = strings[activeLocale] as Partial<Record<StringKey, string>>;
  return dict[key] || strings.en[key];
}
