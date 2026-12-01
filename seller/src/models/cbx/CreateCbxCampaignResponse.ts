import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCampaignResponseData,
  CreateCbxCampaignResponseDataFromJSON,
  CreateCbxCampaignResponseDataFromJSONTyped,
  CreateCbxCampaignResponseDataToJSON,
} from './CreateCbxCampaignResponseData.ts';

export interface CreateCbxCampaignResponse {
  data: CreateCbxCampaignResponseData;
}

export function CreateCbxCampaignResponseFromJSON(json: any): CreateCbxCampaignResponse {
  return CreateCbxCampaignResponseFromJSONTyped(json, false);
}

export function CreateCbxCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCampaignResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCampaignResponseToJSON(value?: CreateCbxCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCampaignResponseDataToJSON(value.data),
  };
}

