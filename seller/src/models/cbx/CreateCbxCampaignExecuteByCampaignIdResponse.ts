import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCampaignExecuteByCampaignIdResponseData,
  CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSON,
  CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSONTyped,
  CreateCbxCampaignExecuteByCampaignIdResponseDataToJSON,
} from './CreateCbxCampaignExecuteByCampaignIdResponseData.ts';

export interface CreateCbxCampaignExecuteByCampaignIdResponse {
  data: CreateCbxCampaignExecuteByCampaignIdResponseData;
}

export function CreateCbxCampaignExecuteByCampaignIdResponseFromJSON(json: any): CreateCbxCampaignExecuteByCampaignIdResponse {
  return CreateCbxCampaignExecuteByCampaignIdResponseFromJSONTyped(json, false);
}

export function CreateCbxCampaignExecuteByCampaignIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignExecuteByCampaignIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCampaignExecuteByCampaignIdResponseToJSON(value?: CreateCbxCampaignExecuteByCampaignIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCampaignExecuteByCampaignIdResponseDataToJSON(value.data),
  };
}

