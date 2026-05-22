export interface Post {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  featuredImage?: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime?: number;
  affiliateLinks: Record<string, string>;
  seoTitle?: string;
  seoDescription?: string;
  schemaType: 'BlogPosting' | 'Article' | 'FAQPage';
  noindex?: boolean;
}

export interface Promo {
  id: string;
  operatorName: string;
  slug: string;
  promoCode?: string;
  promoTitle: string;
  description: string;
  terms?: string;
  affiliateUrl: string;
  category: string;
  isActive: boolean;
  expiresAt?: string;
  rating?: number;
  logoUrl?: string;
}

export interface Author {
  id: string;
  slug: string;
  name: string;
  bio?: string;
  avatarUrl?: string;
  twitterUrl?: string;
  role: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export interface MetaPayload {
  title: string;
  description: string;
  canonicalUrl: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  prevUrl?: string;
  nextUrl?: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}
