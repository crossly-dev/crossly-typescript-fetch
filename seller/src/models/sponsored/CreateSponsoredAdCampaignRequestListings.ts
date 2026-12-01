import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdCampaignRequestListings {
  platformListingId: string;
  bidCents?: number | null;
  status?: CreateSponsoredAdCampaignRequestListingsStatusEnum;
  boostBps?: number | null;
}

export enum CreateSponsoredAdCampaignRequestListingsStatusEnum {
  Active = 'active',
  Paused = 'paused'
}

export function CreateSponsoredAdCampaignRequestListingsFromJSON(json: any): CreateSponsoredAdCampaignRequestListings {
  return CreateSponsoredAdCampaignRequestListingsFromJSONTyped(json, false);
}

export function CreateSponsoredAdCampaignRequestListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'boostBps': !exists(json, 'boostBps') ? undefined : json['boostBps'],
  };
}

export function CreateSponsoredAdCampaignRequestListingsToJSON(value?: CreateSponsoredAdCampaignRequestListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'bidCents': value.bidCents,
    'status': value.status,
    'boostBps': value.boostBps,
  };
}

