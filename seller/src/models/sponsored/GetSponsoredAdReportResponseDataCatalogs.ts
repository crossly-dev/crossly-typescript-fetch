import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdReportResponseDataCatalogs {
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
  campaignId: string;
  campaignName: string;
  catalogId: string;
  catalogName: string;
  catalogSlug?: string | null;
}

export function GetSponsoredAdReportResponseDataCatalogsFromJSON(json: any): GetSponsoredAdReportResponseDataCatalogs {
  return GetSponsoredAdReportResponseDataCatalogsFromJSONTyped(json, false);
}

export function GetSponsoredAdReportResponseDataCatalogsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdReportResponseDataCatalogs {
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
    'campaignId': json['campaignId'],
    'campaignName': json['campaignName'],
    'catalogId': json['catalogId'],
    'catalogName': json['catalogName'],
    'catalogSlug': !exists(json, 'catalogSlug') ? undefined : json['catalogSlug'],
  };
}

export function GetSponsoredAdReportResponseDataCatalogsToJSON(value?: GetSponsoredAdReportResponseDataCatalogs | null): any {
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
    'campaignId': value.campaignId,
    'campaignName': value.campaignName,
    'catalogId': value.catalogId,
    'catalogName': value.catalogName,
    'catalogSlug': value.catalogSlug,
  };
}

