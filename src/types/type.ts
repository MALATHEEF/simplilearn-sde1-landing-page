export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderData {
  logoText: string;
  navLinks: NavLink[];
  loginText: string;
  signupText: string;
}

export interface HeroData {
  title: string;
  titleHighlight: string;
  subtitle: string;
  ctaText: string;
  illustrationSrc: string;
}

export interface ClientLogo {
  logoSrc: string;
  alt: string;
}

export interface ClientsData {
  title: string;
  subtitle: string;
  logos: ClientLogo[];
}

export interface FeatureCard {
  iconSrc: string;
  title: string;
  description: string;
}

export interface FeaturesData {
  title: string;
  subtitle: string;
  cards: FeatureCard[];
}

export interface SectionDetailsData {
  title: string;
  description: string;
  ctaText: string;
  imageSrc: string;
  reversed?: boolean;
}

export interface StatItem {
  iconSrc: string;
  number: string;
  label: string;
}

export interface StatsData {
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  stats: StatItem[];
}

export interface TestimonialData {
  logoSrc: string;
  quote: string;
  author: string;
  role: string;
  clientLogos: ClientLogo[];
  ctaText: string;
}

export interface BlogArticle {
  id: number;
  imageSrc: string;
  title: string;
  readMoreText: string;
}

export interface BlogData {
  title: string;
  subtitle: string;
  articles: BlogArticle[];
}

export interface CTAData {
  titleLine1: string;
  titleLine2: string;
  buttonText: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterData {
  logoText: string;
  copyrightText: string;
  columns: FooterColumn[];
  newsletterTitle: string;
  newsletterPlaceholder: string;
}

export interface LandingPageData {
  header: HeaderData;
  hero: HeroData;
  clients: ClientsData;
  features: FeaturesData;
  pixelgradeSection: SectionDetailsData;
  stats: StatsData;
  footerDesignSection: SectionDetailsData;
  testimonial: TestimonialData;
  blog: BlogData;
  cta: CTAData;
  footer: FooterData;
}