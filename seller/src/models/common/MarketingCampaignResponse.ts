import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingCampaignsItem,
  ListMarketingCampaignsItemFromJSON,
  ListMarketingCampaignsItemFromJSONTyped,
  ListMarketingCampaignsItemToJSON,
} from '../marketing/ListMarketingCampaignsItem.ts';

export interface MarketingCampaignResponse {
  data: ListMarketingCampaignsItem;
}

export function MarketingCampaignResponseFromJSON(json: any): MarketingCampaignResponse {
  return MarketingCampaignResponseFromJSONTyped(json, false);
}

export function MarketingCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketingCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListMarketingCampaignsItemFromJSON(json['data']),
  };
}

export function MarketingCampaignResponseToJSON(value?: MarketingCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListMarketingCampaignsItemToJSON(value.data),
  };
}

