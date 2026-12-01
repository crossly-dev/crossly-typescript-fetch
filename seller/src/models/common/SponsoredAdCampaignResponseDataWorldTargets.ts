import { exists, mapValues } from '../../runtime.ts';
export interface SponsoredAdCampaignResponseDataWorldTargets {
  kind: SponsoredAdCampaignResponseDataWorldTargetsKindEnum;
  id: string;
  name: string;
  /**
   * False when the showroom or convention is gone (the target no longer serves).
   */
  live: boolean;
  bidCents?: number | null;
  status: SponsoredAdCampaignResponseDataWorldTargetsStatusEnum;
  /**
   * Lifetime counters on the target row: served, clicked, and sales from the seller credited to its clicks.
   */
  impressions: number;
  clicks: number;
  orders: number;
  revenueCents: number;
}

export enum SponsoredAdCampaignResponseDataWorldTargetsKindEnum {
  Showroom = 'showroom',
  Convention = 'convention'
}/**
*/
export enum SponsoredAdCampaignResponseDataWorldTargetsStatusEnum {
  Active = 'active',
  Paused = 'paused'
}

export function SponsoredAdCampaignResponseDataWorldTargetsFromJSON(json: any): SponsoredAdCampaignResponseDataWorldTargets {
  return SponsoredAdCampaignResponseDataWorldTargetsFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataWorldTargetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataWorldTargets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'name': json['name'],
    'live': json['live'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'status': json['status'],
    'impressions': json['impressions'],
    'clicks': json['clicks'],
    'orders': json['orders'],
    'revenueCents': json['revenueCents'],
  };
}

export function SponsoredAdCampaignResponseDataWorldTargetsToJSON(value?: SponsoredAdCampaignResponseDataWorldTargets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'name': value.name,
    'live': value.live,
    'bidCents': value.bidCents,
    'status': value.status,
    'impressions': value.impressions,
    'clicks': value.clicks,
    'orders': value.orders,
    'revenueCents': value.revenueCents,
  };
}

