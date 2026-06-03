export type NavItem = {
  label: string;
  href: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type WorkImage = {
  src: string;
  alt: string;
  label?: string;
};

export type BeforeAfterItem = {
  title: string;
  text: string;
  beforeImage: string;
  afterImage: string;
};

export type SiteData = {
  businessName: string;
  category: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  location: string;
  serviceRadius: string;
  followers: string;
  reviews: string;

  nav: NavItem[];

  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };

  trust: string[];
  stats: StatItem[];
  services: ServiceItem[];
  serviceAreas: string[];

  recentWork: {
    eyebrow: string;
    title: string;
    text: string;
    images: WorkImage[];
  };

  beforeAfter: {
    eyebrow: string;
    title: string;
    text: string;
    items: BeforeAfterItem[];
  };

  referral: {
    title: string;
    description: string;
  };

  finalCta: {
    eyebrow: string;
    title: string;
    text: string;
  };

  workImages: WorkImage[];
};