import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdReportResponseDataCampaignsItem {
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
  name: string;
  status: string;
  targetType: string;
}

export function GetSponsoredAdReportResponseDataCampaignsItemFromJSON(json: any): GetSponsoredAdReportResponseDataCampaignsItem {
  return GetSponsoredAdReportResponseDataCampaignsItemFromJSONTyped(json, false);
}

export function GetSponsoredAdReportResponseDataCampaignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdReportResponseDataCampaignsItem {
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
    'name': json['name'],
    'status': json['status'],
    'targetType': json['targetType'],
  };
}

export function GetSponsoredAdReportResponseDataCampaignsItemToJSON(value?: GetSponsoredAdReportResponseDataCampaignsItem | null): any {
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
    'name': value.name,
    'status': value.status,
    'targetType': value.targetType,
  };
}

