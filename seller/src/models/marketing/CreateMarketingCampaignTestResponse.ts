import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketingCampaignTestResponseData,
  CreateMarketingCampaignTestResponseDataFromJSON,
  CreateMarketingCampaignTestResponseDataFromJSONTyped,
  CreateMarketingCampaignTestResponseDataToJSON,
} from './CreateMarketingCampaignTestResponseData.ts';

export interface CreateMarketingCampaignTestResponse {
  data: CreateMarketingCampaignTestResponseData;
}

export function CreateMarketingCampaignTestResponseFromJSON(json: any): CreateMarketingCampaignTestResponse {
  return CreateMarketingCampaignTestResponseFromJSONTyped(json, false);
}

export function CreateMarketingCampaignTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateMarketingCampaignTestResponseDataFromJSON(json['data']),
  };
}

export function CreateMarketingCampaignTestResponseToJSON(value?: CreateMarketingCampaignTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateMarketingCampaignTestResponseDataToJSON(value.data),
  };
}

