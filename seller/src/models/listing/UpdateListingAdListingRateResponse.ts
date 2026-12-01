import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingAdCampaignListingItem,
  CreateListingAdCampaignListingItemFromJSON,
  CreateListingAdCampaignListingItemFromJSONTyped,
  CreateListingAdCampaignListingItemToJSON,
} from './CreateListingAdCampaignListingItem.ts';

export interface UpdateListingAdListingRateResponse {
  data: CreateListingAdCampaignListingItem;
}

export function UpdateListingAdListingRateResponseFromJSON(json: any): UpdateListingAdListingRateResponse {
  return UpdateListingAdListingRateResponseFromJSONTyped(json, false);
}

export function UpdateListingAdListingRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingAdListingRateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingAdCampaignListingItemFromJSON(json['data']),
  };
}

export function UpdateListingAdListingRateResponseToJSON(value?: UpdateListingAdListingRateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingAdCampaignListingItemToJSON(value.data),
  };
}

