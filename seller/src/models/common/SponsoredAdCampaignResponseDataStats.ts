import { exists, mapValues } from '../../runtime.ts';
export interface SponsoredAdCampaignResponseDataStats {
  spendCents: number;
  impressions: number;
  clicks: number;
  /**
   * clicks / impressions, 0..1
   */
  ctr: number;
  /**
   * spend / clicks, cents
   */
  avgCpcCents: number;
  orders: number;
  revenueCents: number;
  /**
   * revenue / spend; null with no spend
   */
  roas?: number | null;
}

export function SponsoredAdCampaignResponseDataStatsFromJSON(json: any): SponsoredAdCampaignResponseDataStats {
  return SponsoredAdCampaignResponseDataStatsFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spendCents': json['spendCents'],
    'impressions': json['impressions'],
    'clicks': json['clicks'],
    'ctr': json['ctr'],
    'avgCpcCents': json['avgCpcCents'],
    'orders': json['orders'],
    'revenueCents': json['revenueCents'],
    'roas': !exists(json, 'roas') ? undefined : json['roas'],
  };
}

export function SponsoredAdCampaignResponseDataStatsToJSON(value?: SponsoredAdCampaignResponseDataStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spendCents': value.spendCents,
    'impressions': value.impressions,
    'clicks': value.clicks,
    'ctr': value.ctr,
    'avgCpcCents': value.avgCpcCents,
    'orders': value.orders,
    'revenueCents': value.revenueCents,
    'roas': value.roas,
  };
}

