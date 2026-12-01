import { exists, mapValues } from '../../runtime.ts';
import {
  ListLookbookCampaignsItem,
  ListLookbookCampaignsItemFromJSON,
  ListLookbookCampaignsItemFromJSONTyped,
  ListLookbookCampaignsItemToJSON,
} from '../lookbook/ListLookbookCampaignsItem.ts';

export interface LookbookCampaignResponse {
  data: ListLookbookCampaignsItem;
}

export function LookbookCampaignResponseFromJSON(json: any): LookbookCampaignResponse {
  return LookbookCampaignResponseFromJSONTyped(json, false);
}

export function LookbookCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LookbookCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLookbookCampaignsItemFromJSON(json['data']),
  };
}

export function LookbookCampaignResponseToJSON(value?: LookbookCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLookbookCampaignsItemToJSON(value.data),
  };
}

