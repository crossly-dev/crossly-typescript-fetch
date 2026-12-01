import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAdOffsiteCampaignResponseData,
  CreateAdOffsiteCampaignResponseDataFromJSON,
  CreateAdOffsiteCampaignResponseDataFromJSONTyped,
  CreateAdOffsiteCampaignResponseDataToJSON,
} from './CreateAdOffsiteCampaignResponseData.ts';

export interface CreateAdOffsiteCampaignResponse {
  data: CreateAdOffsiteCampaignResponseData;
}

export function CreateAdOffsiteCampaignResponseFromJSON(json: any): CreateAdOffsiteCampaignResponse {
  return CreateAdOffsiteCampaignResponseFromJSONTyped(json, false);
}

export function CreateAdOffsiteCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteCampaignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateAdOffsiteCampaignResponseDataFromJSON(json['data']),
  };
}

export function CreateAdOffsiteCampaignResponseToJSON(value?: CreateAdOffsiteCampaignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateAdOffsiteCampaignResponseDataToJSON(value.data),
  };
}

