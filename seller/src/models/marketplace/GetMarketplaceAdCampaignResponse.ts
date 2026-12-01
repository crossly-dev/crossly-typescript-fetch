import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketplaceAdCampaignResponseData,
  GetMarketplaceAdCampaignResponseDataFromJSON,
  GetMarketplaceAdCampaignResponseDataFromJSONTyped,
  GetMarketplaceAdCampaignResponseDataToJSON,
} from './GetMarketplaceAdCampaignResponseData.ts';

export interface GetMarketplaceAdCampaignResponse {
  data: GetMarketplaceAdCampaignResponseData;
}

export function GetMarketplaceAdCampaignResponseFromJSON(json: any): GetMarketplaceAdCampaignResponse {
  return GetMarketplaceAdCampaignResponseFromJSONTyped(json, false);
}

export function GetMarketplaceAdCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketplaceAdCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetMarketplaceAdCampaignResponseDataFromJSON(json['data']),
  };
}

export function GetMarketplaceAdCampaignResponseToJSON(value?: GetMarketplaceAdCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetMarketplaceAdCampaignResponseDataToJSON(value.data),
  };
}

