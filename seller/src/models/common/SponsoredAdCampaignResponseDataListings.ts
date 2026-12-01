import { exists, mapValues } from '../../runtime.ts';
export interface SponsoredAdCampaignResponseDataListings {
  platformListingId: string;
  slug?: string | null;
  title: string;
  thumbnail?: string | null;
  priceCents?: number | null;
  live: boolean;
  bidCents?: number | null;
  boostBps?: number | null;
  suggestedBidCents: number;
  status: SponsoredAdCampaignResponseDataListingsStatusEnum;
}

export enum SponsoredAdCampaignResponseDataListingsStatusEnum {
  Active = 'active',
  Paused = 'paused'
}

export function SponsoredAdCampaignResponseDataListingsFromJSON(json: any): SponsoredAdCampaignResponseDataListings {
  return SponsoredAdCampaignResponseDataListingsFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseDataListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'live': json['live'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'boostBps': !exists(json, 'boostBps') ? undefined : json['boostBps'],
    'suggestedBidCents': json['suggestedBidCents'],
    'status': json['status'],
  };
}

export function SponsoredAdCampaignResponseDataListingsToJSON(value?: SponsoredAdCampaignResponseDataListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'slug': value.slug,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'priceCents': value.priceCents,
    'live': value.live,
    'bidCents': value.bidCents,
    'boostBps': value.boostBps,
    'suggestedBidCents': value.suggestedBidCents,
    'status': value.status,
  };
}

