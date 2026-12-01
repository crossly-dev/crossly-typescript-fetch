import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAdCampaignListingItem {
  platformListingId: string;
  ok: boolean;
  status: string;
  error?: string | null;
}

export function CreateListingAdCampaignListingItemFromJSON(json: any): CreateListingAdCampaignListingItem {
  return CreateListingAdCampaignListingItemFromJSONTyped(json, false);
}

export function CreateListingAdCampaignListingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignListingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'ok': json['ok'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateListingAdCampaignListingItemToJSON(value?: CreateListingAdCampaignListingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'ok': value.ok,
    'status': value.status,
    'error': value.error,
  };
}

