import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketingCampaignPreviewResponseData,
  CreateMarketingCampaignPreviewResponseDataFromJSON,
  CreateMarketingCampaignPreviewResponseDataFromJSONTyped,
  CreateMarketingCampaignPreviewResponseDataToJSON,
} from './CreateMarketingCampaignPreviewResponseData.ts';

export interface CreateMarketingCampaignPreviewResponse {
  data: CreateMarketingCampaignPreviewResponseData;
}

export function CreateMarketingCampaignPreviewResponseFromJSON(json: any): CreateMarketingCampaignPreviewResponse {
  return CreateMarketingCampaignPreviewResponseFromJSONTyped(json, false);
}

export function CreateMarketingCampaignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateMarketingCampaignPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateMarketingCampaignPreviewResponseToJSON(value?: CreateMarketingCampaignPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateMarketingCampaignPreviewResponseDataToJSON(value.data),
  };
}

