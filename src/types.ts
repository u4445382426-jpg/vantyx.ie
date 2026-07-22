export type ActiveTab = 'home' | 'services' | 'case-studies' | 'web-design' | 'digital-marketing' | 'blog';

export type ServiceSubTab = 'speed2lead' | 'seo-google-ads' | 'meta-ads' | 'email-marketing';

export interface EstimatorInputs {
  model: 'PPL' | 'PPA';
  niche: 'ai_automation' | 'home_improvement' | 'software_dev';
  location: 'ireland' | 'uk' | 'usa' | 'poland' | 'canada';
  leadsRequested: number;
  quality: 'standard' | 'premium';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Lead Generation' | 'SEO' | 'Paid Ads' | 'Email Marketing' | 'Industry Insights';
  readTime: string;
  date: string;
  slug: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  location: string;
  challenge: string;
  systemUsed: string[];
  result: {
    stat: string;
    label: string;
    quote: string;
  };
}
