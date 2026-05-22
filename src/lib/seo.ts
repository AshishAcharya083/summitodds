import type {
  BreadcrumbList,
  CollectionPage,
  Organization,
  Person,
  ProfilePage,
  Thing,
  WebPage,
  WebSite,
  WithContext,
} from 'schema-dts';
import type { Author, BreadcrumbItem, MetaPayload, Post, Promo } from '../types';

const siteUrl = (import.meta.env.SITE_URL ?? 'https://summitodds.com').replace(/\/$/, '');
const defaultImage = `${siteUrl}/og-default.png`;

function normalizeDescription(description: string): string {
  const collapsed = description.replace(/\s+/g, ' ').trim();
  if (collapsed.length <= 160) return collapsed;
  return `${collapsed.slice(0, 157).trimEnd()}...`;
}

export function absoluteUrl(pathname: string): string {
  if (/^https?:\/\//.test(pathname)) return pathname;
  return `${siteUrl}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

export function buildMeta(input: {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  prevUrl?: string;
  nextUrl?: string;
}): MetaPayload {
  return {
    title: input.title,
    description: normalizeDescription(input.description),
    canonicalUrl: absoluteUrl(input.pathname),
    image: input.image ? absoluteUrl(input.image) : defaultImage,
    type: input.type ?? 'website',
    noindex: input.noindex,
    prevUrl: input.prevUrl,
    nextUrl: input.nextUrl,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function buildHomeSchema(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SummitOdds',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/blog?query={search_term_string}`,
      'query-input': 'required name=search_term_string',
    } as never,
    publisher: {
      '@type': 'Organization',
      name: 'SummitOdds',
      url: siteUrl,
      logo: defaultImage,
    } as Organization,
  };
}

export function buildPostSchema(post: Post): WithContext<Thing> {
  return {
    '@context': 'https://schema.org',
    '@type': post.schemaType === 'FAQPage' ? 'BlogPosting' : post.schemaType,
    headline: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    articleSection: post.category,
    keywords: post.tags.join(', '),
    image: post.featuredImage ? [absoluteUrl(post.featuredImage)] : [defaultImage],
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    publisher: {
      '@type': 'Organization',
      name: 'SummitOdds',
      url: siteUrl,
      logo: defaultImage,
    } as Organization,
  };
}

export function buildCategorySchema(name: string, pathname: string, description: string): WithContext<CollectionPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url: absoluteUrl(pathname),
    description,
  };
}

export function buildPromoSchema(promo: Promo): WithContext<WebPage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: promo.promoTitle,
    description: promo.description,
    url: absoluteUrl(`/promos/${promo.slug}`),
  };
}

export function buildAuthorSchema(author: Author): WithContext<ProfilePage> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: author.name,
    mainEntity: {
      '@type': 'Person',
      name: author.name,
      description: author.bio,
      image: author.avatarUrl,
      sameAs: author.twitterUrl ? [author.twitterUrl] : [],
      jobTitle: author.role,
    } as Person,
    url: absoluteUrl(`/author/${author.slug}`),
  };
}

export function buildJsonLd(schema: WithContext<Thing>): WithContext<Thing> {
  return schema;
}
