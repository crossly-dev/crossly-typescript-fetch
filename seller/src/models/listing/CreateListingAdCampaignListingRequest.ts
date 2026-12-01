import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAdCampaignListingRequest {
  /**
   * Crossly platform_listings ids (uuids) on this marketplace.
   */
  platformListingIds: Array<string>;
  ratePct?: number;
}

export function CreateListingAdCampaignListingRequestFromJSON(json: any): CreateListingAdCampaignListingRequest {
  return CreateListingAdCampaignListingRequestFromJSONTyped(json, false);
}

export function CreateListingAdCampaignListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingIds': json['platformListingIds'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
  };
}

export function CreateListingAdCampaignListingRequestToJSON(value?: CreateListingAdCampaignListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingIds': value.platformListingIds,
    'ratePct': value.ratePct,
  };
}

