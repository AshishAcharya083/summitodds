# SummitOdds - Agent Reference

## What This Site Is
SummitOdds.com is a predictive markets and sports betting affiliate blog.
Content is published daily by a LangGraph multi-agent pipeline via the shared blog backend API.

## How Content Gets Published
Agents POST to the shared Python backend API -> backend stores content ->
Cloudflare Pages deploy webhook triggers -> Astro fetches from API at build -> site goes live.

## Site Identifier
When calling the backend API, always include header: `x-site-id: summitodds`

## Content Categories
sports | predictions | promos | analysis | news

## Post Rules
- title: 10-70 chars, include target keyword
- slug: lowercase, hyphens only, unique
- description: 120-160 chars
- content: Markdown, min 800 words, include H2/H3 headings
- Include FAQ section at end of every article (boosts Google AI Overviews)
- Affiliate disclosure is injected by frontend - do not add in content

## Promo Rules
- Always set expires_at
- Update updated_at when refreshing codes (Google shows recency in results)
- promoCode can be null for link-only offers

## File Structure
src/components/  -> Reusable Astro components
src/layouts/     -> Page layout wrappers
src/pages/       -> File-based routing
src/lib/         -> API client, SEO helpers, affiliate registry
src/types/       -> TypeScript interfaces
agents.md        -> This file
