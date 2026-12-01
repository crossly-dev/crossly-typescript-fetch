import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookCampaignPreviewResponseData,
  CreateLookbookCampaignPreviewResponseDataFromJSON,
  CreateLookbookCampaignPreviewResponseDataFromJSONTyped,
  CreateLookbookCampaignPreviewResponseDataToJSON,
} from './CreateLookbookCampaignPreviewResponseData.ts';

export interface CreateLookbookCampaignPreviewResponse {
  data: CreateLookbookCampaignPreviewResponseData;
}

export function CreateLookbookCampaignPreviewResponseFromJSON(json: any): CreateLookbookCampaignPreviewResponse {
  return CreateLookbookCampaignPreviewResponseFromJSONTyped(json, false);
}

export function CreateLookbookCampaignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLookbookCampaignPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateLookbookCampaignPreviewResponseToJSON(value?: CreateLookbookCampaignPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLookbookCampaignPreviewResponseDataToJSON(value.data),
  };
}

