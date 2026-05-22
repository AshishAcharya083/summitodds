export const AFFILIATE_REGISTRY: Record<string, { name: string; url: string }> = {
  draftkings: { name: 'DraftKings', url: '' },
  sportsbet: { name: 'Sportsbet', url: '' },
  kalshi: { name: 'Kalshi', url: '' },
  tab: { name: 'TAB', url: '' },
};

export const resolveAffiliateUrl = (key: string): string =>
  AFFILIATE_REGISTRY[key]?.url ?? '#';
