import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketplaceAdCampaignEnrolResponseData,
  CreateMarketplaceAdCampaignEnrolResponseDataFromJSON,
  CreateMarketplaceAdCampaignEnrolResponseDataFromJSONTyped,
  CreateMarketplaceAdCampaignEnrolResponseDataToJSON,
} from './CreateMarketplaceAdCampaignEnrolResponseData.ts';

export interface CreateMarketplaceAdCampaignEnrolResponse {
  data: CreateMarketplaceAdCampaignEnrolResponseData;
}

export function CreateMarketplaceAdCampaignEnrolResponseFromJSON(json: any): CreateMarketplaceAdCampaignEnrolResponse {
  return CreateMarketplaceAdCampaignEnrolResponseFromJSONTyped(json, false);
}

export function CreateMarketplaceAdCampaignEnrolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateMarketplaceAdCampaignEnrolResponseDataFromJSON(json['data']),
  };
}

export function CreateMarketplaceAdCampaignEnrolResponseToJSON(value?: CreateMarketplaceAdCampaignEnrolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateMarketplaceAdCampaignEnrolResponseDataToJSON(value.data),
  };
}

