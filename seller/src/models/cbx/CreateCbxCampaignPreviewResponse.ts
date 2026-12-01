import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCampaignPreviewResponseData,
  CreateCbxCampaignPreviewResponseDataFromJSON,
  CreateCbxCampaignPreviewResponseDataFromJSONTyped,
  CreateCbxCampaignPreviewResponseDataToJSON,
} from './CreateCbxCampaignPreviewResponseData.ts';

export interface CreateCbxCampaignPreviewResponse {
  data: CreateCbxCampaignPreviewResponseData;
}

export function CreateCbxCampaignPreviewResponseFromJSON(json: any): CreateCbxCampaignPreviewResponse {
  return CreateCbxCampaignPreviewResponseFromJSONTyped(json, false);
}

export function CreateCbxCampaignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCampaignPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCampaignPreviewResponseToJSON(value?: CreateCbxCampaignPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCampaignPreviewResponseDataToJSON(value.data),
  };
}

