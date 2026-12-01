import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingAdCampaignsItem,
  ListListingAdCampaignsItemFromJSON,
  ListListingAdCampaignsItemFromJSONTyped,
  ListListingAdCampaignsItemToJSON,
} from './ListListingAdCampaignsItem.ts';

export interface CreateListingAdCampaignResponse {
  data: ListListingAdCampaignsItem;
}

export function CreateListingAdCampaignResponseFromJSON(json: any): CreateListingAdCampaignResponse {
  return CreateListingAdCampaignResponseFromJSONTyped(json, false);
}

export function CreateListingAdCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListListingAdCampaignsItemFromJSON(json['data']),
  };
}

export function CreateListingAdCampaignResponseToJSON(value?: CreateListingAdCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListListingAdCampaignsItemToJSON(value.data),
  };
}

